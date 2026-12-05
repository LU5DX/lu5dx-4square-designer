# How a vertical works

A quarter-wave vertical is the simplest low-band antenna there is: one vertical conductor and something below it acting as the "other half". Everything else in this guide rests on this piece, because a 4 Square is just four of them working as a team.

## The antenna and its image

A dipole has two halves. A λ/4 vertical has one, and the other is supplied by what lies underneath: the ground and the radials. Electrically, the vertical behaves as if a mirrored copy of itself were buried below it.

<figure markdown>
  ![Quarter-wave vertical with its image, current and voltage](../assets/vertical-imagen_en.svg)
  <figcaption>Current is highest at the base and zero at the tip. Voltage does the opposite.</figcaption>
</figure>

Two practical consequences follow from the figure:

- **The base is where it all happens.** Current peaks there, so a poor connection, a loose radial or lossy soil cost the most at exactly that point.
- **The tip carries high voltage.** At power there are thousands of volts at the top: the upper insulators and the clearance to branches and guys matter.

## How long it is

Wavelength comes from frequency:

\[
\lambda\,[\text{m}] = \frac{299.8}{f\,[\text{MHz}]}
\]

A quarter wave is one fourth of that, and the real element ends up a little shorter because the conductor has thickness and the tip has an "end effect". The shortening runs between 3 % and 5 %.

!!! example "Example: 7.050 MHz"
    λ = 299.8 / 7.05 = **42.52 m** (139 ft 6 in)

    λ/4 = 42.52 / 4 = **10.63 m** (34 ft 11 in)

    Real element with 5 % shortening: 10.63 × 0.95 = **10.10 m** (33 ft 2 in)

    That figure is for cutting material with some margin. The final length is set by measurement, as explained in [Measuring and tuning a vertical](medir.md).

## What the analyzer reads at the base

With the vertical at resonance, the analyzer shows a pure resistance. That resistance is the sum of two very different things:

- **Radiation resistance.** It stands for the energy that leaves as signal. For an ideal λ/4 vertical it is about 36 Ω.
- **Loss resistance.** It stands for the energy turned into heat, nearly all of it in the soil close to the base.

The analyzer cannot tell them apart: it shows the total. Efficiency is the useful part divided by the total:

\[
\text{efficiency} = \frac{R_{\text{radiation}}}{R_{\text{radiation}} + R_{\text{loss}}}
\]

<figure markdown>
  ![Bars showing radiation and loss resistance in three cases](../assets/resistencia-eficiencia_en.svg)
  <figcaption>Three verticals with the same radiation resistance and different loss.</figcaption>
</figure>

!!! warning "Low SWR is not the same as a good antenna"
    The middle case in the figure reads 50 Ω and 1:1 SWR on coax, yet it loses 1.4 dB. The bottom one also has acceptable SWR and puts half the power into the ground. A dummy load has perfect SWR and radiates nothing.

    The opposite also happens: there are ways to reach 50 Ω without adding loss, covered in the [Radials](radiales.md) chapter.

To convert efficiency into decibels:

\[
\text{loss}\,[\text{dB}] = 10 \cdot \log_{10}(\text{efficiency})
\]

With 36 Ω of radiation and 14 Ω of loss: 36 / 50 = 0.72, and 10 · log(0.72) = **−1.4 dB**.

## Where it radiates

Seen from above, a vertical radiates equally in every direction. Seen from the side, the shape depends on the ground.

<figure markdown>
  ![Elevation patterns of a vertical over four ground types](../assets/elevacion-suelos_en.svg)
  <figcaption>The same antenna, with the same elevated radials, over four grounds. Computed with NEC-2 at 7.05 MHz.</figcaption>
</figure>

Over perfect ground, which does not exist, peak radiation grazes the horizon. Salt water comes close to that. Over land the peak rises to between 18° and 26°, depending on ground quality, and the signal at very low angles weakens.

It helps to separate two "grounds" that are often confused:

| | Near ground | Far ground |
|---|---|---|
| Where it is | Under the antenna, out to half a wavelength | From one to many wavelengths away |
| What it sets | Efficiency: how much power turns into heat | Take-off angle: how high the signal leaves |
| Can it be improved | Yes, with radials | No, short of moving the antenna |

Radials fix the near ground. No radial system changes the soil 200 metres away, which is why a vertical at the seashore beats the same vertical inland even when both are equally well built.

<div class="resumen" markdown>

**Take-aways**

- A vertical needs an "other half": the ground and the radials.
- Current peaks at the base, and that is where efficiency is won or lost.
- Measured resistance is radiation plus loss, and the analyzer cannot split them.
- Low SWR does not guarantee efficiency.
- Radials improve efficiency. Take-off angle is set by the distant terrain.

</div>

Next: [Radials](radiales.md), on how to lower loss and how to reach 50 Ω with "good ohms".
