/* ===== Minimal WASI host: runs nec2c (WebAssembly) on an in-memory input file and returns its output file ===== */
function necRunWasm(module, deck) {
  const enc = new TextEncoder(), files = { 'in.nec': { data: enc.encode(deck), len: -1 }, 'out.txt': { data: new Uint8Array(1 << 20), len: 0 } };
  files['in.nec'].len = files['in.nec'].data.length;
  const fds = { 0: { std: 1 }, 1: { std: 1 }, 2: { std: 1 }, 3: { dir: 1 } }; let nextFd = 4, mem, log = '';
  const args = ['nec2c', '-i', 'in.nec', '-o', 'out.txt'].map(a => enc.encode(a + '\0'));
  const dv = () => new DataView(mem.buffer), u8 = () => new Uint8Array(mem.buffer);
  const wr = (f, bytes) => {
    if (f.std) { log += new TextDecoder().decode(bytes); return; }
    const need = f.pos + bytes.length;
    if (need > f.file.data.length) { const n = new Uint8Array(Math.max(need, f.file.data.length * 2)); n.set(f.file.data.subarray(0, f.file.len)); f.file.data = n; }
    f.file.data.set(bytes, f.pos); f.pos = need; if (need > f.file.len) f.file.len = need;
  };
  const W = {
    args_sizes_get: (pc, pb) => { dv().setUint32(pc, args.length, true); dv().setUint32(pb, args.reduce((s, a) => s + a.length, 0), true); return 0; },
    args_get: (pv, pb) => { args.forEach(a => { dv().setUint32(pv, pb, true); u8().set(a, pb); pv += 4; pb += a.length; }); return 0; },
    environ_sizes_get: (pc, pb) => { dv().setUint32(pc, 0, true); dv().setUint32(pb, 0, true); return 0; },
    environ_get: () => 0,
    fd_prestat_get: (fd, p) => { if (fd !== 3) return 8; dv().setUint32(p, 0, true); dv().setUint32(p + 4, 1, true); return 0; },
    fd_prestat_dir_name: (fd, p, n) => { u8()[p] = 46; return 0; },
    path_open: (dfd, dflags, pp, pl, oflags, rb, ri, fdflags, pfd) => {
      const name = new TextDecoder().decode(u8().slice(pp, pp + pl)).replace(/^\.?\//, '');
      let file = files[name];
      if (!file) { if (!(oflags & 1)) return 44; file = files[name] = { data: new Uint8Array(1 << 16), len: 0 }; }
      if (oflags & 8) file.len = 0;
      fds[nextFd] = { file, pos: (fdflags & 1) ? file.len : 0 }; dv().setUint32(pfd, nextFd++, true); return 0;
    },
    fd_close: fd => { delete fds[fd]; return 0; },
    fd_fdstat_get: (fd, p) => { const f = fds[fd]; if (!f) return 8; const d = dv(); d.setUint8(p, f.dir ? 3 : f.std ? 2 : 4); d.setUint16(p + 2, 0, true); d.setBigUint64(p + 8, 0xffffffffffffffffn, true); d.setBigUint64(p + 16, 0xffffffffffffffffn, true); return 0; },
    fd_fdstat_set_flags: () => 0,
    fd_filestat_get: (fd, p) => { const f = fds[fd]; if (!f) return 8; const d = dv(); for (let i = 0; i < 64; i += 8) d.setBigUint64(p + i, 0n, true); d.setUint8(p + 16, f.dir ? 3 : f.std ? 2 : 4); if (f.file) d.setBigUint64(p + 32, BigInt(f.file.len), true); return 0; },
    fd_seek: (fd, off, whence, p) => { const f = fds[fd]; if (!f || !f.file) return 70; const o = Number(off); f.pos = whence === 0 ? o : whence === 1 ? f.pos + o : f.file.len + o; dv().setBigUint64(p, BigInt(f.pos), true); return 0; },
    fd_read: (fd, iov, n, pn) => {
      const f = fds[fd]; if (!f) return 8; let tot = 0; const d = dv();
      for (let i = 0; i < n && f.file; i++) { const ptr = d.getUint32(iov + 8 * i, true), len = d.getUint32(iov + 8 * i + 4, true), k = Math.min(len, f.file.len - f.pos); if (k <= 0) break; u8().set(f.file.data.subarray(f.pos, f.pos + k), ptr); f.pos += k; tot += k; if (k < len) break; }
      d.setUint32(pn, tot, true); return 0;
    },
    fd_write: (fd, iov, n, pn) => {
      const f = fds[fd]; if (!f) return 8; let tot = 0; const d = dv();
      for (let i = 0; i < n; i++) { const ptr = d.getUint32(iov + 8 * i, true), len = d.getUint32(iov + 8 * i + 4, true); wr(f, u8().slice(ptr, ptr + len)); tot += len; }
      dv().setUint32(pn, tot, true); return 0;
    },
    clock_time_get: (id, prec, p) => { dv().setBigUint64(p, BigInt(Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) * 1e6)), true); return 0; },
    proc_exit: code => { throw { necExit: code }; }
  };
  const imp = {};
  WebAssembly.Module.imports(module).forEach(i => { (imp[i.module] = imp[i.module] || {})[i.name] = W[i.name] || (() => 52); });
  const inst = new WebAssembly.Instance(module, imp); mem = inst.exports.memory;
  let code = 0;
  try { inst.exports._start(); } catch (e) { if (e && e.necExit !== undefined) code = e.necExit; else throw e; }
  const o = files['out.txt'];
  return { out: new TextDecoder().decode(o.data.subarray(0, o.len)), log, code };
}
if (typeof module !== 'undefined') module.exports = { necRunWasm };
