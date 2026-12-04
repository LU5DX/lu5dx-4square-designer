# Step-by-step tuning

Order matters. Each step assumes the one before it is right, and skipping one leads to chasing problems that actually lie further back.

## What is computed and what is adjusted

| Computed beforehand, in the Designer | Adjusted in the field |
|---|---|
| Side of the square and position of the bases | Final length of each element |
| Approximate length of elements and radials | Final length of elevated radials |
| Hybrid values: inductance and capacitance | Toroid turns, by measurement |
| Approximate line length | Final line length, with the analyzer |
| Components for the power level | Minimum dump-load power |

General rule: **geometry** is computed and respected. **Electrical lengths** are computed as a starting point and finished by measurement.

## Step 1: mark out the ground

1. Drive a stake at the centre.
2. Mark the four corners at the "centre to each vertical" distance the Designer gives.
3. Check the four sides and both diagonals. Sides equal to each other, diagonals equal to each other.
4. Note where each diagonal points using a compass, corrected for magnetic declination.

A tolerance of 5 cm (2 in) on 40 m is enough.

## Step 2: one vertical

Build a single vertical with its radials and leave it resonant and measured, as explained in [Measuring and tuning a vertical](../fundamentos/medir.md). Do not go on until this one is right.

## Step 3: the other three

Copy the first with the same dimensions. Measure each one **with the other three disconnected and floating**. Touch up until all four agree in resonance and resistance.

If one will not match, something in its surroundings is different. Find it now.

## Step 4: the lines

Cut the four lines with the analyzer as in [Coax lines](../arrays/lineas.md). All four at the same frequency.

## Step 5: the box on the bench

Before taking it out to the field:

1. Measure the inductance of each hybrid winding.
2. Put 50 Ω loads on both outputs and on the dump port. The input must show SWR close to 1:1 at the design frequency.
3. At low power, check that both outputs carry the same voltage.
4. Try every controller position and check with a meter which relays close.

## Step 6: everything connected, at low power

With 10 to 50 W:

1. Measure SWR at the box input in every direction. It should be low and similar across the four corner directions, and similar to each other across the four side directions.
2. Read dump-load power in every direction.

!!! tip "What to look for"
    The four corner directions must read **the same as each other**, and so must the four side directions. The array is symmetrical, and if one direction reads differently, the asymmetry points to which vertical or which line has the problem.

## Step 7: find the dump minimum

If dump power is higher than expected in all directions alike, the problem is common: the hybrid's centre frequency or the length of the four lines.

Sweep the frequency and see where the minimum is:

- Minimum **below** the design frequency: the hybrid or the lines are long.
- Minimum **above**: they are short.

## Step 8: confirm the beam exists

1. Tune a steady signal of known direction: a beacon, a broadcast station, a friend a few kilometres away.
2. Turn the knob through all eight positions and note the level at each.
3. The maximum must be in the correct direction and the minimum opposite.

If the maximum shows up 90° or 180° from where it should, two lines are swapped at the box or the orientation was noted wrongly.

Local signals arrive by ground wave at zero elevation, and give front/back figures different from what you see on DX signals. They are good for checking direction, not for measuring the array.

## Step 9: at power

Raise power gradually, watching the load. The ratio of dump power to forward power must hold. If it rises faster than the power, something is heating up or arcing.

## Step 10: keep a record

Write down, for each direction, SWR and dump power, with the date. It is the baseline for maintenance and the starting point for [Faults and diagnosis](fallas.md).

<div class="resumen" markdown>

**Take-aways**

- One vertical right, then four alike, then the lines, then the box.
- Symmetry is the tool: equivalent directions give equivalent readings.
- Minimum dump-load power is the tuning indicator.
- Write everything down when you finish.

</div>
