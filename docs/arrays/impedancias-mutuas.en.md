# Mutual impedances

This is the concept that separates a 4 Square from "four verticals joined by cables". It explains why impedances change when you change direction, why the four verticals do not take the same power and why phasing is not as simple as cutting 90° cables.

## Each vertical sees the other three

A vertical on its own has its self impedance: the 50 Ω, or whatever you measured, from [Measuring and tuning a vertical](../fundamentos/medir.md).

When another vertical nearby carries current, its field induces a voltage in the first one. From the feed point, that extra voltage is indistinguishable from a change in impedance. At λ/4 spacing the effect is of the same order as the self impedance: it is not a detail.

The impedance each vertical presents **while working inside the array** is called its drive impedance:

\[
Z_{\text{drive}} = Z_{\text{self}} + \text{what the other three induce}
\]

What the others induce depends on the distance to each and on the **phase of their currents**. Since changing direction changes the phases, each vertical's impedance changes as well.

## The numbers

For a 4 Square at 7.05 MHz with verticals of 50 Ω self impedance, firing through a corner at 1500 W and fed by a hybrid:

<figure markdown>
  ![Power taken by each vertical](../assets/potencia-por-elemento_en.svg)
  <figcaption>All four carry nearly the same current and yet take different powers.</figcaption>
</figure>

| Vertical | Drive impedance | Power |
|---|---|---|
| Rear | 31 − j23 Ω | 270 W |
| Sides (each) | 58 − j19 Ω | 383 W |
| Front | 53 + j60 Ω | 462 W |

None presents 50 Ω, although all four measure 50 Ω on their own. Firing through a side the values are different again: 43 − j20 Ω for the rear pair and 92 + j49 Ω for the front pair.

## The consequences

**You cannot match each vertical to 50 Ω and then phase them.** A match made with the vertical alone stops being valid as soon as the others carry current.

**A 90° cable does not give 90° of phase.** A line delays current by its own length in degrees only when terminated in its characteristic impedance. With loads like 31 − j23 Ω the actual delay is something else, and the amplitude changes too. This is the classic mistake of early arrays.

**SWR on each element's line is not 1:1, and that is fine.** In the example the individual lines run at SWR between 1.5 and 2.7. What matters is the SWR the transmitter sees at the box input, and that the lines can take the voltage.

**Measuring a vertical with the others connected gives nonsense.** That is why you disconnect them to measure.

## Very low resistances

In the 4 Square the rear vertical ends up with a drive resistance lower than its self resistance. In arrays with other spacings and phases it can drop to a few ohms, and even go negative: in that case the element, instead of taking power from the transmitter, returns it to the phasing network. Nothing is broken when that happens, but the feed system has to be designed to handle it.

A low drive resistance has another cost: the same current over fewer useful ohms makes loss resistance weigh more. An array loses slightly more in the ground than a single vertical with the same radials.

## How it is computed

The Designer computes mutual impedances with the induced-EMF method, which works well for straight λ/4 elements, and uses them to solve the four drive impedances for each direction. The NEC-2 tab does the same calculation by another route, with the complete geometry including radials, so the two can be compared.

<div class="resumen" markdown>

**Take-aways**

- Inside the array, no vertical presents its self impedance.
- Each one's impedance depends on the currents in the others, and changes with direction.
- With equal currents, the powers are different.
- A line 90° long does not guarantee 90° of current phase.

</div>

Next: [Phasing systems](sistemas-de-enfase.md), which is how this problem gets solved.
