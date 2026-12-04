/* ===== Interface ===== */
let LANG = 'es', U = 'm', DIR = 0, SOLO = 'both';
const cam = { yaw: 35, pitch: 28, zoom: 1 };
const S = {
  sub: ['Diseño de arrays 4 Square de verticales de λ/4, simples o dobles, con 4 u 8 direcciones: planta acotada, vista 3D, diagrama de radiación, validación con NEC-2, acoplador híbrido o red L, caja controladora, Master Phaser, líneas de enfase, radiales, lista de materiales y método de ajuste.', 'Design of 4 Square arrays of λ/4 verticals, single or dual, with 4 or 8 directions: dimensioned plan, 3D view, radiation pattern, NEC-2 validation, hybrid coupler or L network, controller, Master Phaser, phasing lines, radials, bill of materials and tuning method.'],
  footNec: ['Motor NEC-2: nec2c (dominio público). Programa libre, sin garantía.', 'NEC-2 engine: nec2c (public domain). Free software, no warranty.'],
  bxT: ['Las cajas del sistema', 'The boxes in the system'], bxMp: ['Master Phaser: circuito de RF', 'Master Phaser: RF circuit'],
  bxIntro: ['Para un solo 4 Square se arman dos cosas: una caja enfasadora (afuera, en el centro del array) y un controlador (en la estación). Para dos arrays: una caja enfasadora y un controlador por cada array, más el Master Phaser con su control. Cada 4 Square funciona solo con su caja y su controlador; el Master Phaser no enfasa elementos, reparte la potencia entre los dos arrays y agrega el retardo, o deja pasar todo a uno solo.', 'For one 4 Square you build two things: a phasing box (outdoors, at the centre of the array) and a controller (in the shack). For two arrays: one phasing box and one controller per array, plus the Master Phaser with its control. Each 4 Square works alone with its own box and controller; the Master Phaser does not phase elements, it splits power between the two arrays and adds the delay, or passes everything to one of them.'],
  bxShack: ['Estación', 'Shack'], bxField: ['Campo', 'Field'], bxCon: ['Controladores', 'Controllers'], bxCon2: ['A · B · Master', 'A · B · Master'], bxB3: ['Master Phaser', 'Master Phaser'], bxB3s: ['transformador + retardo + modo', 'transformer + delay + mode'],
  bxB1: ['Caja enfasadora {1}', 'Phasing box {1}'], bxB1s: ['híbrido + relés de dirección', 'hybrid + direction relays'], bxFd: ['bajada {0} · 50 Ω', 'feeder {0} · 50 Ω'], bxEq: ['las dos del mismo largo', 'both the same length'], bxCtl: ['control', 'control'],
  bxBox: ['Caja', 'Box'], bxWhere: ['Dónde va', 'Where it goes'], bxHas: ['Qué tiene', 'What it holds'], bxFail: ['Si falla', 'If it fails'],
  bx1: ['Caja enfasadora de cada array (2)', 'Phasing box of each array (2)'], bx1w: ['En el centro de cada 4 Square', 'At the centre of each 4 Square'],
  bx1h: ['Acoplador híbrido (L1, L2, bancos C1 y C2), carga de 50 Ω, 8 relés de dirección. Llegan las 4 líneas a los elementos y la línea de 180°.', 'Hybrid coupler (L1, L2, banks C1 and C2), 50 Ω dump load, 8 direction relays. The 4 element lines and the 180° line arrive here.'],
  bx1f: ['Ese array queda fuera. Se pasa el Master Phaser a "solo" el otro y se sigue con toda la potencia.', 'That array is out. Switch the Master Phaser to the other one "only" and carry on at full power.'],
  bx3: ['Master Phaser (1)', 'Master Phaser (1)'], bx3w: ['En la estación (recomendado) o a mitad de camino entre los arrays', 'In the shack (recommended) or midway between the arrays'],
  bx3h: ['Transformador 2:1 (T1), relés K1 a K6 y siete conectores: transmisor, bajada A, bajada B y dos por cada línea de retardo, que van enrolladas afuera de la caja.', '2:1 transformer (T1), relays K1 to K6 and seven connectors: transmitter, feeder A, feeder B and two per delay line, which are coiled outside the box.'],
  bx3f: ['Sin control queda directo al array A. Si la caja falla del todo, se conecta a mano el transmisor a la bajada A o B: por eso conviene tenerla en la estación.', 'With no control it stays direct to array A. If the box fails completely, connect the transmitter by hand to feeder A or B: that is why it is best kept in the shack.'],
  bx4: ['Controladores, sin RF (2 + control del Master)', 'Controllers, no RF (2 + Master control)'], bx4w: ['En la estación', 'In the shack'],
  bx4h: ['Uno por array: perilla de 8 direcciones, LEDs de dirección e indicador de potencia en la carga. Más el control del Master Phaser: llave de modo (A + B, solo A, solo B) y perilla maestra. Pueden ser tres unidades o una sola consola.', 'One per array: 8-direction knob, direction LEDs and dump power indicator. Plus the Master Phaser control: mode switch (A + B, A only, B only) and master knob. They can be three units or a single console.'],
  bx4f: ['Los relés quedan en reposo: transmisor directo al array A en su dirección por defecto.', 'Relays rest: transmitter direct to array A in its default direction.'],
  bxPlace: ['Con el Master Phaser en la estación van dos bajadas de 50 Ω de igual largo, una a cada array, y nada es común a los dos: una bajada, un controlador o un array dañados no afectan al otro. Con la caja a mitad de camino se ahorra coaxial, pero la bajada única y la caja pasan a ser un punto común de falla en el campo.', 'With the Master Phaser in the shack, two equal-length 50 Ω feeders run out, one to each array, and nothing is shared: a damaged feeder, controller or array does not affect the other. With the box midway you save coax, but the single feeder and the box become a shared point of failure out in the field.'],
  mMode: ['Modo', 'Mode'], mA: ['Solo A', 'A only'], mB: ['Solo B', 'B only'], mTruth: ['Relés del Master Phaser', 'Master Phaser relays'], mDelays: ['Retardos por dirección (modo A + B)', 'Delays by direction (A + B mode)'],
  mpMode: ['Modo / dirección', 'Mode / direction'], mpTee: ['Divisor T', 'Tee splitter'], mpDel: ['Retardo', 'Delay'], mpQ: ['λ/4 · 75 Ω', 'λ/4 · 75 Ω'],
  mpNowB: ['A + B hacia {0}°: {1}', 'A + B towards {0}°: {1}'], mpNowS: ['Solo el array {0}, con toda la potencia, directo y sin divisor. Ganancia {1} dB sobre un vertical.', 'Array {0} alone, at full power, direct and bypassing the splitter. Gain {1} dB over one vertical.'],
  mpN1: ['Tres modos. A + B: K1 lleva el transmisor al transformador T1, y K3A y K3B toman cada bajada de la salida de T1. Solo A o solo B: K1 en reposo saca el transformador del camino y K2 elige el array, que así ve 50 Ω directos.', 'Three modes. A + B: K1 sends the transmitter to transformer T1, and K3A and K3B take each feeder from the T1 output. A only or B only: K1 at rest takes the transformer out of the path and K2 picks the array, which then sees 50 Ω directly.'],
  mpN2: ['A prueba de fallas: sin tensión de control todos los relés quedan en reposo y el transmisor va directo al array A. Si se corta el cable de control o la fuente, se sigue en el aire con un array.', 'Fail-safe: with no control voltage every relay rests and the transmitter goes straight to array A. If the control cable or the supply fails, you stay on the air with one array.'],
  mpN3: ['Retardo: K4 intercala la línea L1 ({0}°) y K5 la línea L2 ({1}°) en la rama retardada. K6a y K6b son dos relés dobles que se mueven juntos y deciden si esa rama alimenta al array B (reposo) o al A. Con dos líneas se cubren las ocho direcciones.', 'Delay: K4 inserts line L1 ({0}°) and K5 line L2 ({1}°) in the delayed branch. K6a and K6b are two DPDT relays moved together that decide whether that branch feeds array B (rest) or A. Two lines cover all eight directions.'],
  mpN3b: ['Retardo: K4 intercala la línea 1 ({0}°) en la rama retardada. K6a y K6b son dos relés dobles que se mueven juntos y deciden si esa rama alimenta al array B (reposo) o al A.', 'Delay: K4 inserts line 1 ({0}°) in the delayed branch. K6a and K6b are two DPDT relays moved together that decide whether that branch feeds array B (rest) or A.'],
  mpN4: ['Cada array conserva su caja enfasadora completa (híbrido, carga y relés de dirección) y su controlador, así que funciona solo aunque el Master Phaser o el otro array estén fuera de servicio. Como cualquiera de los dos puede recibir los {0} W completos, híbrido, capacitores, carga y relés de cada caja están calculados para esa potencia y no para la mitad.', 'Each array keeps its complete phasing box (hybrid, dump load and direction relays) and its controller, so it works alone even with the Master Phaser or the other array out of service. Since either one may take the full {0} W, the hybrid, capacitors, dump load and relays of each box are sized for that power and not for half.'],
  mpN5: ['Control: una llave de modo de tres posiciones (A + B, solo A, solo B). En A + B la dirección se lee de las líneas de dirección de los dos controladores, unidas con diodos, y una matriz de diodos maneja K4, K5 y K6: ningún controlador manda sobre el otro, pero las dos perillas tienen que estar en el mismo rumbo. Un LED avisa si no coinciden. K1, K2, K3A y K3B llevan toda la potencia; K4, K5, K6a y K6b la mitad.', 'Control: a three-position mode switch (A + B, A only, B only). In A + B the direction is read from the direction lines of both controllers, joined with diodes, and a diode matrix drives K4, K5 and K6: neither controller rules the other, but both knobs must be on the same heading. An LED warns if they differ. K1, K2, K3A and K3B carry full power; K4, K5, K6a and K6b half.'],
  mpN6: ['El array que no se usa queda a {0} λ y conviene dejarlo con sus elementos abiertos o, al menos, apuntando igual. La validación NEC-2 lo modela con los elementos abiertos.', 'The idle array sits {0} λ away; leave its elements open or at least pointed the same way. The NEC-2 validation models it with its elements open.'],
  print: ['Imprimir / PDF', 'Print / PDF'], gArray: ['Array', 'Array'], single: ['Un 4 Square', 'Single 4 Square'], dual: ['Dos enfasados', 'Dual phased'],
  band: ['Banda', 'Band'], freq: ['Frecuencia de diseño (kHz)', 'Design frequency (kHz)'], power: ['Potencia (W)', 'Power (W)'],
  gRad: ['Radiales', 'Radials'], ground: ['Sobre el suelo', 'On the ground'], elevated: ['Elevados', 'Elevated'],
  radCount: ['Radiales por elemento', 'Radials per element'], radHeight: ['Altura del punto de alimentación (m)', 'Feed-point height (m)'],
  gFeed: ['Sistema de enfase', 'Phasing system'], fHybrid: ['Híbrido 90°', '90° hybrid'], fLnet: ['Red L optimizada', 'Optimised L network'],
  coaxA: ['Coaxial de las líneas a los elementos', 'Coax for the element lines'], coaxB: ['Coaxial de la línea de 180° y de retardo', 'Coax for the 180° and delay lines'],
  z0: ['Z0 (Ω)', 'Z0 (Ω)'], vf: ['Factor de velocidad', 'Velocity factor'], custom: ['Otro (cargar Z0 y VF)', 'Other (enter Z0 and VF)'],
  wheelHint: ['Arrastrá la rueda para orientar el array sobre el terreno. Escala interior y botones: grados del array (0° = diagonal de la vertical 1). Letras de afuera: rumbo geográfico.', 'Drag the wheel to orient the array on the ground. Inner scale and buttons: array degrees (0° = the diagonal through vertical 1). Outer letters: true bearing.'],
  wheelHintD: ['Arrastrá la rueda para orientar el sistema sobre el terreno. Escala interior y botones: grados del array (0° = perpendicular al eje entre los dos arrays, la dirección de mayor ganancia). Letras de afuera: rumbo geográfico.', 'Drag the wheel to orient the system on the ground. Inner scale and buttons: array degrees (0° = square to the axis between the two arrays, the highest-gain direction). Outer letters: true bearing.'],
  wheelRead: ['0° del array → {0}° geográfico', 'array 0° → {0}° true'],
  gOrient: ['Orientación', 'Orientation'], az1: ['Rumbo geográfico del 0° del array (°)', 'True bearing of array 0° (°)'], baseAz: ['Azimut del eje entre arrays (°)', 'Azimuth of the axis between arrays (°)'],
  rot: ['Giro de cada 4 Square respecto del eje', 'Rotation of each 4 Square against the axis'], rot0: ['Diagonal sobre el eje', 'Diagonal on axis'], rot45: ['Lado sobre el eje (45°)', 'Side on axis (45°)'],
  dualD: ['Separación entre centros (λ)', 'Centre-to-centre spacing (λ)'], sug: ['Usar la separación sugerida: {0} λ', 'Use suggested spacing: {0} λ'],
  gAdv: ['Avanzado', 'Advanced'], sideFrac: ['Lado del cuadro (λ)', 'Side of the square (λ)'], kEl: ['Factor de acortamiento del elemento', 'Element shortening factor'],
  radLenFrac: ['Largo de radiales en suelo (λ)', 'Ground radial length (λ)'], rlossAuto: ['Estimar la pérdida de tierra', 'Estimate ground loss'], rloss: ['Pérdida de tierra por elemento (Ω)', 'Ground loss per element (Ω)'],
  elev: ['Elevación del diagrama (°)', 'Pattern elevation (°)'], hybK: ['Acoplamiento k del híbrido', 'Hybrid coupling k'],
  hPlan: ['Vista en planta', 'Plan view'], dirSel: ['Dirección activa', 'Active direction'], hDims: ['Dimensiones', 'Dimensions'],
  h3d: ['Vista 3D', '3D view'], hint3d: ['Arrastrar para girar', 'Drag to rotate'], reset: ['Reiniciar', 'Reset'],
  hPat: ['Diagrama de radiación', 'Radiation pattern'], hComp: ['Componentes', 'Components'], hCurr: ['Corrientes en los elementos', 'Element currents'],
  currNote: ['Módulo y fase relativos al elemento trasero. Zexc es la impedancia de excitación en la base con el array funcionando.', 'Magnitude and phase relative to the rear element. Zdrive is the feed-point impedance with the array running.'],
  hLines: ['Líneas de enfase', 'Phasing lines'], hDual: ['Master Phaser: enfase entre los dos arrays', 'Master Phaser: phasing between the two arrays'], hRad: ['Radiales y conductores', 'Radials and conductors'],
  hBom: ['Lista de materiales', 'Bill of materials'], hTune: ['Método de ajuste', 'Tuning method'], hPre: ['Se calcula de antemano', 'Worked out in advance'], hField: ['Se hace en el campo', 'Done in the field'],
  hModel: ['Modelo y límites', 'Model and limits'],
  foot: ['Los valores son un punto de partida calculado; el ajuste final se hace midiendo. Con potencia hay tensiones de RF peligrosas en elementos, radiales elevados y capacitores.', 'The values are a calculated starting point; final adjustment is done by measurement. At power, dangerous RF voltages appear on elements, elevated radials and capacitors.'],
  tLam: ['Longitud de onda', 'Wavelength'], tSide: ['Lado del cuadro', 'Square side'], tHel: ['Largo del irradiante', 'Radiator length'], tGain: ['Ganancia', 'Gain'], tGainS: ['sobre un vertical igual', 'over one such vertical'],
  tFB: ['Frente/espalda', 'Front/back'], tBW: ['Ancho de haz −3 dB', '−3 dB beamwidth'], tDump: ['Potencia en la carga', 'Dump power'], tSwr: ['ROE sin adaptar', 'SWR unmatched'], tDelay: ['Retardo activo', 'Active delay'],
  front: ['frontal', 'front'], rear: ['trasero', 'rear'], sideR: ['lateral', 'side'],
  dSide: ['Lado del cuadro', 'Side of the square'], dDiag: ['Diagonal', 'Diagonal'], dCtr: ['Centro a cada elemento', 'Centre to each element'], dHel: ['Largo del elemento irradiante', 'Radiating element length'],
  dRad: ['Largo de cada radial', 'Length of each radial'], dRadH: ['Altura de los radiales', 'Radial height'], dTip: ['Altura total de la punta', 'Total tip height'], dFoot: ['Terreno ocupado (con radiales)', 'Footprint (with radials)'], dSep: ['Separación entre centros', 'Centre-to-centre spacing'],
  planNote: ['Elemento {0} frontal (−180°), elemento {1} trasero (0°), los otros dos a −90°. El haz sale por la diagonal, hacia {2}°.', 'Element {0} is the front (−180°), element {1} the rear (0°), the other two at −90°. The beam leaves along the diagonal, towards {2}°.'],
  busNote: ['Las líneas de trazos largos son los cables colectores: donde los radiales de dos elementos se encuentran, se cortan y se sueldan a ese cable.', 'The long-dash lines are bus wires: where radials from two elements meet, cut them and bond them to that wire.'],
  elevCross: ['Los radiales elevados de elementos vecinos se cruzan dentro del cuadro: mantenerlos aislados entre sí, no unirlos, y separarlos 50 cm o más en altura donde se cruzan. Con menos separación se acoplan y desbalancean el array.', 'Elevated radials of neighbouring elements cross inside the square: keep them insulated from each other, do not bond them, and keep them 50 cm or more apart in height where they cross. With less separation they couple and unbalance the array.'],
  patSub: ['Azimut a {0}° de elevación · dB sobre un vertical con los mismos radiales', 'Azimuth at {0}° elevation · dB over one vertical with the same radials'],
  lgReal: ['Con el enfasador elegido', 'With the chosen phasing system'], lgIdeal: ['Corrientes ideales', 'Ideal currents'], lgDual: ['Dos arrays enfasados', 'Two phased arrays'], lgOne: ['Un solo 4 Square', 'One 4 Square alone'],
  pQty: ['Magnitud', 'Quantity'], pGain: ['Ganancia hacia el frente', 'Forward gain'], pFB: ['Frente/espalda', 'Front/back'], pBW: ['Ancho de haz −3 dB', '−3 dB beamwidth'], pSide: ['Peor lóbulo fuera del principal', 'Worst lobe outside the main one'],
  scanT: ['Ganancia según la separación', 'Gain against spacing'], scanL: ['Línea naranja: la dirección elegida ({0}°); en la separación actual vale lo mismo que la tabla. Franja celeste: de la peor a la mejor de todas las direcciones. Línea de trazos: separación sugerida, la de mayor ganancia en la peor dirección con lóbulos secundarios a −10 dB o menos.', 'Orange line: the selected direction ({0}°); at the current spacing it equals the table value. Blue band: from the worst to the best of all directions. Dashed line: suggested spacing, the one with the highest worst-direction gain with side lobes at −10 dB or lower.'],
  feedH: ['Acoplador híbrido de 90°', '90° hybrid coupler'], feedL: ['Red L con forzado de corriente', 'Current-forcing L network'],
  cPart: ['Componente', 'Part'], cVal: ['Valor', 'Value'], cNote: ['Detalle', 'Detail'],
  cL: ['L1 = L2 (bifilar)', 'L1 = L2 (bifilar)'], cLn: ['XL = 50 Ω. {0} espiras bifilares en {1}; medir un bobinado con el otro abierto.', 'XL = 50 Ω. {0} bifilar turns on {1}; measure one winding with the other open.'],
  cC: ['C1 = C2 (total de cada banco)', 'C1 = C2 (total per bank)'], cCn: ['XC = 100 Ω. Restar a cada banco la mitad de la capacidad medida entre bobinados.', 'XC = 100 Ω. Subtract from each bank half of the capacitance measured between windings.'],
  capN: ['Ramas en paralelo por banco', 'Parallel branches per bank'], capF: ['Fallas toleradas a plena potencia', 'Failures tolerated at full power'],
  cEach: ['Cada capacitor', 'Each capacitor'], cEachN: ['{0} ramas en paralelo de {5} en serie por banco ({1} capacitores en total). Corriente de RF por rama: {2} A en uso normal; elegirlos para {3} A, que es lo que lleva cada rama con {4} abierta(s) y ROE alta. De mica o cerámica C0G/NP0 para transmisión (tipo ATC en alta potencia).', '{0} parallel branches of {5} in series per bank ({1} capacitors in all). RF current per branch: {2} A in normal use; choose them for {3} A, which is what each branch carries with {4} open and high SWR. Transmitting mica or C0G/NP0 ceramic (ATC type at high power).'],
  cVolt: ['Tensión de trabajo de cada capacitor', 'Working voltage of each capacitor'], cVoltN: ['Recomendada: 3 veces el pico calculado sobre cada capacitor, cubre reflexión total (línea abierta, elemento caído) con 50 % de margen. Poner capacitores en serie reparte la tensión; ponerlos en paralelo reparte la corriente. Mínimo {0} V: cubre solo ROE hasta 3 y no una falla; es más barato pero es un riesgo.', 'Recommended: 3 times the computed peak across each capacitor, covering total reflection (open line, fallen element) with 50 % margin. Series capacitors share voltage; parallel ones share current. Minimum {0} V: it covers only SWR up to 3 and not a fault; cheaper, but a risk.'],
  cDeg: ['Con {0} de {1} ramas abiertas en un banco', 'With {0} of {1} branches open in one bank'], cDegN: ['El banco baja a {0} pF y el híbrido se desbalancea, pero se puede seguir a plena potencia: carga {1} %, frente/espalda {2} dB (sano: {3} % y {4} dB), ROE {5}.', 'The bank drops to {0} pF and the hybrid unbalances, but full power can continue: dump {1} %, front/back {2} dB (healthy: {3} % and {4} dB), SWR {5}.'],
  nShort: ['Con dos capacitores en serie por rama, uno que falla en corto no pone en corto el banco: la rama sigue con el otro y su capacidad se duplica. Con un solo capacitor por rama, un corto anula el banco entero. Una rama que falla abierta solo baja la capacidad total.', 'With two capacitors in series per branch, one failing short does not short the bank: the branch carries on with the other and its capacitance doubles. With a single capacitor per branch, a short kills the whole bank. A branch failing open only lowers the total capacitance.'],
  cVin: ['Tensión en la entrada', 'Input voltage'], cVcap: ['Tensión sobre los capacitores', 'Voltage across the capacitors'], rms: ['eficaz', 'rms'],
  cDump: ['Potencia en la carga a f0', 'Dump power at f0'], cDumpN: ['Usar una carga de 50 Ω de {0} W o más: lejos de f0 la potencia sube.', 'Use a 50 Ω load rated {0} W or more: dump power rises away from f0.'],
  cSwr: ['ROE en la entrada', 'Input SWR'], cSwrN: ['Se mantiene baja aunque el array esté mal ajustado.', 'It stays low even when the array is badly adjusted.'],
  lSer: ['L serie (unión A → unión B)', 'Series L (junction A → junction B)'], lSerN: ['X = {0} Ω, corriente {1} A eficaces.', 'X = {0} Ω, current {1} A rms.'],
  lSh: ['Rama en paralelo en la unión B', 'Shunt arm at junction B'], lShN: ['Tensión de trabajo {0} V o más.', 'Working voltage {0} V or more.'],
  lVj: ['Tensión en las uniones A y B', 'Voltage at junctions A and B'], lZin: ['Impedancia en la unión A', 'Impedance at junction A'],
  lM1: ['Adaptación a 50 Ω: serie', 'Match to 50 Ω: series'], lM2: ['Adaptación a 50 Ω: paralelo', 'Match to 50 Ω: shunt'],
  lMs: ['Del lado del transmisor.', 'On the transmitter side.'], lMl: ['Del lado de la unión A.', 'On the junction A side.'], lMnone: ['No hace falta adaptar.', 'No matching needed.'],
  hEl: ['El.', 'El.'], hRole: ['Función', 'Role'], hIdeal: ['Ideal', 'Ideal'], hReal: ['Calculada', 'Computed'], hI: ['I (A)', 'I (A)'], hZ: ['Zexc (Ω)', 'Zdrive (Ω)'], hP: ['P (W)', 'P (W)'], hSwr: ['ROE línea', 'Line SWR'],
  nHyb: ['El híbrido reparte bien solo cuando sus dos salidas ven 50 Ω. Las impedancias reales del array son distintas, por eso las corrientes calculadas se apartan de las ideales y aparece potencia en la carga. Esa potencia es el mejor indicador de ajuste.', 'The hybrid splits correctly only when both outputs see 50 Ω. The real array impedances differ, so the computed currents depart from the ideal ones and power shows up in the dump load. That power is the best tuning indicator.'],
  nSwitch: ['Cambio de dirección: una caja de relés rota qué elemento recibe cada salida (0°, −90°, −90°, −180°). Las cuatro líneas a los elementos son iguales, así que el circuito no cambia.', 'Direction switching: a relay box rotates which element gets each output (0°, −90°, −90°, −180°). The four element lines are equal, so the circuit stays the same.'],
  nLnet: ['Con líneas de λ/4 la corriente en cada elemento depende solo de la tensión en el otro extremo. La red L deja la unión B con la misma tensión que la A y 90° de atraso, así que las corrientes son las ideales a f0. Los valores dependen de las impedancias reales: se retocan en el campo. No hay carga que absorba el desbalance, así que la ROE cambia con la dirección si los elementos no son iguales.', 'With λ/4 lines the current in each element depends only on the voltage at the other end. The L network leaves junction B at the same voltage as A and 90° behind, so currents are the ideal ones at f0. The values depend on the real impedances and are trimmed in the field. No load absorbs imbalance, so SWR changes with direction if the elements differ.'],
  nLbad: ['Con estos parámetros la red L no tiene solución (resistencia negativa en los laterales). Se muestra el híbrido.', 'With these parameters the L network has no solution (negative resistance at the side elements). The hybrid is shown instead.'],
  nNeg: ['El elemento trasero tiene resistencia de excitación negativa: devuelve potencia a la red. Es normal en un 4 Square de bajas pérdidas.', 'The rear element has negative drive resistance: it returns power to the network. This is normal in a low-loss 4 Square.'],
  tLine: ['Línea', 'Line'], tQty: ['Cant.', 'Qty'], tElec: ['Eléctrico', 'Electrical'], tPhys: ['Largo físico', 'Physical length'], tCoax: ['Coaxial', 'Coax'], tUse: ['Uso', 'Use'],
  lnEl: ['Centro → elemento', 'Centre → element'], lnElU: ['Fuerza la corriente en cada elemento. Las cuatro iguales.', 'Forces the current in each element. All four equal.'],
  ln180: ['Inversora de 180°', '180° inverter'], ln180U: ['En serie con la línea del elemento frontal.', 'In series with the front element line.'],
  lnDel: ['Retardo entre arrays ({0}°)', 'Delay between arrays ({0}°)'], lnDelU: ['Se intercala en la bajada del array que queda adelante.', 'Inserted in the feed of the array that sits in front.'],
  lnQ: ['Sección de λ/4 de 75 Ω', '75 Ω λ/4 section'], lnQU: ['Una por array, desde la T: 50 Ω → 112,5 Ω; las dos en paralelo dan 56 Ω.', 'One per array, from the tee: 50 Ω → 112.5 Ω; both in parallel give 56 Ω.'],
  subLines: ['λ = {0} · largos con el VF nominal', 'λ = {0} · lengths at nominal VF'],
  reachOk: ['Una línea de λ/4 de {0} mide {1} y la distancia de la base al centro es {2}: alcanza.', 'A λ/4 line of {0} is {1} long and the base-to-centre distance is {2}: it reaches.'],
  reachNo: ['Una línea de λ/4 de {0} mide {1} y no alcanza los {2} hasta el centro. Se usan líneas de 3λ/4 (misma función, banda algo más angosta). Un coaxial foam de VF ≥ {3} permitiría λ/4.', 'A λ/4 line of {0} is {1} long and cannot cover the {2} to the centre. 3λ/4 lines are used (same function, slightly narrower bandwidth). A foam coax with VF ≥ {3} would allow λ/4.'],
  vfNote: ['El VF real varía entre lotes. Cortar largo y recortar midiendo la longitud eléctrica; nunca cortar por tabla.', 'Real VF varies between batches. Cut long and trim by measuring electrical length; never cut from a table.'],
  pwOk: ['{0}: apto. La línea más exigida equivale a {1} W y el cable admite unos {2} W a esta frecuencia.', '{0}: adequate. The most stressed line is equivalent to {1} W and the cable handles about {2} W at this frequency.'],
  pwNo: ['{0}: justo o insuficiente. La línea más exigida equivale a {1} W y el cable admite unos {2} W a esta frecuencia. Usar un coaxial más grueso.', '{0}: marginal or insufficient. The most stressed line is equivalent to {1} W and the cable handles about {2} W at this frequency. Use a heavier coax.'],
  duDir: ['Dirección', 'Direction'], duKind: ['Tipo', 'Type'], duPhi: ['Desfasaje', 'Phase shift'], duLine: ['Línea de retardo', 'Delay line'], duWhere: ['Va en la bajada de', 'Goes in the feed of'],
  broadside: ['transversal (broadside)', 'broadside'], endfire: ['longitudinal (end-fire)', 'end-fire'], oblique: ['oblicua', 'oblique'], none: ['ninguna (0°)', 'none (0°)'], arr: ['array {0}', 'array {0}'],
  duRec: ['Separación sugerida para este giro: {0} λ ({1}). Con el enfasador elegido da entre {2} dB (peor dirección) y {4} dB (mejor) sobre un vertical, con lóbulos secundarios a {3} dB o menos.', 'Suggested spacing for this rotation: {0} λ ({1}). With the chosen phasing system it gives between {2} dB (worst direction) and {4} dB (best) over one vertical, with side lobes at {3} dB or lower.'],
  duTouch: ['Por debajo de {0} λ ({1}) los campos de radiales de los dos arrays se tocan: unirlos con un cable colector en la línea media.', 'Below {0} λ ({1}) the radial fields of the two arrays touch: bond them with a bus wire on the midline.'],
  duSplit: ['Reparto de potencia: un transformador 2:1 (T1) baja de 50 a 25 Ω, y de ese punto salen las dos bajadas de 50 Ω en paralelo. No depende de la frecuencia. Las dos bajadas hasta las cajas enfasadoras tienen que ser del mismo largo, y la línea de retardo solo retarda su largo eléctrico si la entrada de cada 4 Square está cerca de 50 Ω.', 'Power split: a 2:1 transformer (T1) steps 50 down to 25 Ω, and from that point the two 50 Ω feeders leave in parallel. It does not depend on frequency. The two feeders to the phasing boxes must be the same length, and the delay line only delays by its electrical length if each 4 Square input is close to 50 Ω.'],
  duOblique: ['Con el lado sobre el eje las cuatro direcciones son oblicuas y usan la misma línea; solo cambia en qué bajada se intercala. Los lóbulos secundarios crecen rápido con la separación.', 'With the side on the axis all four directions are oblique and use the same line; only the feeder it goes into changes. Side lobes grow quickly with spacing.'],
  duAxis: ['Con la diagonal sobre el eje hay dos direcciones transversales (sin retardo, 0°) y dos longitudinales (con retardo).', 'With the diagonal on the axis there are two broadside directions (no delay, 0°) and two end-fire directions (with delay).'],
  bTx: ['TX', 'TX'], bSplit: ['Divisor', 'Splitter'], bSplit2: ['T + 2 × λ/4 75 Ω', 'Tee + 2 × λ/4 75 Ω'], bDelay: ['Caja de retardo', 'Delay box'], bDelay2: ['relés: línea en A, en B o ninguna', 'relays: line in A, in B or none'],
  bCtl: ['Controlador 4 Square {0}', '4 Square controller {0}'], bNow: ['Ahora: {0}', 'Now: {0}'], bIn: ['{0}° ({1}) en la bajada de {2}', '{0}° ({1}) in the feed of {2}'], bNo: ['sin retardo, las dos en fase', 'no delay, both in phase'],
  rItem: ['Dato', 'Item'], rType: ['Tipo', 'Type'], rRec: ['Cantidad recomendada por elemento', 'Recommended count per element'], rRecV: ['{0} (mínimo {1})', '{0} (minimum {1})'], rYours: ['Cantidad elegida', 'Chosen count'],
  rH: ['Altura recomendada', 'Recommended height'], rHV: ['{0} o más (mínimo {1})', '{0} or more (minimum {1})'], rHY: ['Altura elegida', 'Chosen height'], rLen: ['Largo de cada radial', 'Length of each radial'],
  rLoss: ['Pérdida de tierra estimada', 'Estimated ground loss'], rImax: ['Corriente máxima en un elemento', 'Highest element current'], rIrad: ['Corriente por radial', 'Current per radial'],
  rWireEl: ['Conductor del irradiante', 'Radiator conductor'], rWireElV: ['Tubo, torre o cable de 2 mm (AWG 12) o más', 'Tubing, tower or 2 mm wire (AWG 12) or larger'],
  rWireRad: ['Conductor de los radiales', 'Radial conductor'], rWireRadE: ['1,3 a 1,6 mm (AWG 14–16): manda la resistencia mecánica', '1.3 to 1.6 mm (AWG 14–16): mechanical strength decides'], rWireRadG: ['0,8 a 1,3 mm (AWG 16–20)', '0.8 to 1.3 mm (AWG 16–20)'],
  rTotal: ['Cable total para radiales', 'Total radial wire'],
  rnThin: ['Los radiales pueden ser más finos que el irradiante: el irradiante lleva toda la corriente ({0} A) y cada radial solo una fracción ({1} A con {2} radiales).', 'Radials can be thinner than the radiator: the radiator carries the whole current ({0} A) and each radial only a share ({1} A with {2} radials).'],
  rnElev: ['Radiales elevados: 4 por elemento es el mínimo; con 8 o más las corrientes se reparten mejor y el sistema es menos sensible al entorno. Cuanto más altos, menos pérdida: apuntar a 0,05 λ y no bajar de 0,02 λ ni de 2,5 m.', 'Elevated radials: 4 per element is the minimum; with 8 or more the currents share better and the system is less sensitive to its surroundings. The higher, the lower the loss: aim for 0.05 λ and stay above 0.02 λ and 2.5 m.'],
  rnElev2: ['Cada radial elevado es resonante (λ/4) y tiene alta tensión de RF en la punta: fuera del alcance de personas y animales. Poner un choke de modo común en cada punto de alimentación.', 'Each elevated radial is resonant (λ/4) and has high RF voltage at its tip: keep it out of reach of people and animals. Fit a common-mode choke at every feed point.'],
  rnLow: ['La altura elegida ({0}) está por debajo del mínimo recomendado ({1}).', 'The chosen height ({0}) is below the recommended minimum ({1}).'],
  rnFew: ['Con {0} radiales por elemento la pérdida de tierra es alta. Recomendado: {1} o más.', 'With {0} radials per element the ground loss is high. Recommended: {1} or more.'],
  rnGround: ['Radiales en el suelo: no son resonantes, el largo no es crítico. Conviene más cantidad que largo: 16 es el mínimo útil, 30 a 60 es un buen sistema, más de 120 casi no suma. Con pocos radiales alcanza con 0,1–0,15 λ.', 'Ground radials are not resonant and length is not critical. Count matters more than length: 16 is the useful minimum, 30 to 60 is a good system, beyond 120 adds little. With few radials 0.1–0.15 λ is enough.'],
  rnLossHint: ['Sin medición, la pérdida es una estimación que depende del suelo. Lo mejor es medir la R de cada vertical en resonancia (con los otros abiertos) y cargarla en "R medida".', 'Without a measurement the loss is an estimate that depends on the soil. Best is to measure each vertical\'s R at resonance (others open) and enter it under "Measured R".'],
  bItem: ['Ítem', 'Item'], bQty: ['Cantidad', 'Quantity'], bSpec: ['Especificación', 'Specification'],
  bEl: ['Elementos verticales', 'Vertical elements'], bRad: ['Cable para radiales', 'Radial wire'], bRadS: ['{0} radiales de {1}', '{0} radials of {1}'],
  bLq: ['Líneas a los elementos', 'Element lines'], bL180: ['Línea de 180°', '180° line'], bInd: ['Inductor bifilar del híbrido', 'Hybrid bifilar inductor'], bCap: ['Capacitores del híbrido', 'Hybrid capacitors'],
  bDump: ['Carga de 50 Ω', '50 Ω dump load'], bRelay: ['Caja de relés de dirección', 'Direction relay box'], bRelayS: ['4 direcciones, relés para {0} A y {1} V de RF', '4 directions, relays for {0} A and {1} V RF'],
  bChoke: ['Chokes de modo común', 'Common-mode chokes'], bChokeS: ['Uno en la base de cada elemento', 'One at the base of each element'],
  bLs: ['Inductor serie de la red L', 'L-network series inductor'], bLsh: ['Rama en paralelo de la red L', 'L-network shunt arm'], bLm: ['Red de adaptación a 50 Ω', '50 Ω matching network'],
  bQs: ['Secciones de λ/4 de 75 Ω (divisor)', '75 Ω λ/4 sections (splitter)'], bDl: ['Línea de retardo', 'Delay line'], bDbox: ['Relés del Master Phaser', 'Master Phaser relays'], bFeed: ['Bajadas de 50 Ω de igual largo', 'Equal-length 50 Ω feeders'], bFeedS: ['Una por array, mismo tipo y mismo largo', 'One per array, same type and length'],
  perArr: ['por array', 'per array'],
  dirsLab: ['Direcciones de disparo', 'Directions of fire'], d4: ['4 · por las diagonales', '4 · through corners'], d8: ['8 · cada 45° (K3LC)', '8 · every 45° (K3LC)'],
  planNoteS: ['Disparo por un lado (K3LC): elementos {0} frontales (−90°) y elementos {1} traseros (0°). El haz sale perpendicular al lado, hacia {2}°. La línea de 180° queda fuera de circuito.', 'Firing through a side (K3LC): elements {0} are the front pair (−90°) and elements {1} the rear pair (0°). The beam leaves square to the side, towards {2}°. The 180° line is out of circuit.'],
  nSideH: ['Por los lados el híbrido ve cargas muy distintas en sus dos salidas y las corrientes calculadas se apartan bastante de las ideales: revisar la tabla y el frente/espalda. La potencia en la carga puede ser baja igual, así que aquí no alcanza como indicador. Probar con líneas de otra impedancia o con la red L.', 'Through the sides the hybrid sees very different loads on its two outputs and the computed currents depart a good deal from the ideal ones: check the table and the front/back. Dump power can still be low, so here it is not a sufficient indicator. Try lines of another impedance, or the L network.'],
  nSideL: ['La red L necesita valores distintos para las direcciones por diagonal y por lado. Con 8 direcciones hacen falta dos juegos de L y C conmutados por relé, o usar el híbrido.', 'The L network needs different values for corner and side directions. With 8 directions two relay-switched sets of L and C are required, or use the hybrid.'],
  n8: ['Conmutación de 8 direcciones según K3LC: seis relés (cuatro inversores simples y dos dobles) llevan cada línea a la salida de 0°, −90° o 180°; un selector de 8 posiciones con matriz de diodos los maneja, y sin tensión de control queda una dirección por defecto.', 'Eight-direction switching after K3LC: six relays (four SPDT and two DPDT) route each line to the 0°, −90° or 180° output; an 8-position switch with a diode matrix drives them, and with no control voltage a default direction remains.'],
  cCore: ['Núcleo sugerido', 'Suggested core'], cCoreN: ['Para {0} W en un híbrido. Bobinado bifilar con {1}. Escala: {2}. Verificar que no caliente en transmisión continua.', 'For {0} W per hybrid. Bifilar winding with {1}. Scale: {2}. Check it does not heat in continuous transmission.'],
  cRelay: ['Relés sugeridos', 'Suggested relays'], rl_pcb16: ['De potencia para impreso, 16 A', 'PCB power relay, 16 A'], rl_pwr30: ['De potencia, 30 A', 'Power relay, 30 A'], rl_vac: ['De vacío', 'Vacuum relay'],
  cRelayN: ['Ejemplos: {0}. En los contactos: {1} A y {2} V eficaces con carga adaptada; con ROE suben. Conmutar siempre sin RF. Escala: hasta 800 W impreso 16 A, hasta 2 kW potencia 30 A, más de 2 kW vacío.', 'Examples: {0}. At the contacts: {1} A and {2} V rms when matched; they rise with SWR. Never switch with RF applied. Scale: up to 800 W PCB 16 A, up to 2 kW power 30 A, above 2 kW vacuum.'],
  bRelay8: ['8 relés inversores, 6 líneas de control', '8 changeover relays, 6 control lines'], bRelay4: ['8 relés inversores, 6 líneas de control', '8 changeover relays, 6 control lines'],
  upTo: ['hasta {0} W: {1}', 'up to {0} W: {1}'], above: ['más: {0}', 'above: {0}'],
  hCtl: ['Caja enfasadora: relés de dirección', 'Phasing box: direction relays'], hTruth: ['Tabla de relés por dirección', 'Relay table by direction'],
  ctlSub: ['Camino activo en naranja · dirección {0}°', 'Active path in orange · direction {0}°'],
  fdC: ['{0}° · por la diagonal', '{0}° · through a corner'], fdS: ['{0}° · por un lado', '{0}° · through a side'],
  busFrom: ['del enfasador', 'from the phasing unit'], ctDir: ['Dirección', 'Direction'], ctOn: ['Activos', 'On'],
  ctN1: ['Cada elemento tiene dos relés inversores: el primero (K1 a K4) lo lleva a la salida de −90° o lo pasa al segundo, que elige entre 0° y 180°. Los segundos van de a pares con una sola línea de control cada par (K5 con K6, K7 con K8), porque dos elementos vecinos nunca necesitan 0° y 180° a la vez. Son 8 relés y 6 líneas. Sin tensión de control queda la dirección {0}°.', 'Each element has two changeover relays: the first (K1 to K4) takes it to the −90° output or hands it to the second, which picks between 0° and 180°. The second relays work in pairs on a single control line per pair (K5 with K6, K7 with K8), because two neighbouring elements never need 0° and 180° at once. That is 8 relays and 6 lines. With no control voltage the array fires at {0}°.'],
  ctN2: ['En el controlador: una llave rotativa de {0} posiciones y una matriz de {1} diodos (uno por cada línea activa de cada posición, tipo 1N4148). El cable lleva 6 hilos de relés, masa y la señal del detector de carga: 8 hilos, o sea un cable UTP.', 'In the controller: a {0}-position rotary switch and a matrix of {1} diodes (one per active line per position, 1N4148 type). The cable carries 6 relay wires, ground and the dump detector signal: 8 wires, that is one UTP cable.'],
  ctN3: ['Con 4 direcciones la matriz de relés es la misma; solo se usan cuatro posiciones de la llave. El híbrido (L1, L2, C1, C2) no cambia nunca con la dirección: lo único que cambia es a qué salida va cada elemento.', 'With 4 directions the relay matrix is the same; only four switch positions are used. The hybrid (L1, L2, C1, C2) never changes with direction: the only thing that changes is which output each element goes to.'],
  ctN4: ['Indicador en el controlador: lo útil es medir la potencia en la carga del híbrido, no la ROE de entrada. Un detector de RF sobre la carga (divisor resistivo, diodo y capacitor) y un par de hilos hasta una barra de LEDs o un instrumento alcanzan para ver el mínimo en cada dirección. Los controladores comerciales rotulan esa barra como SWR.', 'Indicator on the controller: the useful reading is the power in the hybrid dump load, not input SWR. An RF detector on the load (resistive divider, diode and capacitor) and a pair of wires to an LED bar or a meter are enough to watch the minimum in each direction. Commercial controllers label that bar SWR.'],
  ctN5: ['Bobinas de relé con diodo en paralelo, capacitor de desacople de 10 nF a masa en cada hilo de control y choke de RF en la entrada del cable. No conmutar con RF aplicada: conviene un enclavamiento con el PTT.', 'Relay coils with a diode across them, a 10 nF bypass capacitor to ground on each control wire and an RF choke where the cable enters. Never switch with RF applied: a PTT interlock is worth having.'],
  n50: ['Líneas a los elementos de {0} Ω con híbrido: las salidas del híbrido quedan mal cargadas. En esta dirección la carga se lleva {1} % y el frente/espalda de un 4 Square es {2} dB; con líneas de 75 Ω serían {3} % y {4} dB. Usar 75 Ω (RG-11, RG-6) en las cuatro líneas a los elementos; el coaxial de 50 Ω va en la línea de 180°, los retardos y las bajadas.', 'Element lines of {0} Ω with the hybrid: the hybrid outputs are badly loaded. In this direction the dump load takes {1} % and one 4 Square has {2} dB front/back; with 75 Ω lines it would be {3} % and {4} dB. Use 75 Ω (RG-11, RG-6) for the four element lines; 50 Ω coax belongs in the 180° line, the delays and the feeders.'],
  h50: ['Con híbrido conviene 75 Ω en estas líneas.', 'With the hybrid, 75 Ω is the better choice for these lines.'],
  hNec: ['Validación con NEC-2', 'NEC-2 validation'],
  necIntro: ['Corre el motor NEC-2 (nec2c) dentro de la página sobre el modelo de alambres de este diseño: verticales, radiales y suelo real. Calcula la matriz de impedancias y el campo de cada elemento; con eso se recalculan el enfasador y el diagrama para cualquier dirección sin volver a correr.', 'Runs the NEC-2 engine (nec2c) inside the page on the wire model of this design: verticals, radials and real ground. It computes the impedance matrix and the field of each element; from those the phasing system and the pattern are recalculated for any direction without running again.'],
  nGround: ['Suelo', 'Ground'], g_perfect: ['Perfecto', 'Perfect'], g_salt: ['Agua salada', 'Salt water'], g_vgood: ['Muy bueno', 'Very good'], g_good: ['Bueno', 'Good'], g_avg: ['Medio', 'Average'], g_poor: ['Pobre', 'Poor'], g_custom: ['Otro', 'Custom'],
  nWire: ['Radio del conductor (mm)', 'Wire radius (mm)'], nSegV: ['Segmentos por vertical', 'Segments per vertical'], nSegR: ['Segmentos por radial', 'Segments per radial'],
  nRes: ['Elementos llevados a resonancia', 'Elements brought to resonance'], nRun: ['Correr NEC-2 ({0} segmentos)', 'Run NEC-2 ({0} segments)'], nRunning: ['Calculando…', 'Running…'],
  nAz: ['Azimut: forma del diagrama', 'Azimuth: pattern shape'], nEl: ['Elevación en la dirección del haz', 'Elevation along the beam'], nZ: ['Impedancias', 'Impedances'],
  nDeck: ['Modelo NEC (archivo de entrada)', 'NEC model (input file)'], nCopy: ['Copiar', 'Copy'], nSave: ['Descargar .nec', 'Download .nec'], nManual: ['Editar a mano', 'Edit by hand'], nRaw: ['Correr este texto', 'Run this text'],
  nNone: ['Todavía no se corrió. El modelo tiene {0} segmentos.', 'Not run yet. The model has {0} segments.'], nBig: ['Modelo grande: puede tardar bastante. Bajar segmentos o radiales.', 'Large model: it may take a while. Reduce segments or radials.'],
  nDone: ['NEC-2 corrió en {0} s con {1} segmentos.', 'NEC-2 ran in {0} s with {1} segments.'], nStale: ['El diseño cambió desde la última corrida: los resultados de abajo son del modelo anterior. Volver a correr.', 'The design changed since the last run: the results below belong to the previous model. Run again.'],
  nErr: ['NEC-2 no pudo correr: {0}', 'NEC-2 could not run: {0}'], nNoWasm: ['Este visor no permite WebAssembly. Abrir el archivo en el navegador o desde GitHub Pages.', 'This viewer does not allow WebAssembly. Open the file in a browser or from GitHub Pages.'],
  nLgN: ['NEC-2', 'NEC-2'], nLgC: ['Calculador', 'Calculator'], nNorm: ['Ambos normalizados a su máximo', 'Both normalised to their own peak'],
  nGain: ['Ganancia a {0}° de elevación', 'Gain at {0}° elevation'], nPeak: ['Ganancia máxima', 'Peak gain'], nToa: ['Ángulo de salida', 'Take-off angle'],
  nDumpR: ['Potencia en la carga', 'Dump power'], nSwrR: ['ROE sin adaptar', 'SWR unmatched'], nSelf: ['Propia de un elemento', 'Self, one element'], nAdj: ['Mutua con el vecino', 'Mutual, adjacent'], nDia: ['Mutua con el opuesto', 'Mutual, diagonal'],
  nCalc: ['Calculador', 'Calculator'], nNec: ['NEC-2', 'NEC-2'],
  nN1: ['NEC modela {0} radiales por elemento (máximo 24 por unión en este modelo); el diseño tiene {1}.', 'NEC models {0} radials per element (24 per junction at most in this model); the design has {1}.'],
  nN2: ['Radiales en el suelo: NEC-2 no entierra alambres, se modelan a 5 cm de altura. Es una aproximación.', 'Ground radials: NEC-2 cannot bury wires, so they are modelled 5 cm above ground. This is an approximation.'],
  nN3: ['Los radiales elevados de cada elemento van a alturas escalonadas ({0} m entre un elemento y el siguiente) para que no se toquen al cruzarse.', 'The elevated radials of each element sit at staggered heights ({0} m between one element and the next) so they do not touch where they cross.'],
  nN4: ['Con "llevados a resonancia" se anula la reactancia propia de cada elemento, como al recortarlo en el campo. La reactancia propia que da NEC sin recortar es {0} Ω.', 'With "brought to resonance" each element\'s self reactance is cancelled, as when trimming it in the field. The self reactance NEC gives untrimmed is {0} Ω.'],
  nN5: ['El enfasador se recalculó con las impedancias de NEC; por eso corrientes y potencia en la carga pueden diferir de las del calculador.', 'The phasing system was recalculated with NEC\'s impedances; that is why currents and dump power can differ from the calculator\'s.'],
  nN6: ['Sistema dual: se usan las corrientes de un array calculadas con su propia matriz y el retardo entre arrays; el acoplamiento entre los ocho elementos entra en campo y potencia.', 'Dual system: one array\'s currents from its own matrix plus the inter-array delay are used; coupling among all eight elements enters the field and the power.'],
  nRawSum: ['Salida de NEC ({0} líneas). Ganancia máxima en los diagramas: {1} dBi.', 'NEC output ({0} lines). Highest gain in the patterns: {1} dBi.'],
  duG: ['Ganancia*', 'Gain*'], duFB: ['F/E', 'F/B'], duSL: ['Lóbulo sec.', 'Side lobe'],
  duGn: ['* dB sobre un vertical con los mismos radiales, a la separación actual y con el enfasador elegido. Un solo 4 Square da {0} dB por las diagonales y {1} dB por los lados.', '* dB over one vertical with the same radials, at the current spacing and with the chosen phasing system. One 4 Square alone gives {0} dB through corners and {1} dB through sides.'],
  ctN0: ['Qué se arma: la caja enfasadora va afuera, en el centro del array, con el híbrido, la carga y estos relés. El controlador va en la estación, con la perilla, los LEDs de dirección y el indicador de carga. Los une un cable de control.', 'What you build: the phasing box goes outdoors, at the centre of the array, with the hybrid, the dump load and these relays. The controller goes in the shack, with the knob, the direction LEDs and the dump indicator. A control cable joins them.'],
  ctN6: ['Funciones que conviene sumar al controlador: LEDs de dirección; protección que abre el lazo de PTT del amplificador si la potencia en la carga pasa un umbral; y el mismo lazo de PTT para impedir conmutar con RF aplicada.', 'Functions worth adding to the controller: direction LEDs; a protection that opens the amplifier PTT loop if dump power exceeds a threshold; and the same PTT loop to prevent switching with RF applied.'],
  capS: ['Capacitores en serie por rama', 'Capacitors in series per branch'],
  swrEq: ['≈ ROE {0} en los elementos', '≈ SWR {0} at the elements'],
  nInv: ['El desfasaje de 180° puede hacerse con la línea de λ/2 o con un transformador inversor 1:1 bobinado en un segundo toroide dentro de la caja, que es lo habitual en cajas comerciales: ocupa menos y no depende de la frecuencia.', 'The 180° shift can come from the λ/2 line or from a 1:1 inverting transformer wound on a second toroid inside the box, as commercial boxes usually do: it is smaller and does not depend on frequency.'],
  z0n: ['Para que cada salida del híbrido vea 100 Ω (dos en paralelo dan 50 Ω), con elementos de {0} Ω de resistencia en la base la línea de λ/4 ideal es de {1} Ω. Con 75 Ω el elemento ideal tiene unos 56 Ω; con 36 Ω conviene línea de 60 Ω o adaptar cada elemento a 50 Ω.', 'For each hybrid output to see 100 Ω (two in parallel give 50 Ω), with elements of {0} Ω base resistance the ideal λ/4 line is {1} Ω. With 75 Ω the ideal element is about 56 Ω; at 36 Ω use 60 Ω line or match each element to 50 Ω.'],
  hCon: ['Controlador (en la estación): diagrama en bloques', 'Controller (in the shack): block diagram'], hCable: ['Cable de control: 8 hilos', 'Control cable: 8 wires'],
  cbKnob: ['Perilla', 'Knob'], cbKnob2: ['8 posiciones', '8 positions'], cbLed: ['LEDs de dirección', 'Direction LEDs'], cbMat: ['Matriz de diodos', 'Diode matrix'], cbMat2: ['8 direcciones → 6 líneas', '8 directions → 6 lines'],
  cbLatch: ['Retención', 'Latch'], cbLatch2: ['no cambia con PTT', 'frozen while PTT'], cbDrv: ['Excitadores', 'Drivers'], cbDrv2: ['6 salidas de 12 V', '6 outputs, 12 V'], cbBox: ['Caja enfasadora', 'Phasing box'], cbBox2: ['8 relés + detector', '8 relays + detector'],
  cbCal: ['Ajuste de escala', 'Scale trim'], cbBar: ['Barra de 10 LEDs', '10-LED bar'], cbBar2: ['potencia en la carga', 'dump power'], cbCmp: ['Fin de escala', 'Full scale'], cbCmp2: ['alarma', 'alarm'], cbPtt: ['Relé de PTT', 'PTT relay'], cbPtt2: ['+ zumbador', '+ buzzer'],
  cbRig: ['PTT del equipo', 'PTT from rig'], cbPa: ['PTT al amplificador', 'PTT to amplifier'], cb6: ['6 hilos de relés', '6 relay wires'], cbDc: ['señal de carga (CC)', 'dump signal (DC)'],
  cwWire: ['Hilo', 'Wire'], cwUse: ['Función', 'Function'], cwRel: ['Relé {0}: elemento {1} a −90° o a su relé de 0°/180°', 'Relay {0}: element {1} to −90° or to its 0°/180° relay'], cwPair: ['Relés {0} y {1} juntos: 0° o 180° para los elementos {2} y {3}', 'Relays {0} and {1} together: 0° or 180° for elements {2} and {3}'],
  cwGnd: ['Masa', 'Ground'], cwDc: ['Tensión continua del detector de potencia en la carga', 'DC voltage from the dump power detector'],
  cnDet: ['Detector en la caja enfasadora: divisor R1 = {0} kΩ ({1} W o más) y R2 = 10 kΩ sobre la carga, diodo Schottky y filtro de 100 nF + 1 µF. Da unos {2} V de continua con {3} W en la carga, que se toma como fondo de escala.', 'Detector in the phasing box: divider R1 = {0} kΩ ({1} W or more) and R2 = 10 kΩ across the dump load, Schottky diode and a 100 nF + 1 µF filter. It gives about {2} V DC with {3} W in the load, taken as full scale.'],
  cnCal: ['Calibración: con las cuatro salidas abiertas toda la potencia va a la carga y la ROE de entrada sigue baja. Transmitir la potencia que se quiere como fondo de escala y ajustar el preset hasta encender el último LED.', 'Calibration: with all four outputs open, all the power goes to the dump load and input SWR stays low. Transmit the power wanted as full scale and set the trimmer until the last LED lights.'],
  cnRule: ['Lectura: la fracción de potencia en la carga equivale a una ROE en los elementos. 1/10 de la potencia es ROE 2; 1/100 es ROE 1,2. Con el array bien ajustado quedan pocos watts.', 'Reading: the fraction of power in the dump load maps to an SWR at the elements. 1/10 of the power is SWR 2; 1/100 is SWR 1.2. A well-adjusted array leaves only a few watts.'],
  cnProt: ['Protección: al llegar a fondo de escala suena el zumbador y se abre el lazo de PTT hacia el amplificador. La retención impide que los relés cambien mientras hay PTT, así nunca se conmuta con RF.', 'Protection: at full scale the buzzer sounds and the PTT loop to the amplifier opens. The latch stops the relays changing while PTT is active, so nothing switches with RF applied.'],
  cnLine: ['Cada hilo de relé lleva en la caja un diodo en antiparalelo con la bobina, un varistor de 14 V y 10 nF a masa.', 'Each relay wire has, at the box, a diode across the coil, a 14 V varistor and 10 nF to ground.'],
  rMeas: ['R medida de un elemento solo (Ω)', 'Measured R of one element alone (Ω)'], radRatio: ['Radial elevado / irradiante', 'Elevated radial / radiator'],
  rBase: ['Resistencia de base usada', 'Base resistance used'], rBaseM: ['{0} Ω (medida)', '{0} Ω (measured)'], rBaseE: ['{0} Ω (estimada)', '{0} Ω (estimated)'],
  rnMeas: ['Cargar aquí la R que se mide en la base de un vertical solo, en resonancia y con los otros tres desconectados. Con radiales elevados el objetivo es 50 Ω: es lo que pide el híbrido con líneas de 75 Ω. Vacío, la página estima la pérdida.', 'Enter the R measured at the base of one vertical alone, at resonance and with the other three disconnected. With elevated radials the target is 50 Ω: that is what the hybrid wants with 75 Ω lines. Left empty, the page estimates the loss.'],
  rnEff: ['De los {0} Ω, unos 36 Ω corresponden a radiación y {1} Ω a pérdida: alrededor de {2} dB menos que un sistema sin pérdidas.', 'Of the {0} Ω, about 36 Ω is radiation and {1} Ω is loss: around {2} dB below a lossless system.'],
  rnTrim: ['Ajuste a 50 Ω: los radiales elevados se cortan un 5 % más largos que el irradiante como punto de partida. La resistencia se retoca subiendo o bajando la altura o la pendiente de los radiales (más bajos o más inclinados hacia abajo, más resistencia), casi sin mover la resonancia.', 'Trimming to 50 Ω: elevated radials start 5 % longer than the radiator. Resistance is trimmed by raising or lowering the height or slope of the radials (lower, or sloping further down, gives more resistance), with little effect on resonance.'],
  nLow: ['Radiales a {0} λ del suelo: por debajo de 0,03 λ NEC-2 subestima la pérdida de tierra y da una resistencia de base de 15 a 20 Ω menor que la real. Cargar la R medida para calibrar el modelo.', 'Radials {0} λ above ground: below 0.03 λ NEC-2 underestimates ground loss and gives a base resistance 15 to 20 Ω lower than reality. Enter the measured R to calibrate the model.'],
  nCal: ['Calibrado con la medición: NEC da {0} Ω de resistencia propia y se agregaron {1} Ω en serie en la base de cada elemento para llegar a los {2} Ω medidos. Esa resistencia cuenta como pérdida en la ganancia.', 'Calibrated to the measurement: NEC gives {0} Ω self resistance and {1} Ω was added in series at each element base to reach the measured {2} Ω. That resistance counts as loss in the gain.'],
  nCalNo: ['NEC da {0} Ω de resistencia propia, más que los {1} Ω medidos, así que no se agregó nada.', 'NEC gives {0} Ω self resistance, more than the measured {1} Ω, so nothing was added.'],
  hGuide: ['Guía paso a paso', 'Step-by-step guide'],
  gIntro: ['Para armar el array sin saltearse nada. Los números salen del diseño cargado a la izquierda. Se trabaja con un vertical por vez; los otros tres quedan desconectados hasta el paso 7.', 'To build the array without skipping anything. The numbers come from the design entered on the left. Work on one vertical at a time; the other three stay disconnected until step 7.'],
  gRlab: ['R que mediste (Ω)', 'R you measured (Ω)'],
  g1: ['<b>Elegir el diseño.</b> Cargar banda, potencia y tipo de radiales. Anotar: irradiante de {0}, {1} radiales de {2} por vertical{3}.', '<b>Choose the design.</b> Enter band, power and radial type. Note down: radiator {0}, {1} radials of {2} per vertical{3}.'],
  g1h: [', radiales a {0} de altura', ', radials {0} high'],
  g2: ['<b>Armar un solo vertical</b> con todos sus radiales, y un choke en el punto de alimentación. No conectar todavía ningún otro.', '<b>Build one vertical only</b> with all its radials, and a choke at the feed point. Do not connect any other yet.'],
  g3: ['<b>Llevarlo a resonancia.</b> Con el analizador en la base, buscar la frecuencia donde X = 0. Si queda por debajo de {0} kHz, acortar el irradiante; si queda por encima, alargarlo. Como guía, {1} cm mueven unos 10 kHz.', '<b>Bring it to resonance.</b> With the analyzer at the base, find the frequency where X = 0. If it is below {0} kHz, shorten the radiator; if above, lengthen it. As a guide, {1} cm moves it about 10 kHz.'],
  g4: ['<b>Leer la R en resonancia</b> y cargarla en el recuadro. El objetivo es 50 Ω (entre 45 y 56 Ω está bien).', '<b>Read R at resonance</b> and enter it in the box. The target is 50 Ω (45 to 56 Ω is fine).'],
  gOk: ['<b>{0} Ω: está bien.</b> No hace falta adaptar. Así como está, la carga del híbrido se lleva el {1} % en esta dirección.', '<b>{0} Ω: this is fine.</b> No matching needed. As it is, the hybrid dump load takes {1} % in this direction.'],
  gLow: ['<b>{0} Ω: está bajo.</b> Si se deja así, la carga se lleva el {1} % en esta dirección. Para subirlo, en este orden:', '<b>{0} Ω: this is low.</b> Left as is, the dump load takes {1} % in this direction. To raise it, in this order:'],
  gLow1: ['Bajar las puntas de los radiales para darles pendiente. Cada 5° de pendiente suma unos 6 Ω, y es resistencia de radiación, no pérdida. Volver a resonar y medir.', 'Lower the radial tips to give them slope. Each 5° of slope adds about 6 Ω, and it is radiation resistance, not loss. Re-resonate and measure.'],
  gLow2: ['Si no se puede dar pendiente: acortar el irradiante hasta leer X = −{0} Ω en {1} kHz (unos {2} cm) y poner una bobina de {3} µH entre la base del irradiante y la unión de los radiales. Queda en 50 Ω.', 'If slope is not possible: shorten the radiator until X reads −{0} Ω at {1} kHz (about {2} cm) and fit a {3} µH coil from the radiator base to the radial junction. That gives 50 Ω.'],
  gHigh: ['<b>{0} Ω: está alto.</b> Si se deja así, la carga se lleva el {1} % en esta dirección. Para bajarlo, en este orden:', '<b>{0} Ω: this is high.</b> Left as is, the dump load takes {1} % in this direction. To lower it, in this order:'],
  gHigh1: ['Quitar pendiente a los radiales o subirlos. Si ya están horizontales y altos, lo que sobra es pérdida: agregar radiales (8 o más) y revisar conexiones.', 'Remove slope from the radials or raise them. If they are already level and high, the excess is loss: add radials (8 or more) and check connections.'],
  gHigh2: ['Si no alcanza: un capacitor de {0} pF entre la base del irradiante y los radiales, y una bobina de {1} µH en serie hacia el coaxial. Queda en 50 Ω.', 'If that is not enough: a {0} pF capacitor from the radiator base to the radials, and a {1} µH coil in series towards the coax. That gives 50 Ω.'],
  gSame: ['Lo que se haga en un vertical se repite igual en los cuatro: misma pendiente, misma bobina, mismo capacitor. Si no, cambian las fases.', 'Whatever is done to one vertical is repeated identically on all four: same slope, same coil, same capacitor. Otherwise the phases change.'],
  g5: ['<b>Repetir los pasos 2 a 4 en los otros tres,</b> uno por vez y con los demás desconectados. Los cuatro tienen que resonar en la misma frecuencia y dar la misma R, con las mismas medidas.', '<b>Repeat steps 2 to 4 on the other three,</b> one at a time with the rest disconnected. All four must resonate at the same frequency and show the same R, with the same dimensions.'],
  g6: ['<b>Cargar la R final</b> en «R medida de un elemento solo» y cortar las líneas midiéndolas: cuatro de {0} ({1}) y la de 180°.', '<b>Enter the final R</b> under "Measured R of one element alone" and cut the lines by measurement: four of {0} ({1}) and the 180° one.'],
  g7: ['<b>Probar la caja sola.</b> Conectar transmisor, carga y controlador, sin ningún elemento. Con poca potencia toda va a la carga: ajustar el fondo de escala de la barra.', '<b>Test the box alone.</b> Connect transmitter, dump load and controller, with no elements. At low power everything goes to the load: set the bar full scale.'],
  g8: ['<b>Conectar los cuatro elementos</b> y transmitir con poca potencia en cada dirección. La barra tiene que quedar baja y parecida en todas. Si en una dirección sube mucho, hay un elemento o una línea distinta.', '<b>Connect the four elements</b> and transmit at low power in each direction. The bar must stay low and similar in all of them. If one direction reads much higher, an element or a line is different.'],
  g9: ['<b>Verificar en el aire.</b> Con una señal lejana y estable, girar la perilla: tiene que notarse el frente/espalda. Recién entonces subir la potencia.', '<b>Check on the air.</b> With a distant, steady signal, turn the knob: the front/back must be evident. Only then raise the power.'],
  g10: ['<b>Sistema dual.</b> Hacer todo lo anterior con cada array por separado, en modo «solo A» y «solo B». Después pasar a A + B y comparar cada dirección contra un array solo.', '<b>Dual system.</b> Do all of the above with each array separately, in "A only" and "B only" mode. Then switch to A + B and compare each direction against one array alone.'],
  gWhyT: ['Ohms buenos y ohms malos', 'Good ohms and bad ohms'],
  gWhy1: ['La R que marca el analizador es la suma de dos cosas: la resistencia de radiación, que es potencia que sale al aire, y la pérdida, que es potencia que calienta el suelo. Los 50 Ω se pueden alcanzar con cualquiera de las dos, pero no rinden igual.', 'The R the analyzer shows is the sum of two things: radiation resistance, which is power leaving as signal, and loss, which is power heating the ground. 50 Ω can be reached with either, but they do not perform the same.'],
  gWhy2: ['Radiales con pendiente suben la resistencia de radiación: son ohms buenos. En NEC, un vertical de 80 m con radiales a 8 m pasa de 27 Ω (horizontales) a 45 Ω con 15° de pendiente y pierde apenas 0,1 dB.', 'Sloping radials raise radiation resistance: good ohms. In NEC, an 80 m vertical with radials at 8 m goes from 27 Ω (level) to 45 Ω with 15° of slope and loses barely 0.1 dB.'],
  gWhy3: ['Radiales muy bajos o pocos suben la pérdida: son ohms malos. Agregar radiales ayuda sobre todo a que la corriente se reparta pareja y el ajuste sea estable; 8 a 12 es un buen número. Subirlos reduce la pérdida, pero baja la R y hay que recuperarla con pendiente.', 'Very low or very few radials raise loss: bad ohms. Adding radials mainly helps current share evenly and makes the adjustment stable; 8 to 12 is a good number. Raising them reduces loss, but lowers R, which is then recovered with slope.'],
  gWhy4: ['Receta: 8 o más radiales, tan altos como se pueda (3 m o más), y llegar a 50 Ω dándoles pendiente.', 'Recipe: 8 or more radials, as high as practical (3 m or more), and reach 50 Ω by sloping them.'],
  cnBlk: ['Es un diagrama en bloques: muestra las funciones y cómo se conectan, no es un esquema eléctrico con componentes. Va un controlador por cada caja enfasadora: con un array es uno, con dos arrays son dos (más el control del Master Phaser).', 'This is a block diagram: it shows the functions and how they connect, not an electrical schematic with components. There is one controller per phasing box: one for a single array, two for two arrays (plus the Master Phaser control).'],
  cnRef: ['Para la electrónica completa del controlador sirve de referencia el hardware abierto de RemoteQTH (esquemas y placas con licencia Creative Commons no comercial): <a href="https://remoteqth.com/4-sq-8dir.php">remoteqth.com/4-sq-8dir.php</a>.', 'For the complete controller electronics, the RemoteQTH open hardware is a good reference (schematics and boards under a non-commercial Creative Commons licence): <a href="https://remoteqth.com/4-sq-8dir.php">remoteqth.com/4-sq-8dir.php</a>.'],
  bT1: ['Transformador 2:1 (T1)', '2:1 transformer (T1)'], bT1s: ['Autotransformador de 7 espiras con derivación en la 5.ª (50 Ω : 25,5 Ω) sobre {0}, cable PTFE AWG 12. Verificar en el banco con dos cargas de 50 Ω.', 'Autotransformer of 7 turns tapped at the 5th (50 Ω : 25.5 Ω) on {0}, AWG 12 PTFE wire. Check on the bench with two 50 Ω loads.'],
  bConn: ['Conectores coaxiales', 'Coax connectors'], bConnS: ['Transmisor, A, B, y entrada y salida de cada línea de retardo', 'Transmitter, A, B, and in and out of each delay line'],
  bDboxS: ['4 inversores simples (K1, K2, K3A, K3B) para {0} A y {1} V; 4 inversores dobles (K4, K5, K6a, K6b) para {2} A', '4 SPDT (K1, K2, K3A, K3B) for {0} A and {1} V; 4 DPDT (K4, K5, K6a, K6b) for {2} A'],
  mpT1: ['T1 · 2:1', 'T1 · 2:1'], mpDir: ['rama directa', 'direct branch'], mpDly: ['rama retardada', 'delayed branch'], mpL: ['L{0}', 'L{0}'], mpSw: ['cruza', 'swap'], mpTo: ['a la caja {0}', 'to box {0}'],
  mpN7: ['T1: autotransformador de 7 espiras con derivación en la 5.ª espira, lo que da 50 Ω a 25,5 Ω. Entrada en el extremo, salida en la derivación. Núcleo de ferrita tipo 61 de 61 mm (dos apilados por encima de 1,5 kW). Es un punto de partida: se verifica con dos cargas de 50 Ω en las salidas, buscando ROE menor que 1,2 en la banda.', 'T1: autotransformer of 7 turns tapped at the 5th turn, giving 50 Ω to 25.5 Ω. Input at the end, output at the tap. Type 61 ferrite core, 61 mm (two stacked above 1.5 kW). It is a starting point: check it with two 50 Ω loads on the outputs, looking for SWR below 1.2 across the band.'],
  mpN8: ['Pendiente: el circuito de control (llave, diodos y LED de aviso) está descripto y tabulado, todavía no dibujado componente por componente, y no hay diseño de placa.', 'Pending: the control circuit (switch, diodes and warning LED) is described and tabulated, not yet drawn component by component, and there is no board design.'],
  mcT: ['Master Phaser: circuito de control', 'Master Phaser: control circuit'], mcParts: ['Componentes del control', 'Control parts'],
  mcIntro: ['La llave de modo maneja directamente K1, K2, K3A y K3B. Los relés de retardo K4, K5 y K6 se manejan solos según la dirección, que se lee de los dos controladores. Solo reciben tensión en A + B.', 'The mode switch drives K1, K2, K3A and K3B directly. Delay relays K4, K5 and K6 are driven automatically from the direction, read from both controllers. They only get voltage in A + B.'],
  mcJA: ['Controlador {0}', 'Controller {0}'], mcJ2: ['8 líneas de dirección', '8 direction lines'], mcMat: ['Matriz: un diodo en cada punto', 'Matrix: one diode at each dot'], mcDirBus: ['DIR × 8', 'DIR × 8'],
  mcPull: ['R1–R3 · 47 kΩ a masa, una por columna', 'R1–R3 · 47 kΩ to ground, one per column'], mcLatch: ['retención', 'latch'], mcDrv: ['excitador', 'driver'], mcPtt: ['PTT del equipo', 'PTT from rig'],
  mcVB: ['+12 V solo en A + B', '+12 V in A + B only'], mcMode: ['S1 · modo', 'S1 · mode'], mcSum: ['R4–R11 · 100 kΩ × 8', 'R4–R11 · 100 kΩ × 8'], mcLed: ['LED «perillas distintas»', '"knobs differ" LED'],
  mcRef: ['Qty', 'Qty'], mcP1: ['D1–D16 · 1N4148', 'D1–D16 · 1N4148'], mcP1n: ['Unen las 8 líneas de dirección de los dos controladores', 'Join the 8 direction lines of both controllers'],
  mcP2: ['Diodos de la matriz · 1N4148', 'Matrix diodes · 1N4148'], mcP2n: ['Uno por cada punto de la matriz; salen de la tabla de relés para esta separación y este giro', 'One per matrix dot; they follow from the relay table for this spacing and rotation'],
  mcP3: ['R1–R3 · 47 kΩ', 'R1–R3 · 47 kΩ'], mcP3n: ['Llevan a cero las columnas sin diodo activo', 'Pull idle columns to zero'],
  mcP4: ['U1 · CD4042 (retención cuádruple)', 'U1 · CD4042 (quad latch)'], mcP4n: ['Congela K4, K5 y K6 mientras hay PTT, para no conmutar con RF', 'Freezes K4, K5 and K6 while PTT is active, so nothing switches under RF'],
  mcP5: ['U2 · ULN2003A', 'U2 · ULN2003A'], mcP5n: ['Maneja las bobinas; trae los diodos de protección', 'Drives the coils; includes the protection diodes'],
  mcP6: ['U3 · LM393 con R4–R14', 'U3 · LM393 with R4–R14'], mcP6n: ['Suma las 8 líneas (8 × 100 kΩ sobre 22 kΩ) y compara contra 100 kΩ / 33 kΩ: con una línea activa quedan unos 2,1 V, con dos unos 3,5 V, y el umbral es 2,9 V', 'Sums the 8 lines (8 × 100 kΩ over 22 kΩ) and compares against 100 kΩ / 33 kΩ: one active line gives about 2.1 V, two about 3.5 V, and the threshold is 2.9 V'],
  mcP7: ['S1 · llave de 1 polo y 3 posiciones', 'S1 · 1-pole 3-position switch'], mcP7n: ['Solo A (sin conexión), A + B, solo B', 'A only (no connection), A + B, B only'],
  mcP8: ['F1 · fusible 1 A, LED y R15 de 1 kΩ', 'F1 · 1 A fuse, LED and R15 1 kΩ'], mcP9: ['Diodos 1N4007 en K1, K2, K3A, K3B', '1N4007 diodes on K1, K2, K3A, K3B'], mcP9n: ['En antiparalelo con cada bobina', 'Across each coil'],
  mcN1: ['Las líneas de dirección salen del cable plano interno de cada controlador (señales S, SW, W, NW, N, NE, E, SE: la elegida tiene tensión, las otras no). Hay que agregarle a cada controlador un conector con esas 8 líneas y masa. Es la única modificación que piden.', 'The direction lines come from the internal ribbon of each controller (signals S, SW, W, NW, N, NE, E, SE: the selected one carries voltage, the others do not). Each controller needs an added connector with those 8 lines and ground. It is the only modification they require.'],
  mcN2: ['Si un controlador está apagado no aporta tensión y el otro alcanza para fijar el retardo. Si las dos perillas están en rumbos distintos hay dos líneas activas: el LED enciende y el retardo queda mal.', 'A switched-off controller contributes no voltage and the other one is enough to set the delay. If the two knobs are on different headings two lines are active: the LED lights and the delay is wrong.'],
  mcN3: ['La matriz cambia con la separación y el giro de los arrays: los puntos dibujados son los de este diseño. Para otra geometría hay que rearmarla.', 'The matrix changes with array spacing and rotation: the dots drawn are for this design. Another geometry needs it rewired.'],
  mcN4: ['La retención sigue a la matriz cuando no hay PTT y se congela al transmitir. La polaridad del PTT (activo a masa o a positivo) se elige con el pin de polaridad de U1. La llave de modo no tiene retención: no cambiarla transmitiendo.', 'The latch follows the matrix when PTT is idle and freezes on transmit. PTT polarity (active low or high) is chosen with the polarity pin of U1. The mode switch has no latch: do not move it while transmitting.'],
  mcN5: ['Circuito propuesto, sin armar ni probar. Antes de hacer una placa conviene montarlo en una plaqueta de pruebas con los relés reales.', 'Proposed circuit, not built or tested. Before making a board, breadboard it with the actual relays.'],
  nStag: ['Separación vertical entre radiales que se cruzan (m)', 'Vertical gap between crossing radials (m)'],
  nImb: ['Los elementos no dan la misma impedancia propia en NEC: R = {0} Ω. Los radiales de un elemento se están acoplando con los de sus vecinos donde se cruzan, las corrientes de radiales se desbalancean y aparece radiación hacia arriba. Aumentar la separación vertical entre radiales que se cruzan (50 cm o más), o cambiar su largo o cantidad, y volver a correr.', 'The elements do not show the same self impedance in NEC: R = {0} Ω. The radials of one element are coupling to their neighbours\' where they cross, radial currents become unbalanced and radiation goes upwards. Increase the vertical gap between crossing radials (50 cm or more), or change their length or count, and run again.'],
  patSolo: ['Modo «solo {0}»: se muestra un array solo, con toda la potencia. Para ver los dos enfasados, elegir A + B.', '"{0} only" mode: one array alone is shown, at full power. To see both phased, choose A + B.'],
  radTip: ['Altura del extremo de los radiales (m)', 'Radial tip height (m)'], radHeightF: ['Altura del punto de alimentación (m)', 'Feed-point height (m)'],
  dRadTip: ['Altura del extremo de los radiales', 'Radial tip height'], dSlope: ['Pendiente de los radiales', 'Radial slope'], dReach: ['Alcance horizontal de cada radial', 'Horizontal reach of each radial'],
  rTipH: ['Altura del extremo', 'Tip height'], rSlope: ['Pendiente', 'Slope'], slDown: ['{0} hacia abajo', '{0} downwards'], slUp: ['{0} hacia arriba', '{0} upwards'],
  rnSlope: ['Radiales con pendiente hacia abajo: suben la resistencia de base (en NEC, unos 6 Ω por cada 5°) casi sin perder ganancia. La pendiente se dibuja en la vista 3D y entra en el modelo NEC-2; correrlo para ver la resistencia propia que resulta.', 'Radials sloping down: they raise base resistance (in NEC, about 6 Ω per 5°) with almost no gain loss. The slope is drawn in the 3D view and enters the NEC-2 model; run it to see the resulting self resistance.'],
  rnSlopeUp: ['Radiales que suben desde el punto de alimentación: bajan algo la resistencia de base. Se modelan como un tramo recto entre las dos alturas.', 'Radials rising from the feed point: they lower base resistance somewhat. They are modelled as a straight run between the two heights.'],
  rnTipLow: ['Los extremos de los radiales quedan a {0}: tienen alta tensión de RF y están al alcance de personas y animales. Subirlos a 2,5 m o más, o cercar la zona.', 'The radial tips sit at {0}: they carry high RF voltage and are within reach of people and animals. Raise them to 2.5 m or more, or fence the area.'],
  hintTip: ['Vacío: radiales horizontales. Menor que la del punto de alimentación: pendiente hacia abajo.', 'Empty: level radials. Lower than the feed point: sloping down.'],
  mEl: ['0° del array a {0}° geográfico', 'array 0° at {0}° true'], nLab: ['N', 'N']
};
const LISTS = {
  pre: [
    ['Dimensiones del cuadro, altura teórica de los elementos y largo de los radiales. Son el punto de partida: elementos y radiales elevados se recortan a resonancia.', 'Square dimensions, theoretical element height and radial length. They are the starting point: elements and elevated radials are trimmed to resonance.'],
    ['Largo eléctrico de cada línea (90° o 270°, 180° y retardos) y su largo físico aproximado con el VF nominal.', 'Electrical length of every line (90° or 270°, 180° and delays) and its approximate physical length at nominal VF.'],
    ['Valores de L y C del híbrido o de la red L, tensiones, corrientes y potencia en la carga, para elegir componentes.', 'L and C values of the hybrid or the L network, voltages, currents and dump power, to choose components.'],
    ['Impedancias de excitación, corrientes esperadas, ganancia, frente/espalda y ancho de haz.', 'Drive impedances, expected currents, gain, front/back and beamwidth.'],
    ['En el sistema dual: separación, retardo para cada dirección y en qué bajada va la línea.', 'For the dual system: spacing, delay for each direction and which feeder takes the line.']
  ],
  field: [
    ['<b>Elementos.</b> Levantar los cuatro. Con los otros tres desconectados en la base, llevar cada uno a resonancia en f0 midiendo en su base. Los cuatro deben resonar en la misma frecuencia (±0,5 %) y mostrar una R parecida (±10 %).', '<b>Elements.</b> Raise all four. With the other three disconnected at the base, bring each one to resonance at f0, measuring at its base. All four should resonate at the same frequency (±0.5 %) and show similar R (±10 %).'],
    ['<b>Resistencia de base.</b> Con radiales elevados, llevar cada vertical a 50 Ω resistivos retocando la altura o la pendiente de sus radiales, siempre con los otros tres desconectados. Cargar el valor medido en «R medida» y recalcular.', '<b>Base resistance.</b> With elevated radials, bring each vertical to 50 Ω resistive by trimming the height or slope of its radials, always with the other three disconnected. Enter the measured value under "Measured R" and recalculate.'],
    ['<b>Radiales elevados.</b> Partir de radiales un 5 % más largos que el irradiante. Recortarlos de a pares hasta que el conjunto resuene en f0 y verificar con una pinza de RF que todos lleven corriente parecida.', '<b>Elevated radials.</b> Start with radials 5 % longer than the radiator. Trim them in pairs until the system resonates at f0 and check with an RF clamp that all carry similar current.'],
    ['<b>Líneas.</b> Cortarlas largas y recortar midiendo. Línea de λ/4 o 3λ/4: extremo lejano abierto, la entrada debe mostrar un cortocircuito (X = 0, R mínima) en f0. Línea de 180°: extremo lejano en corto, cortocircuito a la entrada en f0. Las cuatro líneas a los elementos deben quedar iguales dentro de 1°.', '<b>Lines.</b> Cut long and trim by measurement. λ/4 or 3λ/4 line: far end open, the input must show a short (X = 0, minimum R) at f0. 180° line: far end shorted, a short at the input at f0. The four element lines must match within 1°.'],
    ['<b>Híbrido en el banco.</b> Medir L de cada bobinado con el otro abierto y la capacidad entre bobinados. Con 50 Ω en las dos salidas y en la carga: −3 dB en cada salida, 90° entre ellas y potencia casi nula en el puerto de carga.', '<b>Hybrid on the bench.</b> Measure L of each winding with the other open, and the capacitance between windings. With 50 Ω on both outputs and the dump port: −3 dB at each output, 90° between them and almost no power at the dump port.'],
    ['<b>Red L (si se usa).</b> Partir de los valores calculados y retocar L serie y la rama en paralelo hasta leer igual tensión y 90° de atraso entre las uniones A y B. Después ajustar la adaptación a 50 Ω.', '<b>L network (if used).</b> Start from the computed values and trim series L and the shunt arm until junctions A and B show equal voltage and a 90° lag. Then adjust the 50 Ω match.'],
    ['<b>Sistema completo.</b> Medir la potencia en la carga en las cuatro direcciones a lo largo de la banda. El mínimo debe caer en f0 y ser parecido en las cuatro. La ROE de entrada no sirve como indicador. Como guía, 1/10 de la potencia en la carga equivale a ROE 2 en los elementos. Con un VNA de dos puertos se ve directo: generador en la entrada del híbrido, receptor en el puerto de carga, y se busca el mínimo de S21 (−20 dB es 1/100 de la potencia).', '<b>Whole system.</b> Measure dump power in all four directions across the band. The minimum should fall at f0 and be similar in all four. Input SWR is not a useful indicator. As a guide, 1/10 of the power in the dump load corresponds to SWR 2 at the elements. A two-port VNA shows it directly: generator on the hybrid input, receiver on the dump port, and look for the S21 minimum (−20 dB is 1/100 of the power).'],
    ['<b>Corrientes.</b> Con sondas de corriente idénticas en la base de cada elemento y un osciloscopio o VNA de dos canales, comparar amplitud y fase con la tabla de corrientes.', '<b>Currents.</b> With identical current probes at each element base and a two-channel scope or VNA, compare amplitude and phase against the current table.'],
    ['<b>Frente/espalda.</b> Verificar con una señal lejana y estable, conmutando las cuatro direcciones.', '<b>Front/back.</b> Check with a distant, steady signal while switching the four directions.'],
    ['<b>Sistema dual.</b> Ajustar cada 4 Square por separado con los elementos del otro abiertos. Cortar las líneas de retardo midiéndolas, verificar que las dos bajadas sean iguales y que la potencia se reparta por mitades. Comparar en el aire cada dirección contra un solo array.', '<b>Dual system.</b> Adjust each 4 Square on its own with the other one\'s elements open. Cut the delay lines by measurement, check that both feeders are equal and that power splits in halves. Compare each direction on the air against a single array.']
  ],
  model: [
    ['Verticales delgados de λ/4 en resonancia sobre suelo ideal. Impedancias mutuas por el método de la FEM inducida; la pérdida de tierra entra como resistencia en serie con cada elemento.', 'Thin resonant λ/4 verticals over ideal ground. Mutual impedances by the induced-EMF method; ground loss enters as a resistance in series with each element.'],
    ['El híbrido se resuelve como circuito completo (inductores acoplados, capacitores, líneas sin pérdidas y elementos acoplados) a la frecuencia de diseño.', 'The hybrid is solved as a full circuit (coupled inductors, capacitors, lossless lines and coupled elements) at the design frequency.'],
    ['La ganancia se da sobre un solo vertical con el mismo sistema de radiales y la misma potencia. En el sistema dual se suponen las mismas corrientes en cada array y se incluye el acoplamiento entre los ocho elementos en la ganancia.', 'Gain is given over one vertical with the same radial system and the same power. In the dual system each array is assumed to carry the same currents, and coupling between all eight elements is included in the gain.'],
    ['No se modelan: suelo real, objetos cercanos, pérdidas en coaxiales y componentes, ni el comportamiento fuera de f0. Para un diseño final conviene confirmar con NEC.', 'Not modelled: real ground, nearby objects, coax and component losses, or behaviour away from f0. Confirm a final design with NEC.'],
    ['Referencias: acoplador híbrido para 4 Square de Collins (W1FC), difundido por ON4UN; forzado de corriente y red L de Lewallen (W7EL); radiales elevados, cables colectores y 4 Square de 8 direcciones de Christman (K3LC), «A Four-Square with Eight Directions of Fire», NCJ, marzo/abril 2004; sistema 4SQ-8DIR de RemoteQTH (OK2ZAW) y notas de ajuste de DF6QV, de donde salen el criterio de 100 Ω por salida y el método de calibración del indicador de carga.', 'References: the 4 Square hybrid coupler by Collins (W1FC), popularised by ON4UN; current forcing and the L network by Lewallen (W7EL); elevated radials, bus wires and the 8-direction 4 Square by Christman (K3LC), \u201cA Four-Square with Eight Directions of Fire\u201d, NCJ, March/April 2004; the RemoteQTH 4SQ-8DIR system (OK2ZAW) and DF6QV\'s setup notes, source of the 100 Ω per output criterion and the dump indicator calibration method.']
  ]
};
const t = (k, ...a) => { let s = (S[k] || [k, k])[LANG === 'es' ? 0 : 1]; a.forEach((v, i) => { s = s.split('{' + i + '}').join(v); }); return s; };
const $ = id => document.getElementById(id);
const num = (x, d = 2) => Number.isFinite(x) ? x.toFixed(d) : '—';
const sgn = x => (x < 0 ? '−' : '') + Math.abs(x);
const deg = (x, d = 0) => (x < -0.5 * Math.pow(10, -d) ? '−' : '') + Math.abs(x).toFixed(d) + '°';
function fmtLen(m) {
  if (!Number.isFinite(m)) return '—';
  if (U === 'm') return m.toFixed(2) + ' m';
  if (U === 'cm') return Math.round(m * 100) + ' cm';
  const tin = m / 0.0254; let ft = Math.floor(tin / 12), inch = Math.round((tin - ft * 12) * 10) / 10;
  if (inch >= 12) { ft++; inch = 0; }
  return ft + '′ ' + inch.toFixed(1) + '″';
}
const fmtZ = z => num(z.re, 1) + (z.im < 0 ? ' − j' : ' + j') + num(Math.abs(z.im), 1);
const fmtLC = o => o.kind === 'L' ? num(o.val, 2) + ' µH' : (o.val >= 10000 ? num(o.val / 1000, 1) + ' nF' : num(o.val, 0) + ' pF');
const roleName = r => t(r === 'side' ? 'sideR' : r);
const radio = n => document.querySelector(`input[name="${n}"]:checked`).value;
const val = (id, def, lo, hi) => { let v = parseFloat($(id).value); if (!Number.isFinite(v)) v = def; return Math.min(hi, Math.max(lo, v)); };
const rows = (head, body) => `<thead><tr>${head.map(h => `<th${h[1] ? ' class="n"' : ''}>${h[0]}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map((c, i) => `<td${head[i] && head[i][1] ? ' class="n"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody>`;
const coaxLabel = c => (c.id === 'custom' ? t('custom').split(' (')[0] : c.name) + ` · ${c.z0} Ω · VF ${num(c.vf, 2)}`;

function readState() {
  return {
    mode: radio('mode'), fkHz: val('fkHz', 3550, 1000, 30000), power: val('power', 1500, 1, 50000),
    radType: radio('radType'), radCount: Math.round(val('radCount', 32, 2, 120)), radHeight: val('radHeight', 3, 0.3, 40),
    radLenFrac: val('radLenFrac', 0.25, 0.05, 0.5), radRatio: val('radRatio', 1.05, 0.9, 1.2), radTip: (v => Number.isFinite(v) && v > 0 ? Math.min(40, Math.max(0.2, v)) : 0)(parseFloat($('radTip').value)), rMeas: (v => Number.isFinite(v) && v > 0 ? Math.min(150, Math.max(5, v)) : 0)(parseFloat($('rMeas').value)), rlossAuto: $('rlossAuto').checked, rloss: val('rloss', 4, 0, 60),
    sideFrac: val('sideFrac', 0.25, 0.1, 0.4), kEl: val('kEl', 0.95, 0.85, 1), feed: radio('feed'), solo: SOLO, capN: val('capN', 3, 1, 12), capS: val('capS', 2, 1, 4), capF: val('capF', 1, 0, 11), dirs8: radio('dirs') === '8',
    coaxA: $('coaxA').value, coaxB: $('coaxB').value,
    customA: { z0: val('cAz', 75, 25, 125), vf: val('cAv', 0.8, 0.5, 0.95) }, customB: { z0: val('cBz', 50, 25, 125), vf: val('cBv', 0.66, 0.5, 0.95) },
    az1: val('az1', 45, 0, 360), dir: DIR, elev: val('elev', 20, 0, 80), dualD: val('dualD', 0.8, 0.3, 3), rot: +radio('rot'), baseAz: val('baseAz', 90, 0, 360), hybK: val('hybK', 0.99, 0.8, 0.999)
  };
}

/* ---------- SVG helpers ---------- */
const P2 = (x, y) => x.toFixed(1) + ',' + y.toFixed(1);
const halo = 'paint-order="stroke" stroke="var(--panel)" stroke-width="4" stroke-linejoin="round"';
function dimLine(p, q, off, label) {
  const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const a = [p[0] + nx * off, p[1] + ny * off], b = [q[0] + nx * off, q[1] + ny * off];
  const e = off >= 0 ? 5 : -5;
  let ang = Math.atan2(dy, dx) * 180 / Math.PI; if (ang > 90 || ang < -90) ang += 180;
  const tk = (c) => `<line x1="${c[0] - nx * 5 - dx / L * 3}" y1="${c[1] - ny * 5 - dy / L * 3}" x2="${c[0] + nx * 5 + dx / L * 3}" y2="${c[1] + ny * 5 + dy / L * 3}"/>`;
  return `<g stroke="var(--muted)" stroke-width="1" fill="none"><line x1="${p[0]}" y1="${p[1]}" x2="${a[0] + nx * e}" y2="${a[1] + ny * e}" stroke-dasharray="2 2"/><line x1="${q[0]}" y1="${q[1]}" x2="${b[0] + nx * e}" y2="${b[1] + ny * e}" stroke-dasharray="2 2"/><line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>${tk(a)}${tk(b)}</g>` +
    `<text transform="translate(${(a[0] + b[0]) / 2},${(a[1] + b[1]) / 2}) rotate(${ang})" dy="-5" text-anchor="middle" font-size="12" ${halo}>${label}</text>`;
}

/* ---------- geometry shared by plan and 3D ---------- */
function radialSet(d) {
  const all = d.arrays.flat(), out = [], n = Math.min(d.s.radCount, 72);
  d.arrays.forEach((arr, ai) => arr.forEach((p, k) => {
    const c = d.centers[ai], outAz = Math.atan2(p[0] - c[0], p[1] - c[1]) * 180 / Math.PI, segs = [];
    for (let i = 0; i < n; i++) {
      const u = uvec(outAz + 90 / n + i * 360 / n);
      let L = d.radProj;
      if (!d.elevated) all.forEach(q => {
        if (q === p) return;
        const nx = q[0] - p[0], ny = q[1] - p[1], un = u[0] * nx + u[1] * ny;
        if (un > 1e-9) L = Math.min(L, (nx * nx + ny * ny) / 2 / un);
      });
      segs.push([p, [p[0] + u[0] * L, p[1] + u[1] * L]]);
    }
    out.push(segs);
  }));
  return out;
}
function busSet(d) {
  if (d.elevated) return [];
  const out = [], h = d.r * Math.SQRT1_2, disc = d.radLen * d.radLen - h * h;
  if (disc <= 0) return out;
  const t1 = Math.max(0, h - Math.sqrt(disc)), t2 = h + Math.sqrt(disc);
  d.centers.forEach(c => [0, 1, 2, 3].forEach(k => { const u = uvec(d.az1 + 45 + 90 * k); out.push([[c[0] + u[0] * t1, c[1] + u[1] * t1], [c[0] + u[0] * t2, c[1] + u[1] * t2]]); }));
  return out;
}

/* ---------- plan view ---------- */
function renderPlan(d) {
  const pts = d.arrays.flat(), ext = d.radProj;
  let x0 = Math.min(...pts.map(p => p[0])) - ext, x1 = Math.max(...pts.map(p => p[0])) + ext, y0 = Math.min(...pts.map(p => p[1])) - ext, y1 = Math.max(...pts.map(p => p[1])) + ext;
  const pad = 58, W = 680, sc = (W - 2 * pad) / Math.max(x1 - x0, (y1 - y0) * 0.9), H = Math.round((y1 - y0) * sc + 2 * pad);
  const X = x => pad + (x - x0) * sc + ((W - 2 * pad) - (x1 - x0) * sc) / 2, Y = y => pad + (y1 - y) * sc, PT = p => [X(p[0]), Y(p[1])];
  let g = '';
  radialSet(d).forEach(segs => { g += `<path d="${segs.map(s => 'M' + P2(...PT(s[0])) + 'L' + P2(...PT(s[1]))).join('')}" stroke="var(--accent)" stroke-width="0.7" opacity="0.45" fill="none"/>`; });
  busSet(d).forEach(b => { g += `<line x1="${X(b[0][0])}" y1="${Y(b[0][1])}" x2="${X(b[1][0])}" y2="${Y(b[1][1])}" stroke="var(--ink)" stroke-width="1.3" stroke-dasharray="9 4"/>`; });
  d.arrays.forEach((arr, ai) => {
    const c = PT(d.centers[ai]);
    g += `<polygon points="${arr.map(p => P2(...PT(p))).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`;
    g += `<line x1="${X(arr[0][0])}" y1="${Y(arr[0][1])}" x2="${X(arr[2][0])}" y2="${Y(arr[2][1])}" stroke="var(--muted)" stroke-dasharray="3 3"/><line x1="${X(arr[1][0])}" y1="${Y(arr[1][1])}" x2="${X(arr[3][0])}" y2="${Y(arr[3][1])}" stroke="var(--muted)" stroke-dasharray="3 3"/>`;
    const bu = uvec(d.beamAz), L = d.r * sc, ux = bu[0] * L * (d.corner ? 1 : 0.72), uy = -bu[1] * L * (d.corner ? 1 : 0.72), ex = c[0] + ux * 0.72, ey = c[1] + uy * 0.72, nx = -uy / L, ny = ux / L;
    if (d.solo === 'both' || d.solo === 'AB'[ai]) g += `<line x1="${c[0]}" y1="${c[1]}" x2="${ex}" y2="${ey}" stroke="var(--hot)" stroke-width="3"/><polygon points="${P2(c[0] + ux * 0.86, c[1] + uy * 0.86)} ${P2(ex + nx * 7, ey + ny * 7)} ${P2(ex - nx * 7, ey - ny * 7)}" fill="var(--hot)"/>`;
    g += `<rect x="${c[0] - 5}" y="${c[1] - 5}" width="10" height="10" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.4"/>`;
    arr.forEach((p, k) => {
      const s = PT(p), o = [(s[0] - c[0]) / L, (s[1] - c[1]) / L], hot = d.role(k) === 'front';
      g += `<circle cx="${s[0]}" cy="${s[1]}" r="6.5" fill="${hot ? 'var(--hot)' : 'var(--accent)'}" stroke="var(--panel)" stroke-width="1.5"/>`;
      g += `<text x="${s[0] + o[0] * 20}" y="${s[1] + o[1] * 20 + 4}" text-anchor="middle" font-size="13" font-weight="500" ${halo}>${k + 1}</text>`;
      g += `<text x="${s[0] + o[0] * 40}" y="${s[1] + o[1] * 40 + 4}" text-anchor="middle" font-size="11" fill="var(--muted)" ${halo}>${deg(d.idealPh(k))}</text>`;
    });
    if (d.dual) g += `<text x="${c[0] + 12}" y="${c[1] - 10}" font-size="14" font-weight="500" ${halo}>${'AB'[ai]}</text>`;
  });
  const a0 = d.arrays[0], cen = PT(d.centers[0]);
  const outward = (p, q) => { const m = [(p[0] + q[0]) / 2 - cen[0], (p[1] + q[1]) / 2 - cen[1]], n = [-(q[1] - p[1]), q[0] - p[0]]; return (m[0] * n[0] + m[1] * n[1]) >= 0 ? 1 : -1; };
  const sA = PT(a0[2]), sB = PT(a0[3]);
  g += dimLine(sA, sB, 30 * outward(sA, sB), fmtLen(d.side));
  const rp = PT(a0[1]), ru = uvec(d.az1 + 90 + 90 / Math.min(d.s.radCount, 72)), re = PT([a0[1][0] + ru[0] * d.radProj, a0[1][1] + ru[1] * d.radProj]);
  if (d.elevated || !d.dual) g += dimLine(rp, re, 14, fmtLen(d.radLen));
  if (d.dual) { const c0 = PT(d.centers[0]), c1 = PT(d.centers[1]); g += `<line x1="${c0[0]}" y1="${c0[1]}" x2="${c1[0]}" y2="${c1[1]}" stroke="var(--ink)" stroke-dasharray="12 3 2 3"/>` + dimLine(c0, c1, -(d.r + d.radLen * 0.55) * sc * (d.s.rot ? 0.8 : 1), fmtLen(d.dualOut.D) + ' · ' + num(d.s.dualD, 2) + ' λ'); }
  g += `<g transform="translate(${W - 34},40)"><line x1="0" y1="16" x2="0" y2="-14" stroke="var(--ink)" stroke-width="1.6"/><polygon points="0,-22 -5,-10 5,-10" fill="var(--ink)"/><text x="0" y="30" text-anchor="middle" font-size="12">${t('nLab')}</text></g>`;
  g += `<text x="14" y="${H - 14}" font-size="12" fill="var(--hot)" ${halo}>→ ${relAz(d, d.beamAz)}° (${geoTxt(d.beamAz)})</text>`;
  $('plan').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('hPlan')}">${g}</svg>`;
  const fx = Math.max(...pts.map(p => p[0])) - Math.min(...pts.map(p => p[0])) + 2 * d.radProj, fy = Math.max(...pts.map(p => p[1])) - Math.min(...pts.map(p => p[1])) + 2 * d.radProj;
  const body = [[t('dSide'), fmtLen(d.side), num(d.s.sideFrac, 3) + ' λ'], [t('dDiag'), fmtLen(d.diag), num(d.diag / d.lam, 3) + ' λ'], [t('dCtr'), fmtLen(d.r), num(d.r / d.lam, 3) + ' λ'],
    [t('dHel'), fmtLen(d.hEl), num(d.hEl / d.lam, 3) + ' λ'], [t('dRad'), fmtLen(d.radLen), num(d.radLen / d.lam, 3) + ' λ']];
  if (d.elevated) { body.push([t('dRadH'), fmtLen(d.radH), num(d.radH / d.lam, 3) + ' λ']); if (Math.abs(d.radDz) > 0.01) body.push([t('dRadTip'), fmtLen(d.radTip), num(d.radTip / d.lam, 3) + ' λ'], [t('dSlope'), deg(d.radSlope, 1), ''], [t('dReach'), fmtLen(d.radProj), num(d.radProj / d.lam, 3) + ' λ']); body.push([t('dTip'), fmtLen(d.radH + d.hEl), '']); }
  if (d.dual) body.push([t('dSep'), fmtLen(d.dualOut.D), num(d.s.dualD, 2) + ' λ']);
  body.push([t('dFoot'), fmtLen(fx) + ' × ' + fmtLen(fy), '']);
  $('dimTable').innerHTML = rows([[t('rItem')], [t('cVal'), 1], ['λ', 1]], body);
  $('planNote').innerHTML = `<p class="note">${d.corner ? t('planNote', d.grpA[1] + 1, d.grpA[0] + 1, relAz(d, d.beamAz)) : t('planNoteS', d.grpB.map(k => k + 1).join(' + '), d.grpA.map(k => k + 1).join(' + '), relAz(d, d.beamAz))}</p>` + (d.elevated ? `<p class="note warn" style="margin-top:8px">${t('elevCross')}</p>` : (busSet(d).length ? `<p class="note" style="margin-top:8px">${t('busNote')}</p>` : ''));
  $('plan').parentElement.classList.toggle('wide', d.dual);
  const dirHtml = d.dirList.slice().sort((a, b) => relAz(d, d.az1 + 45 * a) - relAz(d, d.az1 + 45 * b)).map(k => `<button type="button" class="btn${k === d.dir ? ' on' : ''}" data-dir="${k}" title="${geoTxt(d.az1 + 45 * k)}">${relAz(d, d.az1 + 45 * k)}°</button>`).join('');
  const modeHtml = [['both', 'A + B'], ['A', t('mA')], ['B', t('mB')]].map(m => `<button type="button" class="btn mode${d.solo === m[0] ? ' on' : ''}" data-solo="${m[0]}">${m[1]}</button>`).join('');
  document.querySelectorAll('.dirBtns').forEach(e => { e.innerHTML = (d.dual && !e.classList.contains('noMode') ? modeHtml + '<span class="vsep"></span>' : '') + dirHtml; });
  document.querySelectorAll('.modeBtns').forEach(e => { e.innerHTML = modeHtml; });
}

/* ---------- 3D view ---------- */
let last = null;
function render3d(d) {
  const cv = $('c3d'), dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 600, h = cv.clientHeight || 420;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const g = cv.getContext('2d'), css = getComputedStyle(document.documentElement), col = n => css.getPropertyValue(n).trim() || '#888';
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
  const pts = d.arrays.flat(), ext = Math.max(...pts.map(p => Math.hypot(p[0], p[1]))) + d.radProj, top = d.radH + d.hEl;
  const cy = Math.cos(cam.yaw * Math.PI / 180), sy = Math.sin(cam.yaw * Math.PI / 180), cp = Math.cos(cam.pitch * Math.PI / 180), sp = Math.sin(cam.pitch * Math.PI / 180);
  const sc = cam.zoom * Math.min((w - 40) / (2 * ext), (h - 50) / (2 * ext * sp + top * cp + 1e-6));
  const oy = h / 2 + (top * cp * sc) / 2;
  const pr = (x, y, z) => { const x1 = x * cy - y * sy, y1 = x * sy + y * cy; return [w / 2 + x1 * sc, oy - (z * cp + y1 * sp) * sc]; };
  const seg = (a, b, c, lw, dash, al) => { g.beginPath(); g.setLineDash(dash || []); g.globalAlpha = al || 1; g.strokeStyle = c; g.lineWidth = lw; const p = pr(...a), q = pr(...b); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); g.globalAlpha = 1; g.setLineDash([]); };
  const ring = (R, c, al, fill) => { g.beginPath(); for (let a = 0; a <= 360; a += 6) { const p = pr(R * Math.sin(a * Math.PI / 180), R * Math.cos(a * Math.PI / 180), 0); a ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.globalAlpha = al; if (fill) { g.fillStyle = c; g.fill(); } else { g.strokeStyle = c; g.lineWidth = 1; g.stroke(); } g.globalAlpha = 1; };
  const ink = col('--ink'), acc = col('--accent'), hot = col('--hot'), mut = col('--muted');
  ring(ext * 1.05, acc, 0.07, true); ring(ext * 1.05, mut, 0.6, false); ring(ext * 0.5, mut, 0.25, false);
  seg([0, ext * 0.8, 0], [0, ext * 1.05, 0], ink, 2);
  g.fillStyle = ink; g.font = '500 12px "IBM Plex Mono", monospace'; g.textAlign = 'center';
  const np = pr(0, ext * 1.14, 0); g.fillText(t('nLab'), np[0], np[1] + 4);
  const z = d.radH;
  busSet(d).forEach(b => seg([b[0][0], b[0][1], 0], [b[1][0], b[1][1], 0], ink, 1.2, [7, 4], 0.8));
  radialSet(d).forEach(segs => segs.forEach(s => seg([s[0][0], s[0][1], z], [s[1][0], s[1][1], z - d.radDz], acc, 0.8, null, 0.5)));
  d.arrays.forEach((arr, ai) => {
    const c = d.centers[ai];
    if (d.dual) seg([c[0], c[1], 0], [0, 0, 0], mut, 1.2, [5, 4]);
    arr.forEach((p, k) => {
      seg([p[0], p[1], 0], [c[0], c[1], 0], mut, 1.2, [3, 3]);
      if (z > 0) seg([p[0], p[1], 0], [p[0], p[1], z], mut, 1.4, [2, 3]);
      seg([p[0], p[1], z], [p[0], p[1], z + d.hEl], d.role(k) === 'front' ? hot : ink, 3.2);
      const b = pr(p[0], p[1], z), tp = pr(p[0], p[1], z + d.hEl);
      g.fillStyle = d.role(k) === 'front' ? hot : acc; g.beginPath(); g.arc(b[0], b[1], 4, 0, 7); g.fill();
      g.fillStyle = ink; g.fillText((d.dual ? 'AB'[ai] : '') + (k + 1), tp[0], tp[1] - 8);
    });
    const u = uvec(d.beamAz), a = [c[0], c[1], 0], e = [c[0] + u[0] * d.r * 0.8, c[1] + u[1] * d.r * 0.8, 0];
    seg(a, e, hot, 3);
    const q = pr(...a); g.fillStyle = col('--panel'); g.strokeStyle = ink; g.lineWidth = 1.4; g.fillRect(q[0] - 5, q[1] - 5, 10, 10); g.strokeRect(q[0] - 5, q[1] - 5, 10, 10);
  });
  const p0 = d.arrays[0][0], tp = pr(p0[0], p0[1], z + d.hEl / 2);
  g.textAlign = 'left'; g.fillStyle = mut; g.fillText(fmtLen(d.hEl), tp[0] + 8, tp[1]);
  if (z > 0) { const rp = pr(p0[0], p0[1], z / 2); g.fillText(fmtLen(z), rp[0] + 8, rp[1] + 4); }
}

/* ---------- rotatable compass wheel ---------- */
/* Array degrees: 0° is the array's own reference (single: the diagonal through element 1; dual: square to the axis
   between arrays, the highest-gain direction). Direction labels use array degrees; true bearings live on the wheel. */
const refAz = d => d.s.mode === 'dual' ? norm360(d.s.baseAz - 90) : d.az1;
const relAz = (d, az) => Math.round(norm360(az - refAz(d))) % 360;
const geoTxt = az => `${num(norm360(az), 0)}° ${LANG === 'es' ? 'geográfico' : 'true'}`;
const WH = { C: 220, R: 150 };
function wheel(rot, fixedHtml, turnHtml, label, dd) {
  const { C, R } = WH, Ro = R + 28; let fix = `<circle cx="${C}" cy="${C}" r="${Ro}" fill="none" stroke="var(--line)"/>`, inn = '';
  for (let a = 0; a < 360; a += 10) { const s = Math.sin(a * Math.PI / 180), c = Math.cos(a * Math.PI / 180), l = a % 90 ? (a % 30 ? 3 : 5) : 8; fix += `<line x1="${C + Ro * s}" y1="${C - Ro * c}" x2="${C + (Ro + l) * s}" y2="${C - (Ro + l) * c}" stroke="var(--muted)" stroke-width="${a % 90 ? 0.7 : 1.4}"/>`; }
  ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'].forEach((n, i) => { const a = i * 45 * Math.PI / 180, big = i % 2 === 0, r = Ro + (big ? 22 : 17); fix += `<text x="${C + r * Math.sin(a)}" y="${C - r * Math.cos(a) + (big ? 5 : 3.5)}" text-anchor="middle" font-size="${big ? 14 : 9}" font-weight="${big ? 600 : 400}" style="fill:var(--${big ? 'ink' : 'muted'})">${LANG === 'es' ? n.replace('W', 'O') : n}</text>`; });
  for (let a = 0; a < 360; a += 30) { const s = Math.sin(a * Math.PI / 180), c = Math.cos(a * Math.PI / 180), x = C + (R + 14) * s, y = C - (R + 14) * c;
    inn += `<line x1="${C}" y1="${C}" x2="${C + R * s}" y2="${C - R * c}" stroke="var(--line)" stroke-width="${a % 90 ? 0.6 : 1}"/><text class="wl" data-x="${x}" data-y="${y}" x="${x}" y="${y + 4}" transform="rotate(${-rot} ${x} ${y})" text-anchor="middle" font-size="${a ? 10.5 : 12}" font-weight="${a ? 400 : 600}" style="fill:var(--${a ? 'muted' : 'hot'})">${a}°</text>`; }
  inn += `<path d="M${C - 5},${C - Ro + 1} L${C + 5},${C - Ro + 1} L${C},${C - Ro - 7} Z" fill="var(--hot)"/><circle cx="${C}" cy="${C}" r="${R}" fill="transparent" stroke="var(--line)"/>`;
  return `<svg viewBox="0 0 440 440" class="wheel" role="img" aria-label="${label || ''}" data-rot="${rot}"><title>${t(dd && dd.s.mode === 'dual' ? 'wheelHintD' : 'wheelHint')}</title><g>${fix}</g><g class="wrot" transform="rotate(${rot} ${C} ${C})">${inn}<g transform="rotate(${-rot} ${C} ${C})">${turnHtml}</g></g>${fixedHtml}<text class="wread" x="6" y="14" font-size="10.5" style="fill:var(--muted)">${t('wheelRead', num(rot, 0))}</text></svg>`;
}
function wheelSet(svg, rot) {
  const { C } = WH; svg.querySelector('.wrot').setAttribute('transform', `rotate(${rot} ${C} ${C})`);
  svg.querySelectorAll('.wl').forEach(e => e.setAttribute('transform', `rotate(${-rot} ${e.dataset.x} ${e.dataset.y})`));
  svg.querySelector('.wread').textContent = t('wheelRead', num(rot, 0));
}

/* ---------- polar pattern ---------- */
function renderPattern(d0) {
  const d = Object.create(d0); d.dual = d0.dual && d0.solo === 'both';
  const main = d.dual ? d.dualOut.pat : d.patSingle, ref = d.dual ? d.patSingle : d.patIdeal, st = d.dual ? d.dualOut.st : d.stSingle;
  const showRef = d.dual || d.useHyb;
  const top = Math.ceil(Math.max(...main, ...(showRef ? ref : [-99])) + 0.01), { R, C } = WH, span = 30;
  const rad = v => R * Math.max(0, (v - (top - span)) / span);
  const path = p => p.map((v, i) => { const a = i * 360 / p.length * Math.PI / 180, r = rad(v); return (i ? 'L' : 'M') + P2(C + r * Math.sin(a), C - r * Math.cos(a)); }).join('') + 'Z';
  let g = '', fx = '';
  [0, 10, 20].forEach(x => { g += `<circle cx="${C}" cy="${C}" r="${rad(top - x)}" fill="none" stroke="var(--line)"/>`; fx += `<text x="${C + 3}" y="${C - rad(top - x) + 12}" font-size="10" fill="var(--muted)" pointer-events="none" ${halo}>${top - x} dB</text>`; });
  if (showRef) g += `<path d="${path(ref)}" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  g += `<path d="${path(main)}" fill="var(--hot)" fill-opacity="0.13" stroke="var(--hot)" stroke-width="2.4" stroke-linejoin="round"/>`;
  const b = d.beamAz * Math.PI / 180, rb = rad(st.fwd);
  g += `<circle cx="${C + rb * Math.sin(b)}" cy="${C - rb * Math.cos(b)}" r="4.5" fill="var(--hot)" stroke="var(--panel)" stroke-width="1.5"/>`;
  $('polar').innerHTML = wheel(refAz(d0), fx, g, t('hPat'), d0);
  $('patSub').innerHTML = t('patSub', num(d.s.elev, 0)) + (d0.dual && d0.solo !== 'both' ? ` · <span class="pill warn">${t('patSolo', d0.solo)}</span>` : '');
  $('patLegend').innerHTML = `<span><i></i>${t(d.dual ? 'lgDual' : 'lgReal')}</span>` + (showRef ? `<span><i class="dash"></i>${t(d.dual ? 'lgOne' : 'lgIdeal')}</span>` : '') + `<span class="muted noprint">${t(d0.s.mode === 'dual' ? 'wheelHintD' : 'wheelHint')}</span>`;
  const o = d.dual ? d.stSingle : d.stIdeal, head = [[t('pQty')], [t(d.dual ? 'lgDual' : 'lgReal'), 1]];
  if (showRef) head.push([t(d.dual ? 'lgOne' : 'lgIdeal'), 1]);
  const r4 = (lab, f) => [lab, f(st)].concat(showRef ? [f(o)] : []);
  $('patTable').innerHTML = rows(head, [r4(t('pGain'), s => num(s.fwd, 1) + ' dB'), r4(t('pFB'), s => num(s.fb, 1) + ' dB'), r4(t('pBW'), s => num(s.bw, 0) + '°'), r4(t('pSide'), s => num(s.side, 1) + ' dB')]);
  if (!d.dual) { $('scanBox').innerHTML = ''; return; }
  const sc = d.dualOut.scan, gmin = Math.floor(Math.min(...sc.map(x => x.gain)) * 2) / 2, gmax = Math.ceil(Math.max(...sc.map(x => x.gmax)) * 2) / 2 + 0.001;
  const W = 400, H = 190, l = 40, r = 22, tp = 14, bt = 28, X = D => l + (D - 0.3) / 1.7 * (W - l - r), Y = v => tp + (gmax - v) / (gmax - gmin) * (H - tp - bt);
  let s = '';
  for (let v = gmin; v <= gmax; v += (gmax - gmin > 4 ? 1 : 0.5)) s += `<line x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-width="0.6"/><text x="${l - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="10" fill="var(--muted)">${v.toFixed(1)}</text>`;
  [0.5, 1, 1.5, 2].forEach(D => { s += `<text x="${X(D)}" y="${H - 10}" text-anchor="middle" font-size="10" fill="var(--muted)">${D.toFixed(1)} λ</text>`; });
  s += `<polygon points="${sc.map(x => P2(X(x.D), Y(x.gmax))).concat(sc.slice().reverse().map(x => P2(X(x.D), Y(x.gain)))).join(' ')}" fill="var(--accent)" fill-opacity="0.22" stroke="var(--accent)" stroke-width="0.8"/>`;
  s += `<line x1="${X(d.dualOut.best.D)}" x2="${X(d.dualOut.best.D)}" y1="${tp}" y2="${H - bt}" stroke="var(--ink)" stroke-dasharray="4 3"/>`;
  s += `<polyline points="${sc.map(x => P2(X(x.D), Y(x.sel))).join(' ')}" fill="none" stroke="var(--hot)" stroke-width="2.2"/>`;
  if (d.s.dualD >= 0.3 && d.s.dualD <= 2) { const x = X(d.s.dualD), y = Y(st.fwd), right = x < W - 90;
    s += `<line x1="${x}" x2="${x}" y1="${tp}" y2="${H - bt}" stroke="var(--hot)" stroke-width="1"/><circle cx="${x}" cy="${y}" r="5" fill="var(--hot)" stroke="var(--panel)" stroke-width="1.5"/><text x="${x + (right ? 9 : -9)}" y="${y - 8}" text-anchor="${right ? 'start' : 'end'}" font-size="11" font-weight="500" ${halo}>${num(st.fwd, 1)} dB</text>`; }
  $('scanBox').innerHTML = `<h3>${t('scanT')} (dB)</h3><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('scanT')}">${s}</svg><p class="small muted">${t('scanL', relAz(d0, d0.beamAz))}</p>`;
}

/* ---------- schematics ---------- */
const sk = {
  w: (pts, st = 'var(--ink)') => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${st}" stroke-width="1.6"/>`,
  dot: (x, y) => `<circle cx="${x}" cy="${y}" r="3.4" fill="var(--ink)"/>`,
  coil: (x1, x2, y, up) => { const n = 5, w = (x2 - x1) / n; let p = `M${x1},${y}`; for (let i = 0; i < n; i++) p += ` a${w / 2},${w / 2} 0 0 ${up ? 1 : 0} ${w},0`; return `<path d="${p}" fill="none" stroke="var(--accent)" stroke-width="2.2"/>`; },
  cap: (x, y1, y2) => { const m = (y1 + y2) / 2; return sk.w([[x, y1], [x, m - 4]]) + sk.w([[x, m + 4], [x, y2]]) + `<line x1="${x - 11}" x2="${x + 11}" y1="${m - 4}" y2="${m - 4}" stroke="var(--accent)" stroke-width="2.6"/><line x1="${x - 11}" x2="${x + 11}" y1="${m + 4}" y2="${m + 4}" stroke="var(--accent)" stroke-width="2.6"/>`; },
  res: (x, y1, y2) => { const a = y1 + 8, n = 6, st = (y2 - 8 - a) / n; let pts = [[x, y1], [x, a]]; for (let i = 0; i < n; i++) pts.push([x + (i % 2 ? -7 : 7), a + st * (i + 0.5)]); pts.push([x, y2 - 8], [x, y2]); return sk.w(pts, 'var(--accent)'); },
  gnd: (x, y) => `<g stroke="var(--ink)" stroke-width="1.6"><line x1="${x - 11}" x2="${x + 11}" y1="${y}" y2="${y}"/><line x1="${x - 7}" x2="${x + 7}" y1="${y + 5}" y2="${y + 5}"/><line x1="${x - 3}" x2="${x + 3}" y1="${y + 10}" y2="${y + 10}"/></g>`,
  coax: (x1, x2, y, a, b) => `<rect x="${x1}" y="${y - 9}" width="${x2 - x1}" height="18" rx="9" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.6"/><line x1="${x1 + 9}" x2="${x2 - 9}" y1="${y}" y2="${y}" stroke="var(--accent)" stroke-width="1.4"/><text x="${(x1 + x2) / 2}" y="${y - 14}" text-anchor="middle" font-size="11">${a}</text>` + (b ? `<text x="${(x1 + x2) / 2}" y="${y + 23}" text-anchor="middle" font-size="10" fill="var(--muted)">${b}</text>` : ''),
  ant: (x, y, lab, sub, hot) => sk.w([[x - 30, y], [x, y], [x, y - 20]], 'var(--ink)') + `<path d="M${x - 8},${y - 30} L${x},${y - 20} L${x + 8},${y - 30} M${x},${y - 20} V${y - 32}" fill="none" stroke="${hot ? 'var(--hot)' : 'var(--ink)'}" stroke-width="2"/><text x="${x + 14}" y="${y - 12}" font-size="12" font-weight="500" fill="${hot ? 'var(--hot)' : 'var(--ink)'}">${lab}</text><text x="${x + 14}" y="${y + 3}" font-size="10" fill="var(--muted)">${sub}</text>`,
  t: (x, y, s, o = '') => `<text x="${x}" y="${y}" font-size="11" ${o}>${s}</text>`,
  box: (x, y, w, h, a, b) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.6"/><text x="${x + w / 2}" y="${y + h / 2 - (b ? 3 : -4)}" text-anchor="middle" font-size="12" font-weight="500">${a}</text>` + (b ? `<text x="${x + w / 2}" y="${y + h / 2 + 13}" text-anchor="middle" font-size="10" fill="var(--muted)">${b}</text>` : '')
};
function elLab(d, k) { const e = d.elements[k]; return [`${t('hEl')} ${k + 1}`, `${roleName(e.role)} · ${deg(e.idealPh)}`, e.role === 'front']; }
function renderSchem(d) {
  const qLab = (d.nQ === 1 ? 'λ/4' : '3λ/4') + ' · ' + d.cA.z0 + ' Ω', qSub = fmtLen(d.lineLen), hLab = 'λ/2 · 180°', hSub = fmtLen(d.halfLen);
  let g = '';
  const R = elLab(d, d.grpA[0]), F = elLab(d, d.grpA[1]), S1 = elLab(d, d.grpB[0]), S2 = elLab(d, d.grpB[1]);
  if (d.useHyb) {
    const h = d.hyb;
    g += sk.box(18, 70, 56, 40, t('bTx'), '50 Ω') + sk.w([[74, 90], [170, 90]]) + sk.dot(120, 90) + sk.t(104, 78, 'IN');
    g += sk.coil(170, 290, 90, true) + sk.w([[290, 90], [420, 90]]) + sk.dot(350, 90) + sk.t(356, 78, '−90°', 'font-weight="500"');
    g += sk.w([[120, 210], [170, 210]]) + sk.coil(170, 290, 210, false) + sk.w([[290, 210], [350, 210]]) + sk.dot(120, 210) + sk.dot(350, 210) + sk.t(84, 214, '0°', 'font-weight="500"');
    g += `<line x1="176" x2="284" y1="146" y2="146" stroke="var(--muted)" stroke-width="1.4"/><line x1="176" x2="284" y1="154" y2="154" stroke="var(--muted)" stroke-width="1.4"/><circle cx="164" cy="80" r="2.6" fill="var(--accent)"/><circle cx="164" cy="220" r="2.6" fill="var(--accent)"/>`;
    g += sk.t(230, 60, `L1 ${num(h.L, 2)} µH`, 'text-anchor="middle"') + sk.t(230, 246, `L2 ${num(h.L, 2)} µH`, 'text-anchor="middle"') + sk.t(230, 134, 'k ≈ 1', 'text-anchor="middle" fill="var(--muted)"');
    g += sk.cap(120, 90, 210) + sk.t(136, 146, 'C1') + sk.t(136, 160, num(h.C, 0) + ' pF');
    g += sk.cap(350, 90, 210) + sk.t(366, 146, 'C2') + sk.t(366, 160, num(h.C, 0) + ' pF');
    g += sk.w([[350, 210], [350, 222]]) + sk.res(350, 222, 276) + sk.gnd(350, 276) + sk.t(366, 244, t('bDump').replace('50 Ω', '').trim() || 'DUMP') + sk.t(366, 258, '50 Ω · ' + num(h.sol.Pdump, 0) + ' W', 'fill="var(--muted)"');
    g += sk.w([[420, 60], [420, 120]]) + sk.w([[420, 60], [470, 60]]) + sk.w([[420, 120], [470, 120]]) + sk.dot(420, 90);
    g += sk.coax(470, 600, 60, qLab, '') + sk.coax(470, 600, 120, qLab, qSub) + sk.w([[600, 60], [640, 60]]) + sk.w([[600, 120], [640, 120]]) + sk.ant(670, 60, ...S1) + sk.ant(670, 120, ...S2);
    g += sk.w([[120, 210], [120, 320], [420, 320], [420, 350]]) + sk.w([[420, 320], [420, 300], [470, 300]]) + sk.dot(420, 320);
    g += sk.coax(470, 600, 300, qLab, '') + sk.w([[600, 300], [640, 300]]) + sk.ant(670, 300, ...R);
    g += d.corner ? sk.w([[420, 350], [420, 366], [432, 366]]) + sk.coax(432, 522, 366, hLab, hSub) + sk.w([[522, 366], [536, 366]]) + sk.coax(536, 626, 366, qLab, '') + sk.w([[626, 366], [640, 366]]) + sk.ant(670, 366, ...F)
      : sk.w([[420, 350], [420, 366], [470, 366]]) + sk.coax(470, 600, 366, qLab, '') + sk.w([[600, 366], [640, 366]]) + sk.ant(670, 366, ...F);
  } else {
    const n = d.lnet, m = n.match;
    g += sk.box(18, 70, 56, 40, t('bTx'), '50 Ω') + sk.w([[74, 90], [104, 90]]);
    g += sk.box(104, 62, 132, 56, m ? (LANG === 'es' ? 'Adaptación L' : 'L match') : (LANG === 'es' ? 'Directo' : 'Direct'), m ? `${fmtLC(m.ser)} / ${fmtLC(m.sh)}` : '');
    g += sk.w([[236, 90], [420, 90]]) + sk.dot(300, 90) + sk.t(292, 78, 'A', 'font-weight="500"') + sk.t(312, 78, num(n.vJ, 0) + ' V ∠0°', 'fill="var(--muted)"');
    g += sk.w([[420, 60], [420, 136], [432, 136]]) + sk.w([[420, 60], [470, 60]]) + sk.dot(420, 90);
    g += sk.coax(470, 600, 60, qLab, qSub) + sk.w([[600, 60], [640, 60]]) + sk.ant(670, 60, ...R);
    g += d.corner ? sk.coax(432, 522, 136, hLab, hSub) + sk.w([[522, 136], [536, 136]]) + sk.coax(536, 626, 136, qLab, '') + sk.w([[626, 136], [640, 136]]) + sk.ant(670, 136, ...F)
      : sk.w([[432, 136], [470, 136]]) + sk.coax(470, 600, 136, qLab, '') + sk.w([[600, 136], [640, 136]]) + sk.ant(670, 136, ...F);
    g += sk.w([[300, 90], [300, 270], [320, 270]]) + sk.coil(320, 400, 270, true) + sk.w([[400, 270], [470, 270]]) + sk.dot(430, 270);
    g += sk.t(360, 246, `Ls ${fmtLC(n.ser)}`, 'text-anchor="middle"') + sk.t(424, 258, 'B', 'font-weight="500"') + sk.t(300, 300, num(n.vJ, 0) + ' V ∠−90°', 'fill="var(--muted)" text-anchor="middle"');
    g += (n.sh.kind === 'C' ? sk.cap(430, 270, 340) : sk.w([[430, 270], [430, 282]]) + sk.res(430, 282, 340)) + sk.gnd(430, 340) + sk.t(446, 318, (n.sh.kind === 'C' ? 'Cp ' : 'Lp ') + fmtLC(n.sh));
    g += sk.w([[470, 240], [470, 310]]) + sk.coax(490, 600, 240, qLab, '') + sk.coax(490, 600, 310, qLab, '') + sk.w([[470, 240], [490, 240]]) + sk.w([[470, 310], [490, 310]]) + sk.w([[600, 240], [640, 240]]) + sk.w([[600, 310], [640, 310]]) + sk.ant(670, 240, ...S1) + sk.ant(670, 310, ...S2);
  }
  $('schem').innerHTML = `<svg viewBox="0 0 780 400" role="img" aria-label="${t(d.useHyb ? 'feedH' : 'feedL')}">${g}</svg>`;
  $('hFeedT').textContent = t(d.useHyb ? 'feedH' : 'feedL');
  $('feedDir').textContent = t(d.corner ? 'fdC' : 'fdS', relAz(d, d.beamAz));
}
function warn50(d) {
  if (!d.useHyb || d.cA.z0 >= 65) return '';
  const a = computeDesign({ ...d.s, mode: 'single', coaxA: 'custom', customA: { z0: 75, vf: d.cA.vf } });
  return t('n50', d.cA.z0, num(d.hyb.sol.dumpFrac * 100, 1), num(d.stSingle.fb, 1), num(a.hyb.sol.dumpFrac * 100, 1), num(a.stSingle.fb, 1));
}
function renderFeed(d) {
  renderSchem(d);
  let comp, notes = [];
  if (d.useHyb) {
    const h = d.hyb, pct = h.sol.dumpFrac * 100;
    $('feedBadge').innerHTML = `<span class="pill ${pct < 3 ? 'ok' : pct < 8 ? 'warn' : 'bad'}">${t('tDump')}: ${num(pct, 1)} %</span> <span class="small muted">${t('swrEq', num(h.sol ? d.hyb.swrEq : 1, 2))}</span>`;
    comp = [[t('cL'), num(h.L, 2) + ' µH', t('cLn', num(h.turns, 1), h.core.name)], [t('cC'), num(h.C, 0) + ' pF', t('cCn')],
      [t('cEach'), num(h.bank.each, 0) + ' pF', t('cEachN', h.bank.n, 2 * h.bank.n * h.bank.s, num(h.bank.iEach, 2), num(h.bank.iDesign, 1), h.bank.f, h.bank.s)],
      [t('cVolt'), h.bank.vRec + ' V', t('cVoltN', h.bank.vMin)],
      [t('cVin'), num(h.vin, 0) + ' V', t('rms')], [t('cVcap'), num(h.capV, 0) + ' V', t('rms')],
      [t('cDump'), num(h.sol.Pdump, 0) + ' W', t('cDumpN', Math.ceil(h.dumpRating / 50) * 50)], [t('cSwr'), num(h.sol.swr, 2) + ' : 1', t('cSwrN')]];
    comp.splice(1, 0, [t('cCore'), h.core.name + (h.core.alt ? ' / ' + h.core.alt : ''), t('cCoreN', num(d.Prate, 0), h.core.wire, h.cores.map(c => c.pmax < 1e8 ? t('upTo', c.pmax, c.name) : t('above', c.name)).join('; '))]);
    if (h.bank.deg) comp.splice(6, 0, [t('cDeg', h.bank.f, h.bank.n), num(h.bank.deg.C, 0) + ' pF', t('cDegN', num(h.bank.deg.C, 0), num(h.bank.deg.dump * 100, 1), num(h.bank.deg.fb, 1), num(pct, 1), num(d.stSingle.fb, 1), num(h.bank.deg.swr, 2))]);
    notes.push(['warn', t('nShort')]);
    if (d.s.feed === 'lnet') notes.push(['bad', t('nLbad')]);
    if (!d.corner) notes.push(['warn', t('nSideH')]);
    const w = warn50(d); if (w) notes.unshift(['bad', w]);
    notes.push(['', t('nHyb')], ['', t('nSwitch')]);
  } else {
    const n = d.lnet, m = n.match;
    $('feedBadge').innerHTML = `<span class="pill ok">${t('lgIdeal')}</span>`;
    comp = [[t('lSer'), fmtLC(n.ser), t('lSerN', num(n.xSer, 1), num(n.iSer, 1))], [t('lSh'), fmtLC(n.sh), t('lShN', n.capRating)],
      [t('lVj'), num(n.vJ, 0) + ' V', t('rms')], [t('lZin'), fmtZ(n.zin) + ' Ω', t('tSwr') + ' ' + num(n.swr, 2) + ' : 1']];
    if (m) comp.push([t('lM1'), fmtLC(m.ser), ''], [t('lM2'), fmtLC(m.sh), t(m.topo === 'shuntSource' ? 'lMs' : 'lMl')]); else comp.push([t('lM1'), '—', t('lMnone')]);
    notes.push(['', t('nLnet')], ['', t('nSwitch')]);
    if (d.s.dirs8) notes.push(['warn', t('nSideL')]);
  }
  comp.push([t('cRelay'), t('rl_' + d.relay.cls), t('cRelayN', d.relay.ex, num(d.relay.i, 1), num(d.relay.v, 0))]);
  if (d.s.dirs8) notes.push(['', t('n8')]);
  if (d.elements.some(e => e.zd.re < 0)) notes.push(['warn', t('nNeg')]);
  $('compTable').innerHTML = rows([[t('cPart')], [t('cVal'), 1], [t('cNote')]], comp);
  $('currTable').innerHTML = rows([[t('hEl')], [t('hRole')], [t('hIdeal'), 1], [t('hReal'), 1], [t('hI'), 1], [t('hZ'), 1], [t('hP'), 1], [t('hSwr'), 1]],
    d.elements.map(e => [e.k + 1, roleName(e.role), '1.00 ∠ ' + deg(e.idealPh), num(e.relMag, 2) + ' ∠ ' + deg(e.relPh), num(e.iMag, 2), fmtZ(e.zd), num(e.p, 0), Number.isFinite(e.swrLine) && e.swrLine < 99 ? num(e.swrLine, 1) : '> 99']));
  $('feedNotes').innerHTML = notes.map(n => `<p class="note ${n[0]}">${n[1]}</p>`).join('');
}

/* ---------- controller ---------- */
function ctlLogic(d) {
  const d0 = d.dirList[0], pairs = [[0, 1], [2, 3]];
  const kaRest = [0, 1, 2, 3].map(k => d.phaseFor(d0, k) === -90 ? 'bus' : 'kb');
  const pairRest = pairs.map(p => { const k = p.find(x => kaRest[x] === 'kb'); return k === undefined ? 0 : d.phaseFor(d0, k); });
  // state = [K1, K2, K3, K4, K5·K6, K7·K8]
  const state = dd => {
    const ka = [0, 1, 2, 3].map(k => (d.phaseFor(dd, k) === -90) === (kaRest[k] === 'bus') ? 0 : 1);
    const kb = pairs.map((p, i) => { const k = p.find(x => d.phaseFor(dd, x) !== -90); return k === undefined ? 0 : (d.phaseFor(dd, k) !== pairRest[i] ? 1 : 0); });
    return ka.concat(kb);
  };
  return { pairs, kaRest, pairRest, state };
}
function renderCtl(d) {
  const L = ctlLogic(d), st = L.state(d.dir), bx = { '0': 70, '-90': 120, '-180': 170 }, lab = { '0': '0°', '-90': '−90°', '-180': '180°' };
  const ink = 'var(--ink)', hot = 'var(--hot)', mut = 'var(--muted)';
  const ln = (pts, on) => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${on ? hot : ink}" stroke-width="${on ? 2.6 : 1.3}" ${on ? '' : 'opacity="0.55"'}/>`;
  const used = new Set([0, 1, 2, 3].map(k => String(d.phaseFor(d.dir, k))));
  let g = '';
  Object.keys(bx).forEach(b => { g += `<line x1="${bx[b]}" x2="${bx[b]}" y1="46" y2="372" stroke="${used.has(b) ? hot : ink}" stroke-width="${used.has(b) ? 2.6 : 1.6}"/><text x="${bx[b]}" y="34" text-anchor="middle" font-size="12" font-weight="500">${lab[b]}</text>`; });
  g += `<text x="120" y="392" text-anchor="middle" font-size="10" fill="${mut}">${t('busFrom')}</text>`;
  const ct = (x, y, on) => `<circle cx="${x}" cy="${y}" r="3.2" fill="var(--panel)" stroke="${on ? hot : ink}" stroke-width="1.6"/>`;
  [0, 1, 2, 3].forEach(k => {
    const Y = 76 + k * 80, pi = k < 2 ? 0 : 1, a = st[k], b = st[4 + pi], ph = d.phaseFor(d.dir, k), viaBus = ph === -90;
    const yBus = L.kaRest[k] === 'bus' ? Y - 12 : Y + 12, yKb = L.kaRest[k] === 'bus' ? Y + 12 : Y - 12;      // Ka contacts: one to the -90° bus, one to Kb
    const rest = L.pairRest[pi], other = rest === 0 ? -180 : 0, yNC = yKb - 10, yNO = yKb + 12;
    g += ln([[bx['-90'], yBus], [384, yBus]], viaBus) + `<circle cx="${bx['-90']}" cy="${yBus}" r="3" fill="${viaBus ? hot : ink}"/>`;
    g += ln([[316, yKb], [384, yKb]], !viaBus);
    g += ln([[bx[rest], yNC], [270, yNC]], !viaBus && !b) + `<circle cx="${bx[rest]}" cy="${yNC}" r="3" fill="${!viaBus && !b ? hot : ink}"/>`;
    g += ln([[bx[other], yNO], [270, yNO]], !viaBus && b) + `<circle cx="${bx[other]}" cy="${yNO}" r="3" fill="${!viaBus && b ? hot : ink}"/>`;
    g += `<rect x="258" y="${yKb - 20}" width="70" height="42" rx="4" fill="none" stroke="${mut}" stroke-dasharray="3 3"/><rect x="372" y="${Y - 24}" width="70" height="48" rx="4" fill="none" stroke="${mut}" stroke-dasharray="3 3"/>`;
    g += ln([[316, yKb], [274, b ? yNO - 1 : yNC + 1]], !viaBus) + ct(270, yNC, !viaBus && !b) + ct(270, yNO, !viaBus && b) + ct(316, yKb, !viaBus);
    g += ln([[430, Y], [388, a ? Y + 11 : Y - 11]], true) + ct(384, Y - 12, !a) + ct(384, Y + 12, a) + ct(430, Y, true);
    g += `<text x="246" y="${yKb + 5}" text-anchor="end" font-size="10.5" fill="${b ? hot : mut}">K${5 + k} ${b ? 'ON' : 'off'}</text><text x="407" y="${Y - 30}" text-anchor="middle" font-size="10.5" fill="${a ? hot : mut}">K${k + 1} ${a ? 'ON' : 'off'}</text>`;
    g += ln([[430, Y], [480, Y]], true) + sk.coax(480, 600, Y, (d.nQ === 1 ? 'λ/4' : '3λ/4') + ' · ' + d.cA.z0 + ' Ω', '') + sk.w([[600, Y], [640, Y]]) + sk.ant(670, Y, ...elLab(d, k));
  });
  $('ctlSchem').innerHTML = `<svg viewBox="0 0 780 400" role="img" aria-label="${t('hCtl')}">${g}</svg>`;
  $('ctlSub').textContent = t('ctlSub', relAz(d, d.beamAz));
  let diodes = 0;
  const body = d.dirList.map(dd => { const s = L.state(dd), n = s.reduce((x, y) => x + y, 0); diodes += n;
    return [(dd === d.dir ? '<span class="pill hot">' : '<span>') + relAz(d, d.az1 + 45 * dd) + '°</span>'].concat(s.map(x => x ? '<b>1</b>' : '<span class="muted">0</span>'), [n]); });
  const cols = ['K1', 'K2', 'K3', 'K4', 'K5·K6', 'K7·K8'];
  $('ctlTable').innerHTML = rows([[t('ctDir')]].concat(cols.map(c => [c, 1]), [[t('ctOn'), 1]]), body);
  $('ctlNotes').innerHTML = [t('ctN0'), t('ctN1', relAz(d, d.az1 + 45 * d.dirList[0])), t('ctN2', d.dirList.length, diodes), t('ctN3'), t('nInv'), t('ctN5')].map(x => `<p class="note">${x}</p>`).join('');
  // controller block diagram
  const B = (x, y, w, a, b2, on) => `<rect x="${x}" y="${y}" width="${w}" height="46" rx="4" fill="var(--panel)" stroke="${on ? hot : ink}" stroke-width="1.6"/><text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" font-size="12" font-weight="500">${a}</text><text x="${x + w / 2}" y="${y + 35}" text-anchor="middle" font-size="10" fill="${mut}">${b2 || ''}</text>`;
  const ar = pts => sk.w(pts) + (() => { const p = pts[pts.length - 1], q = pts[pts.length - 2], dx = Math.sign(p[0] - q[0]), dy = Math.sign(p[1] - q[1]); return `<polygon points="${p[0]},${p[1]} ${p[0] - 7 * dx - 4 * dy},${p[1] - 7 * dy - 4 * dx} ${p[0] - 7 * dx + 4 * dy},${p[1] - 7 * dy + 4 * dx}" fill="${ink}"/>`; })();
  let c = ar([[112, 53], [140, 53]]) + ar([[300, 53], [328, 53]]) + ar([[458, 53], [486, 53]]) + ar([[606, 53], [650, 53]]) + ar([[62, 76], [62, 120]]);
  c += ar([[713, 76], [713, 143], [620, 143]]) + ar([[500, 143], [470, 143]]) + ar([[330, 143], [300, 143]]) + ar([[245, 166], [245, 210]]);
  c += ar([[560, 233], [300, 233]]) + `<path d="M480,233 V150 A7,7 0 0 0 480,136 V100 H393 V83" fill="none" stroke="${ink}" stroke-width="1.6"/><polygon points="393,76 389,83 397,83" fill="${ink}"/>` + ar([[190, 233], [40, 233]]);
  c += B(12, 30, 100, t('cbKnob'), t('cbKnob2')) + B(140, 30, 160, t('cbMat'), t('cbMat2')) + B(328, 30, 130, t('cbLatch'), t('cbLatch2')) + B(486, 30, 120, t('cbDrv'), t('cbDrv2')) + B(650, 30, 126, t('cbBox'), t('cbBox2'), true);
  c += B(12, 120, 130, t('cbLed'), '') + B(500, 120, 120, t('cbCal'), '') + B(330, 120, 140, t('cbBar'), t('cbBar2')) + B(190, 120, 110, t('cbCmp'), t('cbCmp2')) + B(190, 210, 110, t('cbPtt'), t('cbPtt2'));
  c += `<text x="628" y="92" text-anchor="middle" font-size="10" fill="${mut}">${t('cb6')}</text><text x="705" y="112" text-anchor="end" font-size="10" fill="${mut}">${t('cbDc')}</text>`;
  c += `<text x="566" y="237" font-size="10" fill="${mut}">${t('cbRig')}</text><text x="12" y="252" font-size="10" fill="${mut}">${t('cbPa')}</text>`;
  $('conSchem').innerHTML = `<svg viewBox="0 0 788 264" role="img" aria-label="${t('hCon')}">${c}</svg>`;
  $('cableTable').innerHTML = rows([[t('cwWire'), 1], [t('cwUse')]], [0, 1, 2, 3].map(k => [k + 1, t('cwRel', 'K' + (k + 1), k + 1)])
    .concat([[5, t('cwPair', 'K5', 'K6', 1, 2)], [6, t('cwPair', 'K7', 'K8', 3, 4)], [7, t('cwGnd')], [8, t('cwDc')]]));
  const det = d.hyb.det;
  $('conNotes').innerHTML = [t('cnBlk'), t('cnDet', num(det.r1, det.r1 < 10 ? 1 : 0), Math.max(0.5, Math.ceil(det.pr1 * 2 * 2) / 2), num(det.vdc, 1), det.pfs), t('cnCal'), t('cnRule'), t('cnProt'), t('cnLine'), t('cnRef')].map(x => `<p class="note">${x}</p>`).join('');
}

/* ---------- step-by-step guide ---------- */
function renderGuide(d) {
  const li = a => a.map(x => `<li>${x}</li>`).join(''), f = d.f, per10 = d.hEl * 100 * 10 / d.s.fkHz;
  $('guideA').innerHTML = li([t('g1', fmtLen(d.hEl), d.s.radCount, fmtLen(d.radLen), d.elevated ? t('g1h', fmtLen(d.radH)) : ''), t('g2'), t('g3', num(d.s.fkHz, 0), num(per10, 0)), t('g4')]);
  const R = val('gR', 35, 5, 150), dump = num(computeDesign({ ...d.s, mode: 'single', rMeas: R, noScan: true }).hyb.sol.dumpFrac * 100, 1);
  let o;
  if (R >= 45 && R <= 56) o = `<p>${t('gOk', num(R, 0), dump)}</p>`;
  else if (R < 45) {
    const Q = Math.sqrt(50 / R - 1), xs = Q * R, lsh = 50 / Q / (2 * Math.PI * f), cm = xs / (450 * 2 * Math.PI / d.lam) * 100;
    o = `<p>${t('gLow', num(R, 0), dump)}</p><ol class="steps"><li>${t('gLow1')}</li><li>${t('gLow2', num(xs, 0), num(d.s.fkHz, 0), num(cm, 0), num(lsh, 2))}</li></ol><p class="small muted">${t('gSame')}</p>`;
  } else {
    const Q = Math.sqrt(R / 50 - 1), c = 1e6 / (2 * Math.PI * f * (R / Q)), ls = Q * 50 / (2 * Math.PI * f);
    o = `<p>${t('gHigh', num(R, 0), dump)}</p><ol class="steps"><li>${t('gHigh1')}</li><li>${t('gHigh2', num(c, 0), num(ls, 2))}</li></ol><p class="small muted">${t('gSame')}</p>`;
  }
  $('gOut').innerHTML = o;
  const B = [t('g5'), t('g6', d.nQ === 1 ? 'λ/4' : '3λ/4', fmtLen(d.lineLen)), t('g7'), t('g8'), t('g9')]; if (d.dual) B.push(t('g10'));
  $('guideB').innerHTML = li(B); $('guideB').start = 5;
  $('guideWhy').innerHTML = `<h3>${t('gWhyT')}</h3>` + [t('gWhy1'), t('gWhy2'), t('gWhy3'), t('gWhy4')].map(x => `<p class="note">${x}</p>`).join('');
}

/* ---------- NEC-2 ---------- */
const NEC = { res: null, running: false, err: '', mod: null };
function necOpts() {
  const id = $('necGround').value, g = { ...NEC_GROUNDS.find(x => x.id === id) };
  if (id === 'custom') { g.eps = val('necEps', 13, 1, 90); g.sig = val('necSig', 0.005, 1e-5, 10); }
  return { ground: g, wireR: val('necWire', 1, 0.3, 50) / 1000, segV: Math.round(val('necSegV', 11, 5, 41)), segR: Math.round(val('necSegR', 9, 3, 31)), stag: val('necStag', 0.6, 0.1, 2) };
}
function necModule() {
  if (NEC.mod) return Promise.resolve(NEC.mod);
  const b = atob($('necwasm').textContent.trim()), a = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
  return WebAssembly.compile(a.buffer).then(m => (NEC.mod = m));
}
function necExec(deck) {
  return necModule().then(mod => new Promise((ok, bad) => {
    const local = () => setTimeout(() => { try { ok(necRunWasm(mod, deck)); } catch (e) { bad(e); } }, 30);
    try {
      const src = necRunWasm.toString() + ';onmessage=function(e){try{postMessage(necRunWasm(e.data.m,e.data.deck));}catch(x){postMessage({err:String(x&&x.message||x)});}};';
      const w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
      w.onmessage = e => { w.terminate(); e.data.err ? bad(new Error(e.data.err)) : ok(e.data); };
      w.onerror = () => { w.terminate(); local(); };
      w.postMessage({ m: mod, deck });
    } catch (e) { local(); }
  }));
}
function necStart() {
  if (NEC.running || !last) return;
  const nb = necBuild(last, necOpts()), t0 = performance.now(), N = nb.ports.length;
  NEC.running = true; NEC.err = ''; renderNec(last);
  necExec(nb.deck).then(r => {
    const parsed = necParse(r.out);
    if (parsed.runs.length < N || parsed.runs.some(x => x.ports.length < N || x.pats.length < 2)) throw new Error((parsed.errors[0] || r.log || 'salida incompleta / incomplete output').slice(0, 200));
    NEC.res = { key: nb.deck, parsed, Z: necZ(parsed, N), nb, sec: (performance.now() - t0) / 1000 };
  }).catch(e => { NEC.err = (typeof WebAssembly === 'undefined' || /WebAssembly|wasm|CSP|unsafe-eval/i.test(String(e))) ? t('nNoWasm') : t('nErr', String(e.message || e)); })
    .then(() => { NEC.running = false; if (last) renderNec(last); });
}
function necPolar(series, beamAz, rot, dd) {
  const { R, C } = WH, span = 30, rad = v => R * Math.max(0, (v + span) / span);
  let g = '', fx = '';
  [0, -10, -20].forEach(x => { g += `<circle cx="${C}" cy="${C}" r="${rad(x)}" fill="none" stroke="var(--line)"/>`; fx += `<text x="${C + 3}" y="${C - rad(x) + 12}" font-size="10" fill="var(--muted)" pointer-events="none" ${halo}>${x} dB</text>`; });
  series.forEach(sr => { const mx = Math.max(...sr.p), n = sr.p.length; const d = sr.p.map((v, i) => { const a = i * 2 * Math.PI / n, r = rad(v - mx); return (i ? 'L' : 'M') + P2(C + r * Math.sin(a), C - r * Math.cos(a)); }).join('') + 'Z';
    g += sr.dash ? `<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="5 4"/>` : `<path d="${d}" fill="var(--hot)" fill-opacity="0.13" stroke="var(--hot)" stroke-width="2.4" stroke-linejoin="round"/>`; });
  return wheel(rot, fx, g, '', dd);
}
function necElevSvg(el) {
  const top = Math.ceil(Math.max(...el.map(x => Math.max(x.front, x.back))) + 0.01), R = 170, C = 200, B = 196, span = 30, rad = v => R * Math.max(0, (v - (top - span)) / span);
  let g = `<line x1="${C - R}" x2="${C + R}" y1="${B}" y2="${B}" stroke="var(--ink)" stroke-width="1.4"/>`;
  [0, 10, 20].forEach(x => { const r = rad(top - x); g += `<path d="M${C - r},${B} A${r},${r} 0 0 1 ${C + r},${B}" fill="none" stroke="var(--line)"/><text x="${C + 3}" y="${B - r + 12}" font-size="10" fill="var(--muted)" ${halo}>${top - x} dBi</text>`; });
  for (let a = 30; a < 180; a += 30) { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); g += `<line x1="${C}" y1="${B}" x2="${C + R * c}" y2="${B - R * s}" stroke="var(--line)" stroke-width="0.6"/><text x="${C + (R + 12) * c}" y="${B - (R + 12) * s + 3}" text-anchor="middle" font-size="10" fill="var(--muted)">${a <= 90 ? a : 180 - a}°</text>`; }
  const pts = el.map(x => [x.e, x.front]).concat(el.slice().reverse().map(x => [180 - x.e, x.back]));
  g += `<path d="${pts.map((p, i) => { const r = rad(p[1]), a = p[0] * Math.PI / 180; return (i ? 'L' : 'M') + P2(C + r * Math.cos(a), B - r * Math.sin(a)); }).join('')}" fill="var(--hot)" fill-opacity="0.13" stroke="var(--hot)" stroke-width="2.4" stroke-linejoin="round"/>`;
  g += `<text x="${C + R}" y="${B + 16}" text-anchor="end" font-size="10" fill="var(--hot)">→ ${LANG === 'es' ? 'frente' : 'front'}</text><text x="${C - R}" y="${B + 16}" font-size="10" fill="var(--muted)">${LANG === 'es' ? 'espalda' : 'back'}</text>`;
  return `<svg viewBox="0 0 400 220" role="img">${g}</svg>`;
}
function renderNec(d) {
  const o = necOpts(), nb = necBuild(d, o), r = NEC.res, big = nb.segs > 1400;
  $('necEpsL').hidden = $('necSigL').hidden = $('necGround').value !== 'custom'; $('necStagL').hidden = !d.elevated;
  $('necRun').textContent = NEC.running ? t('nRunning') : t('nRun', nb.segs); $('necRun').disabled = NEC.running;
  if (!$('necManual').checked) $('necDeck').value = nb.deck;
  $('necDeck').readOnly = !$('necManual').checked; $('necRaw').hidden = !$('necManual').checked;
  const stale = r && r.key !== nb.deck;
  $('necStatus').innerHTML = NEC.err ? `<span class="pill bad">${NEC.err}</span>` : NEC.running ? t('nRunning') : !r ? t('nNone', nb.segs) + (big ? ' <span class="pill warn">' + t('nBig') + '</span>' : '') : stale ? `<span class="pill warn">${t('nStale')}</span>` : t('nDone', num(r.sec, 1), r.nb.segs);
  $('necBadge').innerHTML = r && !stale ? '<span class="pill ok">nec2c · WebAssembly</span>' : '';
  $('necOut').hidden = !r; $('necOut').classList.toggle('stale', !!stale);
  if (!r) return;
  const N = r.nb.ports.length, res = $('necRes').checked, rNec = r.Z[0][0].re, radd = d.s.rMeas > 0 ? Math.max(0, d.s.rMeas - rNec) : 0;
  const Zc = r.Z.map((row, i) => row.map((z, j) => i === j ? cx(z.re + radd, z.im) : z));   // series resistance at each base = added to the diagonal
  const Z4 = [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => i === j && res ? cx(Zc[i][i].re, 0) : Zc[i][j]));
  const d2 = computeDesign({ ...d.s, zOverride: Z4, noScan: true });
  let I = d2.I;
  const two = d.dual && d.solo === 'both', zero = [0, 1, 2, 3].map(() => cx(0));
  if (N === 8) { if (!d2.dual) return; const ph = d2.dualOut.active.phi; I = two ? d2.I.concat(d2.I.map(x => cmul(x, cpol(1, -ph)))) : d.solo === 'A' ? d2.I.concat(zero) : zero.concat(d2.I); } else if (d2.dual) return;
  const c = necCombine(r.parsed, Zc, I, d2.beamAz), st = patternStats(c.az, d2.beamAz), cs = two ? d.dualOut.st : d.stSingle, cp = two ? d.dualOut.pat : d.patSingle;
  $('necPolar').innerHTML = necPolar([{ p: cp, dash: 1 }, { p: c.az }], d2.beamAz, refAz(d), d);
  $('necLegend').innerHTML = `<span><i></i>${t('nLgN')}</span><span><i class="dash"></i>${t('nLgC')}</span><span>${t('nNorm')}</span>`;
  $('necElev').innerHTML = necElevSvg(c.el);
  const rowsT = [[t('nGain', num(d.s.elev, 0)), num(cs.fwd, 1) + ' dB*', num(st.fwd, 1) + ' dBi'], [t('nPeak'), '—', num(c.peak, 1) + ' dBi'], [t('nToa'), '—', c.toa + '°'],
    [t('pFB'), num(cs.fb, 1) + ' dB', num(st.fb, 1) + ' dB'], [t('pBW'), num(cs.bw, 0) + '°', num(st.bw, 0) + '°'], [t('pSide'), num(cs.side, 1) + ' dB', num(st.side, 1) + ' dB']];
  rowsT.push(d.useHyb ? [t('nDumpR'), num(d.hyb.sol.dumpFrac * 100, 1) + ' %', num(d2.hyb.sol.dumpFrac * 100, 1) + ' %'] : [t('nSwrR'), num(d.lnet.swr, 2), d2.lnet.ok ? num(d2.lnet.swr, 2) : '—']);
  $('necTable').innerHTML = rows([[t('pQty')], [t('nCalc'), 1], [t('nNec'), 1]], rowsT) + `<caption class="small muted" style="caption-side:bottom;text-align:left;padding-top:6px">* ${t('tGainS')}</caption>`;
  const zc = zMatrix(d.arrays[0].map(p => [p[0] / d.lam, p[1] / d.lam]), cx(d.rself, 0));
  $('necZTable').innerHTML = rows([[t('pQty')], [t('nCalc') + ' (Ω)', 1], [t('nNec') + ' (Ω)', 1]], [[t('nSelf'), fmtZ(zc[0][0]), fmtZ(r.Z[0][0])], [t('nAdj'), fmtZ(zc[0][1]), fmtZ(r.Z[0][1])], [t('nDia'), fmtZ(zc[0][2]), fmtZ(r.Z[0][2])]]
    .concat(d2.elements.map((e, k) => ['Zexc ' + t('hEl') + ' ' + (k + 1) + ' · ' + roleName(e.role), fmtZ(d.elements[k].zd), fmtZ(e.zd)])));
  $('necITable').innerHTML = rows([[t('hEl')], [t('hRole')], [t('hIdeal'), 1], [t('nCalc'), 1], [t('nNec'), 1]],
    d2.elements.map((e, k) => [k + 1, roleName(e.role), '1.00 ∠ ' + deg(e.idealPh), num(d.elements[k].relMag, 2) + ' ∠ ' + deg(d.elements[k].relPh), num(e.relMag, 2) + ' ∠ ' + deg(e.relPh)]));
  const n = [], rk = r.Z.map((row, i) => row[i].re), imb = (Math.max(...rk) - Math.min(...rk)) / (rk.reduce((x, y) => x + y, 0) / rk.length);
  if (d.s.rMeas > 0) n.push(radd > 0 ? t('nCal', num(rNec, 1), num(radd, 1), num(d.s.rMeas, 0)) : t('nCalNo', num(rNec, 1), num(d.s.rMeas, 0)));
  else if (d.elevated && d.radH / d.lam < 0.03) n.push(t('nLow', num(d.radH / d.lam, 3)));
  n.push(t('nN5'), t('nN4', fmtZ(r.Z[0][0]).split(' ').slice(1).join(' ')));
  if (r.nb.nRad < d.s.radCount) n.push(t('nN1', r.nb.nRad, d.s.radCount));
  n.push(d.elevated ? t('nN3', num(r.nb.stag, 1)) : t('nN2')); if (d.dual) n.push(t('nN6'));
  $('necNotes').innerHTML = (imb > 0.2 ? `<p class="note bad">${t('nImb', rk.map(x => num(x, 0)).join(' / '))}</p>` : '') + n.map(x => `<p class="note">${x}</p>`).join('');
}
function necRawRun() {
  const pre = $('necRawOut'); pre.hidden = false; pre.textContent = t('nRunning');
  necExec($('necDeck').value).then(r => {
    const lines = r.out.split('\n'); let mx = -999;
    necParse(r.out).runs.forEach(x => x.pats.forEach(p => p.forEach(q => { if (q.g > mx) mx = q.g; })));
    lines.forEach(l => { const m = /^\s*-?\d+\.\d+\s+-?\d+\.\d+\s+\S+\s+\S+\s+(-?\d+\.\d+)/.exec(l); if (m && +m[1] > mx && +m[1] < 100) mx = +m[1]; });
    pre.textContent = t('nRawSum', lines.length, mx > -900 ? num(mx, 2) : '—') + '\n\n' + (r.log ? r.log + '\n' : '') + (r.out.length > 300000 ? r.out.slice(0, 300000) + '\n…' : r.out);
  }).catch(e => { pre.textContent = t('nErr', String(e.message || e)); });
}

/* ---------- lines ---------- */
function delayGroups(d) {
  const m = new Map();
  d.dualOut.dirs.forEach(x => { if (x.elec > 0) { const k = x.elec.toFixed(1); if (!m.has(k)) m.set(k, x); } });
  return [...m.values()];
}
function renderLines(d) {
  const A = coaxLabel(d.cA), B = coaxLabel(d.cB), na = d.dual ? 2 : 1;
  const body = [[t('lnEl'), 4 * na, (90 * d.nQ) + '° (' + (d.nQ === 1 ? 'λ/4' : '3λ/4') + ')', fmtLen(d.lineLen), A, t('lnElU')],
    [t('ln180'), na, '180° (λ/2)', fmtLen(d.halfLen), B, t('ln180U')]];
  if (d.dual) {
    delayGroups(d).forEach(x => body.push([t('lnDel', num(x.elec, 0)), 1, num(x.elec, 1) + '°', fmtLen(x.len), B, t('lnDelU')]));
  }
  $('lineTable').innerHTML = rows([[t('tLine')], [t('tQty'), 1], [t('tElec'), 1], [t('tPhys'), 1], [t('tCoax')], [t('tUse')]], body);
  $('linesSub').textContent = t('subLines', fmtLen(d.lam));
  const n = [];
  n.push(d.nQ === 1 ? ['', t('reachOk', d.cA.name === 'custom' ? 'coax' : d.cA.name, fmtLen(d.qPhys), fmtLen(d.reach))]
    : ['warn', t('reachNo', d.cA.name === 'custom' ? 'coax' : d.cA.name, fmtLen(d.qPhys), fmtLen(d.reach), num(Math.min(0.95, d.reach * 1.03 / (0.25 * d.lam)), 2))]);
  const okA = d.lineCheck.worst <= d.lineCheck.ratingA;
  n.push([okA ? '' : 'bad', t(okA ? 'pwOk' : 'pwNo', coaxLabel(d.cA), num(d.lineCheck.worst, 0), num(d.lineCheck.ratingA, 0))]);
  const w50 = warn50(d); if (w50) n.unshift(['bad', w50]);
  if (d.useHyb) n.push(['', t('z0n', num(d.rself, 0), num(d.z0opt, 0))]);
  n.push(['', t('vfNote')]);
  $('lineNotes').innerHTML = n.map(x => `<p class="note ${x[0]}">${x[1]}</p>`).join('');
}

/* ---------- dual ---------- */
function renderDual(d) {
  $('dualCard').hidden = !d.dual;
  if (!d.dual) return;
  {
    const dz = (x, y, w, hh, lab) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="8" fill="none" stroke="var(--muted)" stroke-dasharray="6 4"/><text x="${x + 10}" y="${y + 16}" font-size="11" fill="var(--muted)">${lab}</text>`;
    const cl = pts => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    const ants = y => [0, 1, 2, 3].map(i => { const x = 690 + i * 24; return `<path d="M${x},${y + 14} V${y - 8} M${x - 6},${y - 16} L${x},${y - 8} L${x + 6},${y - 16}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`; }).join('') + `<line x1="656" x2="762" y1="${y + 14}" y2="${y + 14}" stroke="var(--ink)" stroke-width="1.4"/>`;
    let b = dz(8, 8, 320, 226, t('bxShack')) + dz(456, 8, 324, 226, t('bxField'));
    b += sk.w([[92, 62], [118, 62]]) + sk.w([[308, 50], [470, 50]]) + sk.w([[308, 80], [352, 80], [352, 168], [470, 168]]);
    b += cl([[150, 176], [213, 176], [213, 96]]) + cl([[150, 190], [446, 190], [446, 74], [470, 74]]) + cl([[150, 204], [458, 204], [458, 192], [470, 192]]);
    b += sk.box(22, 42, 70, 40, t('bTx'), '50 Ω') + sk.box(118, 30, 190, 66, t('bxB3'), t('bxB3s')) + sk.box(22, 160, 128, 56, t('bxCon'), t('bxCon2'));
    b += sk.box(470, 30, 172, 56, t('bxB1', 1, 'A'), t('bxB1s')) + sk.box(470, 150, 172, 56, t('bxB1', 2, 'B'), t('bxB1s')) + ants(50) + ants(170);
    b += `<text x="388" y="42" text-anchor="middle" font-size="10.5">${t('bxFd', 'A')}</text><text x="398" y="160" text-anchor="middle" font-size="10.5">${t('bxFd', 'B')}</text><text x="300" y="218" text-anchor="middle" font-size="10" fill="var(--accent)">${t('bxCtl')}</text>`;
    $('boxSchem').innerHTML = `<svg viewBox="0 0 788 242" role="img" aria-label="${t('bxT')}">${b}</svg>`;
    $('boxTable').innerHTML = rows([[t('bxBox')], [t('bxWhere')], [t('bxHas')], [t('bxFail')]], [[t('bx1'), t('bx1w'), t('bx1h'), t('bx1f')], [t('bx3'), t('bx3w'), t('bx3h'), t('bx3f')], [t('bx4'), t('bx4w'), t('bx4h'), t('bx4f')]])
      + `<caption class="small muted" style="caption-side:bottom;text-align:left;padding-top:8px;max-width:95ch">${t('bxPlace')}</caption>`;
  }
  const o = d.dualOut, a = o.active, both = d.solo === 'both', grp = delayGroups(d).sort((x, y) => x.elec - y.elec);
  const lineOf = x => !x.elec ? -1 : grp.findIndex(q => Math.abs(q.elec - x.elec) < 0.06);
  // relay states: [K1, K2, K3A, K3B, K4, K5, K6]
  const stB = x => [1, 0, 1, 1, lineOf(x) === 0 ? 1 : 0, lineOf(x) === 1 ? 1 : 0, x.elec && x.lag === 'A' ? 1 : 0];
  const st = both ? stB(a) : d.solo === 'A' ? [0, 0, 0, 0, 0, 0, 0] : [0, 1, 0, 0, 0, 0, 0];
  const hot = 'var(--hot)', ink = 'var(--ink)';
  const ln = (pts, on) => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${on ? hot : ink}" stroke-width="${on ? 2.8 : 1.3}" ${on ? '' : 'opacity="0.45"'}/>`;
  const rl = (x, y, w, hh, name, on, sub) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="4" fill="var(--panel)" stroke="${on ? hot : ink}" stroke-width="1.6"/><text x="${x + w / 2}" y="${y + hh / 2 - 2}" text-anchor="middle" font-size="12" font-weight="500">${name}</text><text x="${x + w / 2}" y="${y + hh / 2 + 12}" text-anchor="middle" font-size="10" fill="${on ? hot : 'var(--muted)'}">${sub !== undefined ? sub : on ? 'ON' : 'off'}</text>`;
  const useA = both || d.solo === 'A', useB = both || d.solo === 'B', sw = both && st[6], mut = 'var(--muted)';
  const P = (dd, on) => `<path d="${dd}" fill="none" stroke="${on ? hot : ink}" stroke-width="${on ? 2.8 : 1.3}" ${on ? '' : 'opacity="0.45"'}/>`;
  const ct = (x, y, on) => `<circle cx="${x}" cy="${y}" r="3.2" fill="var(--panel)" stroke="${on ? hot : ink}" stroke-width="1.6"/>`;
  const lbl = (x, y, s, on, anc) => `<text x="${x}" y="${y}" text-anchor="${anc || 'middle'}" font-size="10.5" fill="${on ? hot : mut}">${s}</text>`;
  // SPDT with common on the left (contacts to the right): K1, K2
  const spR = (x, y, name, on, live, flip) => P(`M${x},${y} L${x + 36},${(on ? !flip : flip) ? y - 14 : y + 14}`, live) + ct(x, y, live) + ct(x + 40, y - 16, live && (on ? !flip : !!flip)) + ct(x + 40, y + 16, live && (on ? !!flip : !flip)) + lbl(x + 18, y + 38, name + (on ? ' ON' : ' off'), on);
  // SPDT with common on the right (contacts to the left): K3A, K3B
  const spL = (x, y, name, on, live) => P(`M${x},${y} L${x - 36},${on ? y - 14 : y + 14}`, live) + ct(x, y, live) + ct(x - 40, y - 16, live && on) + ct(x - 40, y + 16, live && !on) + lbl(x - 18, y + 38, name + (on ? ' ON' : ' off'), on);
  // DPDT swap between the two rails (y1 top, y2 bottom)
  const swp = (x, y1, y2, name, on, liveT, liveB) => `<rect x="${x}" y="${y1 - 22}" width="56" height="${y2 - y1 + 44}" rx="4" fill="none" stroke="${mut}" stroke-dasharray="3 3"/>`
    + (on ? P(`M${x},${y1} L${x + 56},${y2}`, liveT) + P(`M${x},${y2} L${x + 56},${y1}`, liveB) : P(`M${x},${y1} H${x + 56}`, liveT) + P(`M${x},${y2} H${x + 56}`, liveB)) + lbl(x + 28, y2 + 38, name + (on ? ' ON' : ' off'), on);
  // DPDT that inserts an external line in the delayed rail
  const ins = (x, y, name, on, live, lab, len) => `<rect x="${x}" y="${y - 22}" width="64" height="44" rx="4" fill="none" stroke="${mut}" stroke-dasharray="3 3"/>`
    + (on ? P(`M${x},${y} H${x + 12} V${y + 60} M${x + 64},${y} H${x + 52} V${y + 60}`, live) : P(`M${x},${y} H${x + 64}`, live) + P(`M${x + 12},${y + 22} V${y + 60} M${x + 52},${y + 22} V${y + 60}`, false))
    + `<rect x="${x + 4}" y="${y + 60}" width="56" height="16" rx="8" fill="var(--panel)" stroke="${on && live ? hot : ink}" stroke-width="1.6"/>` + lbl(x + 32, y - 28, name + (on ? ' ON' : ' off'), on) + lbl(x + 32, y + 90, lab, on && live) + lbl(x + 32, y + 103, len, false);
  const yA = 80, yB = 250, liveTop = useA, liveBot = useB;   // rails after K3A / K3B
  let g = sk.box(10, 130, 50, 40, t('bTx'), '50 Ω') + P('M60,150 H80', true) + spR(80, 150, 'K1', st[0], true);
  // K1 NO -> T1 -> node N -> S_A / S_B
  g += P('M120,134 H146', both) + `<rect x="146" y="112" width="84" height="44" rx="4" fill="var(--panel)" stroke="${both ? hot : ink}" stroke-width="1.6"/><text x="188" y="131" text-anchor="middle" font-size="12" font-weight="500">${t('mpT1')}</text><text x="188" y="146" text-anchor="middle" font-size="10" fill="${mut}">50 → 25 Ω</text>`;
  g += P(`M230,134 H250 V${yA - 16} H360`, both) + P(`M250,134 V${yB - 16} H360`, both) + `<circle cx="250" cy="134" r="3.2" fill="${both ? hot : ink}"/>`;
  // K1 NC -> K2 -> D_A / D_B
  g += P('M120,166 H134 V310 H250', !both) + spR(250, 310, 'K2', st[1], !both, true);
  g += P(`M290,294 H322 V${yB - 9} A7,7 0 0 0 322,${yB - 23} V${yA + 16} H360`, d.solo === 'A') + P(`M290,326 H340 V${yB + 16} H360`, d.solo === 'B');
  g += spL(400, yA, 'K3A', st[2], useA) + spL(400, yB, 'K3B', st[3], useB);
  // rails through the swap pair and the delay inserters
  g += P(`M400,${yA} H450`, useA) + P(`M400,${yB} H450`, useB) + swp(450, yA, yB, 'K6a', st[6], sw ? liveBot : liveTop, sw ? liveTop : liveBot);
  const topLive = sw ? liveBot : liveTop, botLive = sw ? liveTop : liveBot;   // which array is on the direct / delayed rail
  g += P(`M506,${yA} H726`, topLive) + P(`M506,${yB} H540`, botLive) + ins(540, yB, 'K4', st[4], botLive, t('mpL', 1) + (grp[0] ? ' · ' + num(grp[0].elec, 0) + '°' : ''), grp[0] ? fmtLen(grp[0].len) : '—')
    + P(`M604,${yB} H636`, botLive) + ins(636, yB, 'K5', st[5], botLive, t('mpL', 2) + (grp[1] ? ' · ' + num(grp[1].elec, 0) + '°' : ''), grp[1] ? fmtLen(grp[1].len) : '—') + P(`M700,${yB} H726`, botLive);
  g += lbl(616, yA - 8, t('mpDir'), false) + lbl(620, yB - 48, t('mpDly'), false);
  g += swp(726, yA, yB, 'K6b', st[6], topLive, botLive) + P(`M782,${yA} H800`, useA) + P(`M782,${yB} H800`, useB);
  g += sk.box(800, yA - 22, 84, 44, 'A', useA ? relAz(d, d.beamAz) + '°' : '—') + sk.box(800, yB - 22, 84, 44, 'B', useB ? relAz(d, d.beamAz) + '°' : '—');
  const now = both ? t('mpNowB', relAz(d, a.az), a.elec > 0 ? t('bIn', num(a.elec, 0), fmtLen(a.len), t('arr', a.lag)) : t('bNo')) : t('mpNowS', d.solo, num(d.stSingle.fwd, 1));
  g += `<text x="10" y="382" font-size="12" fill="var(--hot)">${now}</text>`;
  $('dualSchem').innerHTML = `<svg viewBox="0 0 896 394" role="img" aria-label="${t('hDual')}">${g}</svg>`;
  const names = ['K1', 'K2', 'K3A', 'K3B', 'K4', 'K5', 'K6a·K6b'], cell = v => v ? '<b>1</b>' : '<span class="muted">0</span>', pill = (on, s) => (on ? '<span class="pill hot">' : '<span>') + s + '</span>';
  const tr = [[pill(d.solo === 'A', t('mA'))].concat([0, 0, 0, 0, 0, 0, 0].map(cell)), [pill(d.solo === 'B', t('mB'))].concat([0, 1, 0, 0, 0, 0, 0].map(cell))]
    .concat(o.dirs.map(x => [pill(both && x.d === d.dir, 'A + B · ' + relAz(d, x.az) + '°')].concat(stB(x).map(cell))));
  $('mpTable').innerHTML = rows([[t('mpMode')]].concat(names.map(n => [n, 1])), tr);
  $('mpNotes').innerHTML = [t('mpN1'), t('mpN2'), grp.length > 1 ? t('mpN3', num(grp[0].elec, 0), num(grp[1].elec, 0)) : grp.length ? t('mpN3b', num(grp[0].elec, 0)) : '', t('mpN7'), t('mpN4', num(d.Prate, 0)), t('mpN5'), t('mpN6', num(d.s.dualD, 2))].filter(Boolean).map(x => `<p class="note">${x}</p>`).join('');
  { // ---- control circuit ----
    const mu = 'var(--muted)', acc = 'var(--accent)';
    const W1 = (dd, on, w) => `<path d="${dd}" fill="none" stroke="${on ? hot : ink}" stroke-width="${w || (on ? 2.4 : 1.4)}"/>`;
    const dio = (x, y) => `<path d="M${x},${y - 6} L${x + 12},${y} L${x},${y + 6} Z" fill="none" stroke="${acc}" stroke-width="1.6"/><line x1="${x + 12}" x2="${x + 12}" y1="${y - 7}" y2="${y + 7}" stroke="${acc}" stroke-width="1.8"/>`;
    const resH = (x, y, w) => `<rect x="${x}" y="${y - 6}" width="${w}" height="12" fill="var(--panel)" stroke="${acc}" stroke-width="1.6"/>`;
    const resV = (x, y, hh) => `<rect x="${x - 6}" y="${y}" width="12" height="${hh}" fill="var(--panel)" stroke="${acc}" stroke-width="1.6"/>`;
    const coil = (x, y, name, on) => `<rect x="${x}" y="${y - 11}" width="64" height="22" rx="3" fill="var(--panel)" stroke="${on ? hot : ink}" stroke-width="1.6"/><text x="${x + 32}" y="${y + 4}" text-anchor="middle" font-size="10.5" fill="${on ? hot : ink}">${name}</text>`;
    const ic = (x, y, w, hh, name, sub) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="4" fill="var(--panel)" stroke="${ink}" stroke-width="1.6"/><text x="${x + w / 2}" y="${y + hh / 2 - 2}" text-anchor="middle" font-size="11.5" font-weight="500">${name}</text><text x="${x + w / 2}" y="${y + hh / 2 + 12}" text-anchor="middle" font-size="9.5" fill="${mu}">${sub}</text>`;
    const tx = (x, y, s, o) => `<text x="${x}" y="${y}" font-size="10" fill="${mu}" ${o || ''}>${s}</text>`;
    const sts = o.dirs.map(x => stB(x)), rowY = i => 58 + i * 20, colX = [262, 292, 322], yS = [262, 292, 322];
    let c = '';
    // controllers and OR diodes
    c += sk.box(6, 58, 128, 46, t('mcJA', 'A'), t('mcJ2')) + sk.box(6, 156, 128, 46, t('mcJA', 'B'), t('mcJ2'));
    c += W1('M134,81 H142', 0, 3.2) + dio(142, 81) + W1('M154,81 H178 V179 H154', 0, 3.2) + W1('M134,179 H142', 0, 3.2) + dio(142, 179) + W1('M178,131 H214', 0, 3.2);
    c += tx(140, 50, 'D1–D8') + tx(140, 218, 'D9–D16') + tx(172, 134, t('mcDirBus'), 'text-anchor="end"');
    // matrix
    c += W1(`M214,${rowY(0)} V${rowY(o.dirs.length - 1)}`, 0, 3.2);
    o.dirs.forEach((x, i) => { const act = both && x.d === d.dir; c += W1(`M214,${rowY(i)} H336`, act) + `<text x="208" y="${rowY(i) + 3.5}" text-anchor="end" font-size="9.5" fill="${act ? hot : mu}">${relAz(d, x.az)}°</text>`; });
    colX.forEach((x, j) => { const on = both && st[4 + j]; c += W1(`M${x},46 V${yS[j]} H400`, on) + `<text x="${x}" y="40" text-anchor="middle" font-size="10.5" fill="${on ? hot : ink}">${['K4', 'K5', 'K6'][j]}</text>`; });
    let nMat = 0;
    sts.forEach((s, i) => [4, 5, 6].forEach((b, j) => { if (s[b]) { nMat++; const act = both && o.dirs[i].d === d.dir; c += `<circle cx="${colX[j]}" cy="${rowY(i)}" r="4.2" fill="${act ? hot : acc}"/>`; } }));
    c += tx(232, 28, t('mcMat')) + resV(350, 330, 26) + W1('M350,322 V330 M350,356 V364') + sk.gnd(350, 364) + `<circle cx="350" cy="322" r="3" fill="${ink}"/>` + tx(336, 348, t('mcPull'), 'text-anchor="end"');
    // latch, driver, coils
    c += ic(400, 244, 100, 96, 'U1 · CD4042', t('mcLatch')) + ic(548, 244, 112, 96, 'U2 · ULN2003A', t('mcDrv'));
    yS.forEach((y, j) => { const on = both && st[4 + j]; c += W1(`M500,${y} H548`, on) + W1(`M660,${y} H690`, on) + coil(690, y, ['K4', 'K5', 'K6a + K6b'][j], on) + W1(`M754,${y} H800`, both); });
    c += W1('M800,250 V524', both, 2.4) + tx(808, 262, t('mcVB'), 'transform="rotate(90 808 262)"');
    c += W1('M450,340 V384 H470') + tx(476, 388, t('mcPtt'));
    // supply and mode switch
    const sA = d.solo === 'A', sB = d.solo === 'B';
    c += sk.box(14, 448, 62, 40, '+12 V', '') + W1('M76,468 H96') + resH(96, 468, 30) + tx(111, 456, 'F1', 'text-anchor="middle"') + W1('M126,468 H160', 1);
    c += W1(`M160,468 L196,${both ? 446 : sA ? 468 : 490}`, 1) + [[444, both], [468, sA], [490, sB]].map(p => `<circle cx="200" cy="${p[0]}" r="3.2" fill="var(--panel)" stroke="${p[1] ? hot : ink}" stroke-width="1.6"/>`).join('') + `<circle cx="160" cy="468" r="3.2" fill="var(--panel)" stroke="${hot}" stroke-width="1.6"/>`;
    c += tx(212, 440, 'A + B') + tx(212, 472, t('mA')) + tx(212, 506, t('mB')) + tx(150, 430, t('mcMode'));
    c += W1('M204,444 H252 V420 H800', both) + [280, 372, 464].map((x, i) => W1(`M${x + 32},420 V441`, both) + coil(x, 452, ['K1', 'K3A', 'K3B'][i], both) + W1(`M${x + 32},463 V480`) + sk.gnd(x + 32, 480)).join('');
    c += W1('M204,490 H240 V530 H312', sB) + coil(312, 530, 'K2', sB) + W1('M376,530 H400 V540') + sk.gnd(400, 540);
    // knobs-differ detector
    c += W1('M560,520 H580', 0, 3.2) + tx(556, 524, t('mcDirBus'), 'text-anchor="end"') + resH(580, 520, 34) + tx(597, 508, t('mcSum'), 'text-anchor="middle"') + W1('M614,520 H680') + `<circle cx="640" cy="520" r="3" fill="${ink}"/>` + W1('M640,520 V532') + resV(640, 532, 24) + W1('M640,556 V562') + sk.gnd(640, 562) + tx(652, 548, '22 kΩ');
    c += ic(680, 496, 84, 56, 'U3 · LM393', '2,9 V') + W1('M764,524 H776', 0) + tx(796, 578, t('mcLed'), 'text-anchor="end"');
    c += `<path d="M778,516 l8,-8 m-3,0 h3 v3" fill="none" stroke="${acc}" stroke-width="1.3"/><path d="M788,518 L776,524 L788,530 Z" fill="none" stroke="${acc}" stroke-width="1.6"/><line x1="776" x2="776" y1="517" y2="531" stroke="${acc}" stroke-width="1.8"/>` + W1('M788,524 H800', both);
    $('mcSchem').innerHTML = `<svg viewBox="0 0 840 600" role="img" aria-label="${t('mcT')}">${c}</svg>`;
    $('mcTable').innerHTML = rows([[t('cPart')], [t('mcRef'), 1], [t('cNote')]], [[t('mcP1'), 16, t('mcP1n')], [t('mcP2'), nMat, t('mcP2n')], [t('mcP3'), 3, t('mcP3n')], [t('mcP4'), 1, t('mcP4n')], [t('mcP5'), 1, t('mcP5n')],
      [t('mcP6'), 1, t('mcP6n')], [t('mcP7'), 1, t('mcP7n')], [t('mcP8'), 1, ''], [t('mcP9'), 4, t('mcP9n')]]);
    $('mcNotes').innerHTML = [t('mcN1'), t('mcN2'), t('mcN3'), t('mcN4'), t('mcN5')].map(x => `<p class="note">${x}</p>`).join('');
  }
  const per = {}; let gC = NaN, gS = NaN;
  o.dirs.forEach(x => { const q = x.d === d.dir ? d : computeDesign({ ...d.s, dir: x.d, noScan: true }); per[x.d] = q.dualOut.st; if (x.d % 2) gS = q.stSingle.fwd; else gC = q.stSingle.fwd; });
  $('dualTable').innerHTML = rows([[t('duDir')], [t('duKind')], [t('duPhi'), 1], [t('duLine'), 1], [t('tPhys'), 1], [t('duWhere')], [t('duG'), 1], [t('duFB'), 1], [t('duSL'), 1]],
    o.dirs.map(x => [(x.d === d.dir ? '<span class="pill hot">' : '<span>') + relAz(d, x.az) + '°</span>', t(x.kind), num(Math.abs(x.phi), 0) + '°', x.elec ? num(x.elec, 1) + '°' : '—', x.elec ? fmtLen(x.len) : '—', x.elec ? t('arr', x.lag) : t('none'), num(per[x.d].fwd, 1) + ' dB', num(per[x.d].fb, 1) + ' dB', num(per[x.d].side, 1) + ' dB']))
    + `<caption class="small muted" style="caption-side:bottom;text-align:left;padding-top:6px">${t('duGn', num(gC, 1), num(gS, 1))}</caption>`;
  const b = o.best;
  $('dualNotes').innerHTML = [['', t('duRec', num(b.D, 2), fmtLen(b.D * d.lam), num(b.gain, 1), num(b.side, 1), num(b.gmax, 1))], ['', t(d.s.rot ? 'duOblique' : 'duAxis')],
    [d.s.dualD < o.touch ? 'warn' : '', t('duTouch', num(o.touch, 2), fmtLen(o.touch * d.lam))], ['', t('duSplit')]].map(n => `<p class="note ${n[0]}">${n[1]}</p>`).join('');
  $('btnSug').textContent = t('sug', num(b.D, 2));
  $('btnSug').dataset.d = b.D;
}

/* ---------- radials, BOM, lists ---------- */
function renderRadials(d) {
  const r = d.radRec, na = d.dual ? 2 : 1, body = [[t('rType'), t(d.elevated ? 'elevated' : 'ground')], [t('rRec'), t('rRecV', r.count, r.min)], [t('rYours'), d.s.radCount]];
  if (d.elevated) { body.push([t('rH'), t('rHV', fmtLen(r.hRec), fmtLen(r.hMin))], [t('rHY'), fmtLen(d.radH)]); if (Math.abs(d.radDz) > 0.01) body.push([t('rTipH'), fmtLen(d.radTip)], [t('rSlope'), t(d.radSlope > 0 ? 'slDown' : 'slUp', deg(Math.abs(d.radSlope), 1))]); }
  body.push([t('rLen'), fmtLen(d.radLen)], [t('rBase'), t(d.measured ? 'rBaseM' : 'rBaseE', num(d.rself, 0))], [t('rLoss'), num(d.rloss, 1) + ' Ω'], [t('rImax'), num(d.iMax, 2) + ' A'], [t('rIrad'), num(d.iRadial, 2) + ' A'],
    [t('rWireEl'), t('rWireElV')], [t('rWireRad'), t(d.elevated ? 'rWireRadE' : 'rWireRadG')], [t('rTotal'), fmtLen(d.s.radCount * d.radLen * 4 * na)]);
  $('radTable').innerHTML = rows([[t('rItem')], [t('cVal')]], body.map(r => [r[0], '<span class="num">' + r[1] + '</span>']));
  const n = [['', t('rnThin', num(d.iMax, 1), num(d.iRadial, 2), d.s.radCount)]];
  n.push(['', t('rnMeas')]); if (d.rloss > 0.5) n.push(['', t('rnEff', num(d.rself, 0), num(d.rloss, 0), num(10 * Math.log10(d.rself / 36), 1))]);
  if (d.elevated && Math.abs(d.radDz) > 0.01) n.push(['', t(d.radDz > 0 ? 'rnSlope' : 'rnSlopeUp')]);
  if (d.elevated && d.radTip < 2.2) n.push(['bad', t('rnTipLow', fmtLen(d.radTip))]);
  if (d.elevated) { n.push(['', t('rnTrim')], ['', t('rnElev')], ['warn', t('rnElev2')]); if (d.radH < r.hMin - 1e-6) n.push(['bad', t('rnLow', fmtLen(d.radH), fmtLen(r.hMin))]); }
  else n.push(['', t('rnGround')]);
  if (d.s.radCount < r.min) n.push(['bad', t('rnFew', d.s.radCount, r.count)]);
  n.push(['', t('rnLossHint')]);
  $('radNotes').innerHTML = n.map(x => `<p class="note ${x[0]}">${x[1]}</p>`).join('');
  $('radHint').textContent = d.elevated ? t('hintTip') + ' ' + `${t('rRec')}: ${t('rRecV', r.count, r.min)}. ${t('rH')}: ${fmtLen(r.hRec)}.` : `${t('rRec')}: ${t('rRecV', r.count, r.min)}.`;
}
function renderBom(d) {
  const na = d.dual ? 2 : 1, x = n => n * na, b = [];
  b.push([t('bEl'), x(4), fmtLen(d.hEl) + ' · ' + t('rWireElV')]);
  b.push([t('bRad'), fmtLen(d.s.radCount * d.radLen * 4 * na), t('bRadS', x(4 * d.s.radCount), fmtLen(d.radLen))]);
  b.push([t('bLq'), x(4), fmtLen(d.lineLen) + ' · ' + coaxLabel(d.cA)], [t('bL180'), x(1), fmtLen(d.halfLen) + ' · ' + coaxLabel(d.cB)]);
  if (d.useHyb) b.push([t('bInd'), x(1), `${num(d.hyb.L, 2)} µH · ${num(d.hyb.turns, 1)} ${LANG === 'es' ? 'espiras en' : 'turns on'} ${d.hyb.core.name} · ${d.hyb.core.wire}`], [t('bCap'), x(2 * d.hyb.bank.n * d.hyb.bank.s), `${num(d.hyb.bank.each, 0)} pF · ${d.hyb.bank.vRec} V · ${num(d.hyb.bank.iDesign, 1)} A RF`], [t('bDump'), x(1), Math.ceil(d.hyb.dumpRating / 50) * 50 + ' W'])
  else { b.push([t('bLs'), x(1), fmtLC(d.lnet.ser) + ` · ${num(d.lnet.iSer, 1)} A`], [t('bLsh'), x(1), fmtLC(d.lnet.sh) + ` · ${d.lnet.capRating} V`]); if (d.lnet.match) b.push([t('bLm'), x(1), fmtLC(d.lnet.match.ser) + ' + ' + fmtLC(d.lnet.match.sh)]); }
  b.push([t('bRelay'), x(1), t(d.s.dirs8 ? 'bRelay8' : 'bRelay4') + ' · ' + t('rl_' + d.relay.cls) + ' (' + d.relay.ex + ')'], [t('bChoke'), x(4), t('bChokeS')]);
  if (d.dual) {
    b.push([t('bT1'), 1, t('bT1s', d.Prate > 1500 ? '2 × FT240-61' : 'FT240-61')], [t('bConn'), 7, t('bConnS')]);
    delayGroups(d).forEach(g => b.push([t('bDl'), 1, `${num(g.elec, 1)}° · ${fmtLen(g.len)} · ${coaxLabel(d.cB)}`]));
    b.push([t('bDbox'), 8, t('bDboxS', num(Math.sqrt(d.Prate / 50), 1), num(Math.sqrt(d.Prate * 50), 0), num(Math.sqrt(d.Prate / 100), 1))], [t('bFeed'), 2, t('bFeedS')]);
  }
  $('bomTable').innerHTML = rows([[t('bItem')], [t('bQty'), 1], [t('bSpec')]], b);
}
function renderTiles(d) {
  const two = d.dual && d.solo === 'both', st = two ? d.dualOut.st : d.stSingle, ti = [[t('tLam'), fmtLen(d.lam), num(d.f, 3) + ' MHz'], [t('tSide'), fmtLen(d.side), num(d.s.sideFrac, 3) + ' λ'], [t('tHel'), fmtLen(d.hEl), ''],
    [t('tGain'), num(st.fwd, 1) + ' dB', t('tGainS')], [t('tFB'), num(st.fb, 1) + ' dB', ''], [t('tBW'), num(st.bw, 0) + '°', '']];
  ti.push(d.useHyb ? [t('tDump'), num(d.hyb.sol.Pdump, 0) + ' W', num(d.hyb.sol.dumpFrac * 100, 1) + ' %' + (two ? ' · ' + t('perArr') : '')] : [t('tSwr'), num(d.lnet.swr, 2) + ' : 1', fmtZ(d.lnet.zin) + ' Ω']);
  if (two) ti.push([t('tDelay'), d.dualOut.active.elec ? num(d.dualOut.active.elec, 0) + '°' : '0°', d.dualOut.active.elec ? fmtLen(d.dualOut.active.len) + ' → ' + d.dualOut.active.lag : t('bNo')]);
  $('tiles').innerHTML = ti.map(x => `<div class="tile"><span>${x[0]}</span><b>${x[1]}</b><small>${x[2] || '&nbsp;'}</small></div>`).join('');
}
function renderStatic() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-i]').forEach(e => { e.textContent = t(e.dataset.i); });
  const i = LANG === 'es' ? 0 : 1;
  $('preList').innerHTML = LISTS.pre.map(x => `<li>${x[i]}</li>`).join('');
  $('fieldList').innerHTML = LISTS.field.map(x => `<li>${x[i]}</li>`).join('');
  $('modelList').innerHTML = LISTS.model.map(x => `<li>${x[i]}</li>`).join('');
  { const s = $('necGround'), v = s.value || 'good'; s.innerHTML = NEC_GROUNDS.map(g => `<option value="${g.id}">${t('g_' + g.id)}${g.id === 'perfect' || g.id === 'custom' ? '' : ` · εr ${g.eps} · σ ${g.sig}`}</option>`).join(''); s.value = v; }
  ['coaxA', 'coaxB'].forEach(id => { const s = $(id), v = s.value; s.innerHTML = COAX.map(c => `<option value="${c.id}">${c.id === 'custom' ? t('custom') : `${c.name} · ${c.z0} Ω · VF ${c.vf.toFixed(2)}`}</option>`).join(''); if (v) s.value = v; });
}
function render() {
  const s = readState(), dual = s.mode === 'dual', el = s.radType === 'elevated';
  $('rowRadH').hidden = !el; $('rowRadLen').hidden = el; $('rowAz1').hidden = dual;
  ['rowBase', 'rowRot', 'rowD', 'rowSug'].forEach(id => { $(id).hidden = !dual; });
  ['rowCA1', 'rowCA2'].forEach(id => { $(id).hidden = s.coaxA !== 'custom'; }); ['rowCB1', 'rowCB2'].forEach(id => { $(id).hidden = s.coaxB !== 'custom'; });
  $('rloss').disabled = s.rlossAuto || s.rMeas > 0; $('rlossAuto').disabled = s.rMeas > 0; $('rowRadRatio').hidden = !el; $('rowRadTip').hidden = !el;
  $('hintA').hidden = !(s.feed === 'hybrid' && coaxOf(s.coaxA, s.customA).z0 < 65); $('hintA').textContent = t('h50');
  const d = computeDesign(s); last = d;
  if (s.rlossAuto || s.rMeas > 0) $('rloss').value = (s.rMeas > 0 ? d.rloss : d.rlossEst).toFixed(1);
  renderTiles(d); renderPlan(d); render3d(d); renderPattern(d); renderNec(d); renderFeed(d); renderCtl(d); renderLines(d); renderDual(d); renderRadials(d); renderBom(d); renderGuide(d);
  $('printParams').textContent = `${t(s.mode)} · ${num(s.fkHz, 0)} kHz · ${num(s.power, 0)} W · ${t(el ? 'elevated' : 'ground')} × ${s.radCount} · ${t(d.useHyb ? 'feedH' : 'feedL')} · ${coaxLabel(d.cA)} · ${t('mEl', num(refAz(d), 0))}`;
}

/* ---------- wiring ---------- */
function init() {
  $('band').innerHTML = BANDS.map(b => `<option value="${b.id}">${b.id} m</option>`).join('');
  renderStatic();
  $('band').value = '80'; $('fkHz').value = 3550; $('power').value = 1500; $('radCount').value = 32; $('radHeight').value = 4.2;
  $('coaxA').value = 'rg11f'; $('coaxB').value = 'rg213'; $('az1').value = 45; $('baseAz').value = 90; $('dualD').value = 0.8;
  $('sideFrac').value = 0.25; $('kEl').value = 0.95; $('radLenFrac').value = 0.25; $('rloss').value = 3.5; $('elev').value = 20; $('hybK').value = 0.99;
  const recH = () => { const lam = C0 / (val('fkHz', 3550, 1000, 30000) / 1000); $('radHeight').value = Math.max(3, 0.05 * lam).toFixed(1); };
  document.querySelector('.params').addEventListener('input', e => {
    const id = e.target.id, nm = e.target.name;
    if (id === 'band') { $('fkHz').value = BANDS.find(b => b.id === e.target.value).f; recH(); }
    if (id === 'fkHz') { const f = +e.target.value; if (f > 0) $('band').value = BANDS.reduce((m, b) => Math.abs(Math.log(b.f / f)) < Math.abs(Math.log(m.f / f)) ? b : m).id; }
    if (nm === 'radType') { $('radCount').value = e.target.value === 'elevated' ? 8 : 32; $('rMeas').value = e.target.value === 'elevated' ? 50 : ''; $('radTip').value = ''; recH(); }
    render();
  });
  document.querySelectorAll('input[name=lang]').forEach(r => r.addEventListener('change', e => { LANG = e.target.value; renderStatic(); render(); }));
  document.querySelectorAll('input[name=units]').forEach(r => r.addEventListener('change', e => { U = e.target.value; render(); }));
  document.body.addEventListener('click', e => { const b = e.target.closest('[data-dir]'); if (b) { DIR = +b.dataset.dir; render(); return; } const m = e.target.closest('[data-solo]'); if (m) { SOLO = m.dataset.solo; render(); } });
  $('btnSug').addEventListener('click', e => { $('dualD').value = e.currentTarget.dataset.d; render(); });
  $('necCard').addEventListener('input', e => { if (e.target.id !== 'necDeck' && last) renderNec(last); });
  $('gR').addEventListener('input', () => { if (last) renderGuide(last); });
  /* drag the compass wheels to set the array orientation */
  let wd = null;
  const wAng = (svg, e) => { const b = svg.getBoundingClientRect(); return Math.atan2(e.clientX - (b.left + b.width / 2), -(e.clientY - (b.top + b.height / 2))) * 180 / Math.PI; };
  document.addEventListener('pointerdown', e => {
    const svg = e.target.closest && e.target.closest('svg.wheel'); if (!svg || e.button > 0) return;
    const b = svg.getBoundingClientRect(), rr = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2)) / (b.width / 2);
    if (rr > (WH.R + 30) / WH.C || rr < 0.06) return;
    wd = { svg, a0: wAng(svg, e), r0: +svg.dataset.rot, rot: +svg.dataset.rot, id: e.pointerId }; svg.classList.add('drag'); try { svg.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault();
  });
  document.addEventListener('pointermove', e => { if (!wd || e.pointerId !== wd.id) return; wd.rot = Math.round(norm360(wd.r0 + wAng(wd.svg, e) - wd.a0)) % 360; document.querySelectorAll('svg.wheel').forEach(w => wheelSet(w, wd.rot)); });
  const wEnd = e => { if (!wd || e.pointerId !== wd.id) return; const w = wd; wd = null; w.svg.classList.remove('drag'); if (w.rot === w.r0) return;
    const dual = last && last.dual, el = $(dual ? 'baseAz' : 'az1'), delta = w.rot - w.r0, had = !!NEC.res && !$('necOut').hidden;
    el.value = Math.round(norm360((+el.value || 0) + delta)) % 360; render(); if (had && !NEC.running) necStart(); };
  document.addEventListener('pointerup', wEnd); document.addEventListener('pointercancel', wEnd);
  $('necRun').addEventListener('click', necStart);
  $('necRaw').addEventListener('click', necRawRun);
  $('necCopy').addEventListener('click', () => { const ta = $('necDeck'); try { navigator.clipboard.writeText(ta.value).catch(() => { ta.select(); }); } catch (e) { ta.select(); } });
  $('necSave').addEventListener('click', () => { try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([$('necDeck').value], { type: 'text/plain' })); a.download = 'four-square.nec'; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { $('necDeck').select(); } });
  $('btnPrint').addEventListener('click', () => { try { window.print(); } catch (err) { /* blocked inside a sandboxed frame: use the browser's own print command */ } });
  const cv = $('c3d'); let drag = null;
  cv.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!drag) return; cam.yaw += (e.clientX - drag[0]) * 0.45; cam.pitch = Math.min(89, Math.max(4, cam.pitch + (e.clientY - drag[1]) * 0.35)); drag = [e.clientX, e.clientY]; if (last) render3d(last); });
  ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, () => { drag = null; }));
  cv.addEventListener('keydown', e => { const k = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] }[e.key]; if (!k) return; e.preventDefault(); cam.yaw += k[0]; cam.pitch = Math.min(89, Math.max(4, cam.pitch + k[1])); if (last) render3d(last); });
  $('zin').addEventListener('click', () => { cam.zoom = Math.min(4, cam.zoom * 1.25); render3d(last); });
  $('zout').addEventListener('click', () => { cam.zoom = Math.max(0.4, cam.zoom / 1.25); render3d(last); });
  $('zreset').addEventListener('click', () => { cam.yaw = 35; cam.pitch = 28; cam.zoom = 1; render3d(last); });
  if (window.ResizeObserver) new ResizeObserver(() => { if (last) render3d(last); }).observe(cv);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (last) render3d(last); });
  new MutationObserver(() => { if (last) render3d(last); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  render();
  /* browsers that restore form state on reload do it after this script ran: re-read everything */
  window.addEventListener('pageshow', () => { LANG = radio('lang'); U = radio('units'); renderStatic(); render(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (last) render3d(last); });
}
init();
