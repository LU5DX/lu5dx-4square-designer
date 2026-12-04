# Phasing systems

The goal is clear from [The 4 Square](four-square.md): four currents of equal strength at phases of 0°, −90° and −180°. The difficulty is in [Mutual impedances](impedancias-mutuas.md): the four loads differ from one another and change with direction. A phasing system is the way to achieve the first in spite of the second.

## The basic tool: the λ/4 line

A quarter-wave line has a property that is unintuitive and very useful:

\[
I_{\text{out}} = \frac{V_{\text{in}}}{Z_0}
\]

Output current depends only on input voltage and the cable's characteristic impedance. **It does not depend on the load.** If several identical λ/4 lines are fed from the same point, they all deliver the same current to their antennas, whatever impedance each presents.

Roy Lewallen, W7EL, called this current forcing. It underlies nearly every current system, and it is why the lines from each vertical to the box are λ/4 long, or 3λ/4, which behaves the same.

With the lines taking care of the unequal loads, what remains is to produce **voltages** with the right phases at the centre.

## Quadrature hybrid

This is what nearly all commercial boxes and the RemoteQTH box use. A hybrid is a circuit of two coupled windings on a toroid and two capacitors. It takes power in at one port and delivers it split between two ports, 90° apart. The fourth port goes to a 50 Ω load.

For 7.05 MHz the values are:

| Component | Value | Rule |
|---|---|---|
| Inductance of each winding | 1.13 µH | 50 Ω reactance |
| Each capacitor | 226 pF | 100 Ω reactance |

The front vertical's 180° comes from an inverting transformer or an extra half wave of line.

**For:** a single adjustment, the same circuit serves all eight directions, wide bandwidth and a built-in health indicator.

**Against:** the hybrid splits correctly only when both outputs see the same impedance, and in a 4 Square they do not. The result is currents that depart from ideal. In the 40 m example, the side verticals end up with 86 % of the current and −70° instead of −90°.

That is enough to keep the gain, and it is paid for in front/back:

| | Ideal | Hybrid |
|---|---|---|
| Gain, corner | 5.4 dB | 5.3 dB |
| Front/back, corner | 23 dB | 15 dB |
| Front/back, side | 26 dB | 10 dB |

### The dump load as an indicator

Power the array does not accept goes to the fourth port. With everything in order it is very little:

| Lines to the elements | Corner | Side |
|---|---|---|
| 75 Ω | 0.2 % | 1.4 % |
| 50 Ω | 14 % | 24 % |

With 50 Ω lines, more than 200 W out of 1500 W go to the load. This table is the reason the hybrid is used with [75 Ω lines](lineas.md).

A detector on that power, brought back to the shack, tells you when something changed in the field.

## Lewallen L network

Instead of a hybrid, one coil and one capacitor calculated to produce exactly the voltage and phase required. For 7.05 MHz in corner mode the Designer gives 1.09 µH in series and 619 pF in shunt.

**For:** exact currents at the design frequency, and with them the front/back of the ideal calculations. No dump load: all the power goes to the antennas.

**Against:** the values depend on the drive impedances, which must be well known. They serve one mode; side firing needs another network. Adjustment is finer and the useful band narrower. With no dump load there is no indicator either.

## Comparison

| | Hybrid | L network |
|---|---|---|
| Typical front/back | 10 to 15 dB | 20 dB or more |
| Gain | Same | Same |
| Eight directions from one circuit | Yes | No |
| Bandwidth | Wide | Narrow |
| Adjustment difficulty | Low | Medium to high |
| Fault indicator | Yes | No |
| Open hardware available | Yes | No |

!!! tip "Recommendation"
    For a first 4 Square, a hybrid with 75 Ω lines. It works from the start, covers all eight directions and tells you when something fails. The L network is the next step for those who want the last decibel of front/back in one direction or one slice of the band.

<div class="resumen" markdown>

**Take-aways**

- λ/4 lines make the current in each vertical independent of its impedance.
- The hybrid is simple and robust, and gives up front/back.
- The L network is exact and demanding.
- Dump-load power on the hybrid is the best diagnostic instrument.

</div>
