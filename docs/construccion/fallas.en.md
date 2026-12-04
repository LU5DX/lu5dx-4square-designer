# Faults and diagnosis

A 4 Square that used to work and stopped working nearly always has a simple fault: a cable, a connector, a relay or a radial. The array's symmetry and the measurement record from tuning let you find it without taking everything apart.

## First, compare with the record

Repeat the SWR and dump-power readings in all eight directions and compare them with those noted during [tuning](ajuste.md). There are three possible outcomes:

| What changed | Where to look |
|---|---|
| All directions, alike | Something common: main coax, hybrid, load, relay supply |
| Some directions and not others | One vertical, one line or one relay |
| Nothing changed, but "it works worse" | Propagation, local noise or the receiver. The array is probably fine |

## Symptoms and causes

| Symptom | Likely cause |
|---|---|
| High SWR in all directions | Main coax, input connector, hybrid capacitor shorted or open |
| High dump power in all directions | Hybrid off frequency, all four lines wrong, verticals detuned by a change in surroundings |
| High dump power in some directions | One vertical or one line in trouble |
| Nothing changes when turning the knob | No relay voltage: supply, fuse, control cable, return |
| One direction does not respond and the rest do | One relay or one wire of the control cable |
| Maximum is in the wrong direction | Lines swapped at the box after maintenance |
| Good front/back when dry, poor in rain | Water in a connector or in the box |
| Gets slowly worse over months | Corrosion at radial joints or at the bases |
| Dump power climbing while transmitting | A component heating up: capacitor, toroid, relay contact |

## Finding the bad vertical

Each vertical plays a different role in each direction. Noting in which directions the problem shows up identifies which one it is.

In corner mode the two side verticals share one hybrid output, and the rear and front share the other. A vertical in trouble unbalances whichever pair it is in. As you turn the knob that vertical changes pair and role, and the readings change with it: the directions where the problem looks the same are the ones that have it in the same role.

With a suspect in mind, go out to the field:

1. Disconnect the four lines at the bases.
2. Measure each vertical alone, as in the original tuning. Compare with the worksheet.
3. The one that changed is the one to inspect.

If all four verticals measure right, measure the four lines: disconnected at both ends, far end open, looking for the λ/4 frequency.

## Radials

A broken elevated radial shifts its vertical's resonance and changes its resistance. It shows in the single-vertical measurement.

With ground radials, losing one in thirty goes unnoticed. What does fail over time is the **joint** of all of them at the base: it is the point of highest current in the system and it lives outdoors.

## Connectors and water

Water inside a coax changes its velocity factor and its loss, and a λ/4 line stops being one. A wet connector usually shows low insulation resistance, measurable with a meter between centre and braid with the cable disconnected at both ends: it must read open circuit.

If a cable has taken in water, replace it. Do not dry it.

## Relays

- **Does not close:** measure the voltage reaching the coil with the relay activated.
- **Burnt contact:** high, unstable resistance. Usually the result of switching under power.
- **Stuck:** direction does not change even though the voltage is there. Tapping the box gently sometimes confirms it.

The relays in the box are wear parts. Keep spares of the same model.

## Yearly check

1. Measure the four verticals alone and compare with the worksheet.
2. Inspect every radial joint at the bases. Clean and protect.
3. Open the box: look for moisture, insects, discoloured components.
4. Check the sealing of every connector.
5. Repeat the SWR and dump readings in all eight directions and add them to the record.
6. Check guys and turnbuckles: a vertical that has leaned has changed its relationship with the other three.

<div class="resumen" markdown>

**Take-aways**

- Always compare against the tuning record.
- Fault in all directions: something common. Fault in some: one branch.
- Dump power is the first instrument.
- The most frequent faults are water, corrosion and relays.

</div>
