# Measuring and tuning a vertical

Before thinking about an array, get **one** vertical properly measured. The procedure is always the same and is then repeated identically on the other three.

## What you need

- An antenna analyzer or NanoVNA that shows **R and X separately**. An SWR meter alone is not enough.
- A short coax jumper, 30 cm (1 ft) or less, to connect the analyzer right at the base.
- A tape measure, and a worksheet to write things down.

!!! warning "Measure at the base"
    A long coax between antenna and analyzer transforms the impedance, and what you read is no longer what is at the base. If you must measure from a distance, use an exact electrical half-wave line, which repeats the impedance unchanged.

## Step 1: isolate the vertical

In an array, the other three verticals must be **disconnected at the base, centre conductor floating**. A neighbouring vertical connected to its line behaves as a parasitic element and spoils the measurement.

## Step 2: find resonance

Sweep the band and find the frequency where **X = 0**. That is resonance, whether or not it coincides with minimum SWR.

| Where it resonates | What it means | What to do |
|---|---|---|
| Below the design frequency | The element is long | Shorten |
| Above | The element is short | Lengthen |

The correction is a simple proportion:

\[
\Delta L = L \cdot \frac{\Delta f}{f}
\]

!!! example "Example"
    Element of 10.10 m, design at 7.050 MHz, measured resonance at 6.950 MHz.

    ΔL = 10.10 × (0.100 / 7.05) = **0.14 m** (5.5 in)

    Shorten by 14 cm. Cut half of that, measure again and finish in small steps.

With elevated radials, resonance depends on the element **and** the radials. The order is: radials at their calculated length and all equal, then adjust the element. If the radials need trimming, trim all of them equally.

## Step 3: read the resistance

With X = 0, write down R.

| Measured R | Reading |
|---|---|
| 45 to 55 Ω | Ready for the array, no matching |
| 30 to 45 Ω | Works. With elevated radials it can be raised with slope |
| Below 30 Ω | High, level elevated radials. Add slope |
| Above 60 Ω | Suspect loss: too few radials, very low radials, poor connections |

How to interpret those ohms is covered in [Radials](radiales.md).

## Step 4: decide whether to match

For a single vertical fed with 50 Ω coax:

| Situation | Solution | Comment |
|---|---|---|
| R between 35 and 70 Ω | Nothing | SWR below 1.5:1 |
| Low R, elevated radials | Slope the radials | Adds no components and no loss |
| R of 20 to 30 Ω | 2:1 or 1.5:1 unun | Broadband, one component |
| Anything else | L network of coil and capacitor | Exact match, narrower band |

In a 4 Square the criterion changes: **you do not match each vertical on its own**. What matters is that all four measure the same, and the phasing system is computed for that value. The Designer has a field for the measured resistance.

## Step 5: repeat on the other three

The four verticals must end up alike. As working values:

- Resonance within **20 kHz** between highest and lowest on 40 m, and proportionally less on 80 and 160 m.
- Resistance within **2 to 3 Ω**.

If one stands apart, find the cause before going on: a shorter radial, a connection, a metal object nearby.

## Worksheet

| Vertical | Element length | Radial length | Resonant f | R | Notes |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

This worksheet is also your maintenance reference: when something acts up a year from now, measure again and compare.

<div class="resumen" markdown>

**Take-aways**

- Measure at the base, with R and X separately.
- The other verticals disconnected and floating.
- Resonance first (X = 0), then resistance.
- In an array, four alike matters more than the exact value.
- Write everything down.

</div>
