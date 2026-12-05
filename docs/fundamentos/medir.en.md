# Measuring and tuning a vertical

Before thinking about an array, get **one** vertical properly measured. The procedure is always the same and is then repeated identically on the other three.

## What you need

- An antenna analyzer or NanoVNA that shows **R and X separately**. An SWR meter alone is not enough.
- A short coax jumper, 30 cm (1 ft) or less, to connect the analyzer right at the base.
- A tape measure, and a worksheet to write things down.

!!! warning "Measure at the base"
    A long coax between antenna and analyzer transforms the impedance, and what you read is no longer what is at the base. If you must measure from a distance, use an exact electrical half-wave line, which repeats the impedance unchanged.

## Step 1: isolate the vertical

In an array you measure one at a time, with **all four verticals already up and every radial installed**. What changes is what is connected at each base:

| | Vertical being measured | The other three |
|---|---|---|
| Radiator | Connected to the analyzer centre pin | **Floating**: connected to nothing, neither the coax nor the radials |
| Radials | Connected to the analyzer shield | Installed and joined together, as they will stay |
| Coax line to the box | Disconnected | Disconnected |

The reason: a λ/4 element connected to nothing at its base cannot resonate in the band and, for the vertical being measured, might as well not be there. Connected to its radials or its line, on the other hand, it behaves as a parasitic element and spoils the reading.

The radials of the other three stay in place because they are part of the final surroundings. If you measured without them, the reading would change once they went in.

### With a common-mode choke at the base

The feed point is usually a commercial choke with an SO-239 connector on the line side. In that case:

- **Vertical being measured:** radiator and radials connected to the choke, as they will stay. The analyzer goes to the SO-239 through a short jumper.
- **The other three:** radials connected to their choke. Radiator floating and coax unplugged from the SO-239.

Measuring at the SO-239 is the right thing: it is the exact point where the λ/4 line plugs in later, so the reading includes the choke just as it will work.

### The person measuring

Your body and the analyzer in your hand are one more conductor near the antenna, and can shift the reading.

- **With ground radials** the effect is negligible.
- **With elevated radials** it can show, especially if you touch a radial or stand near the tips, where voltage is high.
- **The choke helps:** measuring on the line side, the analyzer and whoever holds it are isolated from the radials.

To be sure: crouch, touch neither radials nor radiator, read, step back and read again. If the reading does not change, it is good. If it does, measure from a distance: a NanoVNA calibrated **at the far end** of a cable a few metres long moves the measurement point to the base and keeps the person away.

!!! tip "In practice"
    Make the link between the radiator and the feed point a jumper or connector that is easy to open. It will be opened and closed several times during tuning, and again at every yearly check.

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
