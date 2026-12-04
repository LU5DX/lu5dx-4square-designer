# The 4 Square

A 4 Square is four identical verticals at the corners of a square, fed with currents of equal strength and different phase. By changing which vertical gets which phase, the beam points elsewhere with nothing moving: the only moving parts are relays.

## Geometry

The side of the square is a quarter wave in free space, with no shortening.

!!! example "Example: 7.050 MHz"
    Side = 299.8 / 7.05 / 4 = **10.63 m** (34 ft 11 in)

    Diagonal = 10.63 × 1.414 = **15.03 m** (49 ft 4 in)

    Centre to each vertical = 15.03 / 2 = **7.52 m** (24 ft 8 in)

    That last figure sets the minimum length of the coax lines running from each vertical to the phasing box at the centre.

To check the square is true, measure both diagonals: they must be equal.

## The phases

<figure markdown>
  ![Phases of the four verticals for firing through a corner and through a side](../assets/fases-4-square_en.svg)
  <figcaption>The two ways of feeding the square. The minus sign means lag.</figcaption>
</figure>

**Through a corner**, the classic mode: the rear vertical is at 0°, the two middle ones lag 90° and the front one lags 180°. The beam leaves through the corner of the vertical that lags the most.

**Through a side**, the mode described by K3LC: the two rear ones at 0° and the two front ones at −90°. The beam leaves at right angles to one side of the square.

Four corners and four sides give **eight directions 45° apart**.

## Why a beam forms

Each vertical radiates equally all round. What changes with direction is how the four waves arrive at a distant point: if they arrive "in step" they add, and if they arrive out of step they cancel.

Two things delay a wave: the phase the vertical is fed with and the distance the wave travels. Travelling the full diagonal, 0.354 λ, is worth 127° of delay.

Taking the corner mode:

- **Forward.** The rear vertical's wave leaves first but has to cross the whole square, arriving 127° late. The front one travels nothing but was fed 180° late. The middle ones end up at 154°. All four arrive with similar delays, between 127° and 180°, and add almost fully.
- **Backward.** Now the two delays pile up instead of offsetting each other. The front one arrives at 180° + 127° = 307°, the middle ones at 154° and the rear one at 0°. They are spread around the circle and cancel each other.

Doing the sum with those angles gives **3.8 forward against 0.2 backward**, out of a possible 4. That 18-to-1 voltage ratio is where a front/back above 20 dB comes from.

## The numbers

<figure markdown>
  ![Calculated azimuth patterns of one vertical, a 4 Square in both modes and two phased 4 Squares](../assets/diagramas-calculados_en.svg)
  <figcaption>All rotated so the beam points north. Computed with the Designer's model at 20° elevation.</figcaption>
</figure>

With ideal currents, meaning exactly equal and exactly in phase:

| Mode | Gain over one vertical | Front/back | Beamwidth |
|---|---|---|---|
| Through a corner | 5.4 dB | 23 dB | 100° |
| Through a side | 4.5 dB | 26 dB | 128° |

With a real quadrature hybrid, which is what most phasing boxes have inside:

| Mode | Gain over one vertical | Front/back | Beamwidth |
|---|---|---|---|
| Through a corner | 5.3 dB | 15 dB | 102° |
| Through a side | 4.8 dB | 10 dB | 112° |

Gain barely changes. Front/back is what suffers, because cancelling demands a precision that adding does not. Why this happens and what can be done about it is covered in [Phasing systems](sistemas-de-enfase.md).

!!! info "How to read these values"
    Gain is referred to **one of the four verticals alone, with the same radials over the same ground**. It is neither dBi nor dBd. It answers the practical question: how much better the signal is than with a single vertical at that site.

### How much is 5.4 dB

It multiplies power by 3.5 in the chosen direction. A 1000 W station on a 4 Square is heard like a 3500 W station on a single vertical.

On receive the benefit is usually larger than on transmit. On the low bands the limit is noise and signals arriving from other directions, and knocking 15 to 20 dB off whatever comes from the back and sides improves signal-to-noise ratio well beyond what 5 dB of gain suggests.

### What a 4 Square does not do

- **It does not lower the take-off angle.** That stays as it is for a vertical over that terrain. The array concentrates energy in azimuth.
- **It does not fix lossy verticals.** If each vertical loses 3 dB in the ground, so does the whole array.
- **It does not forgive differences.** Phasing assumes four identical verticals. One odd vertical ruins front/back before it touches gain.

## Eight directions with wide beams

The beam is 100° to 128° wide and directions are 45° apart, so neighbouring beams overlap comfortably. In the worst case, halfway between two directions, less than 1 dB is lost. There are no gaps.

## Two 4 Squares

Two identical arrays spaced between half and one wavelength, fed with the delay each direction calls for, add another 3 dB and narrow the beam to less than half:

| System | Gain over one vertical | Beamwidth |
|---|---|---|
| One 4 Square | 5.3 dB | 102° |
| Two 4 Squares at 0.65 λ | 8.5 dB | 44° |

The narrow beam has a cost: at 44° wide with directions every 45°, a noticeable dip does appear between neighbouring directions. That is why being able to fall back to a single array is useful when you need wider coverage. The [Master Phaser](../construccion/master-phaser.md) takes care of that.

<div class="resumen" markdown>

**Take-aways**

- Four identical verticals, λ/4 sides, equal currents and phases of 0°, −90° and −180°.
- The beam forms because phase and distance offset each other forward and pile up backward.
- About 5 dB over one vertical and 15 to 23 dB front/back, depending on the phasing system.
- Eight directions with no gaps.
- The array is only as good as the match between its four verticals.

</div>

Every value on this page can be recomputed for another band, other radials and other coax in the [Designer](../herramienta.md).
