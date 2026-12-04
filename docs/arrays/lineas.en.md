# Coax lines

The four lines running from the phasing box to the verticals are not hook-up cables. They are circuit components, as important as the hybrid. Their electrical length decides whether the currents are equal.

## How long a quarter wave of cable is

Signal travels more slowly in coax than in air. How much more slowly is given by the velocity factor, VF.

\[
L_{\lambda/4}\,[\text{m}] = \frac{74.95 \cdot VF}{f\,[\text{MHz}]}
\]

!!! example "Example: foam RG-11 at 7.050 MHz"
    Catalogue VF: 0.82

    λ/4 = 74.95 × 0.82 / 7.05 = **8.72 m** (28 ft 7 in)

    3λ/4 = 3 × 8.72 = **26.15 m** (85 ft 10 in)

## When λ/4 does not reach

The distance from the centre of the square to each vertical, on 40 m, is 7.52 m. Adding the drop to the box and the rise to the base of a vertical with elevated radials at 3 m, the cable has to cover about 10.5 m. The 8.72 m will not reach.

The solution is **3λ/4**. A three-quarter-wave line forces current just like a quarter-wave one, with the phase inverted. Since the inversion is the same on all four, nothing changes.

| Dielectric | Typical VF | λ/4 at 7.05 MHz | Does it reach? |
|---|---|---|---|
| Solid polyethylene | 0.66 | 7.02 m | No. Use 3λ/4 (21.05 m) |
| Foam | 0.82 | 8.72 m | Not with elevated radials. Use 3λ/4 (26.15 m) |

The excess is coiled loosely, away from the bases. The Designer tells you which one you need for your geometry.

## Why 75 Ω

Each hybrid output is a 50 Ω port feeding two verticals in parallel. For the hybrid to work properly, each of those two branches must present about 100 Ω.

A λ/4 line transforms impedances:

\[
Z_{\text{in}} = \frac{Z_0^{\,2}}{Z_{\text{load}}}
\]

| Line | 50 Ω vertical seen from the box | Two in parallel | For a 50 Ω port |
|---|---|---|---|
| 50 Ω | 50 Ω | 25 Ω | Poor |
| 75 Ω | 112 Ω | 56 Ω | Good |

The ideal value would be 70.7 Ω, and 75 Ω is the nearest commercial cable. The effect in wasted power is shown in [Phasing systems](sistemas-de-enfase.md): 14 % to 24 % with 50 Ω against 0.2 % to 1.4 % with 75 Ω.

If your verticals do not measure 50 Ω, the sum changes. The Designer redoes it with the measured resistance.

## Do not trust the table

Catalogue velocity factor is nominal. It varies between batches of the same cable, and in foam cables it can be off by several points. A 3 % error in VF is 26 cm on the example line, about 3 electrical degrees.

**Lines are cut by measurement, not by tape.**

## How to cut a λ/4 line

A λ/4 line with its far end **open** looks like a short circuit from the other end. The analyzer shows R near zero and X = 0.

1. Cut the cable 5 % longer than calculated.
2. Fit the connector on one end and leave the other open, with braid and centre apart.
3. Connect to the analyzer and find the lowest frequency where X = 0 with minimum R. It will be below the design frequency.
4. Trim a little at a time at the open end and measure again, until that frequency is the design frequency.
5. Fit the final connector, which adds a little length. Allow for it in the last cut.

For 3λ/4 the procedure is identical, looking for the **second** point of X = 0 with minimum R, which appears at three times the frequency of the first. Confirm with the first, which must fall at one third of the design frequency.

## All four alike

More important than hitting the exact frequency is that the four lines resonate **at the same one**. As a working value, within 10 to 20 kHz of each other on 40 m.

- Cut all four from the same reel.
- Use the same connectors, fitted the same way.
- Label each one and note its frequency.

## Voltage and power

The lines run with SWR, so voltage is higher than on a matched line. In the 1500 W example the Designer computes 237 V RMS at most, well within what RG-11 withstands. At high power the Designer checks the margin of the chosen cable.

<div class="resumen" markdown>

**Take-aways**

- Lines to the elements are λ/4 or 3λ/4 electrical.
- With a hybrid and 50 Ω verticals, 75 Ω lines.
- Cut them with the analyzer, far end open.
- All four identical, from the same reel.

</div>
