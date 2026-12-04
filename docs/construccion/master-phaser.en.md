# Two 4 Squares and the Master Phaser

A second 4 Square, placed beside the first and fed in the right phase, turns eight verticals into one larger array.

!!! warning "Unbuilt design"
    The Master Phaser described here is this project's own design, calculated and simulated, which **has not yet been built or measured**. The phasing boxes and controllers of each array are based on proven hardware. Whoever builds it is the first to test it.

## What you gain

| System | Gain over one vertical | Beamwidth |
|---|---|---|
| One 4 Square | 5.3 dB | 102° |
| Two 4 Squares at 0.65 λ | 8.5 dB | 44° |

That is 3 dB more: the same as doubling power, and on receive a beam less than half as wide.

## How far apart

The centre-to-centre spacing that works best lies between **0.5 and 0.7 λ**. Closer, the two arrays couple too much and gain drops. Further, large side lobes appear. The Designer plots gain against spacing and marks the chosen point.

On 40 m, 0.65 λ is 27.6 m (90 ft 8 in) between centres. Adding the radials, the land required is large.

## The principle: each array is independent

Each 4 Square has **its own phasing box and its own controller**, and works complete without the other. The Master Phaser goes on top and does three things:

1. Splits the power into two equal halves.
2. Delays one of the halves by what the chosen direction calls for.
3. Lets you leave either array out.

## The three modes

| Mode | What it does | When to use it |
|---|---|---|
| **A + B** | Both arrays phased | Maximum gain, narrow beam |
| **A only** | All power to array A | Wide beam, or a fault in B |
| **B only** | All power to array B | Wide beam, or a fault in A |

At 44° wide with directions every 45°, the signal dips noticeably between neighbouring directions. When you are not sure where a station is coming from, or need to cover a wide sector, switch to a single array and get the 100° beam back.

## The delays

Which array to delay, and by how much, depends on where you are pointing relative to the line joining the two centres.

For two arrays 0.65 λ apart, side by side east-west:

| Beam direction | Situation | Delay | RG-213 line at 7.05 MHz |
|---|---|---|---|
| North or south | At right angles to the line of centres | 0° | None |
| NE, SE, SW, NW | Oblique | 165° | 12.90 m (42 ft 4 in) |
| East or west | Along the line of centres | 234° | 18.24 m (59 ft 10 in) |

The array that is **further forward** in the beam direction is always the one delayed, to make up for its wave having a head start.

That is two delay lines, plus relays that choose which is inserted and in which of the two branches. The perpendicular directions use none.

## How the Master Phaser knows where to point

It has no direction knob of its own. It reads the direction lines of both controllers and picks the delay by itself. The only knob is **mode**.

If the two direction knobs disagree, a warning LED lights. In that case the Master Phaser uses the direction it receives, but the arrays point to different places and the result is not what you expect.

## Power split

The two phasing boxes are 50 Ω loads. Two in parallel give 25 Ω. A 2:1 autotransformer on a mix 61 ferrite toroid brings them back to 50 Ω for the transmitter. In single-array modes a relay bypasses the transformer.

## Under a fault

At rest, with no relay energised, the Master Phaser sits in **A only**. If power or the control cable is lost, the transmitter still sees a complete 4 Square.

If one controller fails, switch to the other array's mode and carry on.

Since either array can receive all the power, each phasing box is sized for full power.

## The circuit

The RF circuit, the relay table per direction and the control circuit are drawn in the Designer, in the Master Phaser section, and change on screen as you choose mode and direction.

<div class="resumen" markdown>

**Take-aways**

- Two well-spaced 4 Squares give 3 dB more and half the beamwidth.
- Each array is complete and independent.
- The Master Phaser splits, delays and lets you choose A + B, A only or B only.
- At rest it falls back to a single array.
- It is a design not yet tested.

</div>
