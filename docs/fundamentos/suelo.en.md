# Ground, take-off angle and terrain

The ground acts on a vertical in two different ways, at two different distances. Confusing them leads to effort spent where it does not pay.

## Two grounds

| | Near ground | Far ground |
|---|---|---|
| Distance | Out to half a wavelength | From one to tens of wavelengths |
| Effect | Loss: power turned into heat | Shapes the vertical pattern |
| Fixed with | Radials | Choice of site |

On 40 m, "far" starts about 40 m from the antenna and runs out to several hundred metres. On 160 m it is kilometres.

## Why the signal does not leave at the horizon

The wave heading for the horizon combines with its reflection from the far ground. Over a perfect conductor they add. Over real soil, at very low angles the reflection arrives nearly out of phase and they subtract. The angle below which the signal drops quickly is called the pseudo-Brewster angle, and it depends on ground quality and frequency.

<figure markdown>
  ![Elevation patterns of a vertical over four ground types](../assets/elevacion-suelos_en.svg)
  <figcaption>λ/4 vertical at 7.05 MHz computed with NEC-2.</figcaption>
</figure>

| Ground | Example | Permittivity | Conductivity | Peak | Angle of peak | Gain at 10° |
|---|---|---|---|---|---|---|
| Salt water | Sea | 81 | 5 S/m | 5.2 dBi | 8° | 5.1 dBi |
| Very good | Fertile plain, rich damp soil | 20 | 30 mS/m | 1.9 dBi | 18° | 1.1 dBi |
| Good | Rolling farmland with rich soil | 14 | 10 mS/m | 0.5 dBi | 20° | −1.0 dBi |
| Average | Farmland with hills, clay soil | 13 | 5 mS/m | 0.1 dBi | 22° | −1.8 dBi |
| Poor | Rocky soil, mountains; dry sand | 13 | 2 mS/m | 0.4 dBi | 22° | −1.8 dBi |
| Very poor | City, industrial area | 5 | 1 mS/m | −0.6 dBi | 26° | −3.5 dBi |

The categories and their values are those of the table in *The ARRL Antenna Book*, used by nearly every modelling program. The "Good" row appears there without a category name. They are typical values, not measured ranges: real soil changes with moisture, depth and frequency.

Three things the table shows:

- Between very poor and very good ground there are 2.5 dB at the peak and **4.6 dB at 10°**, which is where 40 m DX happens.
- Between average and poor there is no practical difference. Conductivity alone matters little at HF.
- Salt water is in another league: 4 dB above the best soil at 10°, and about 10 dB above ordinary land at 5°.

### What permittivity and conductivity are

They are the two numbers that describe a soil electrically.

**Conductivity.** How well the soil conducts current. It depends on moisture and, above all, on dissolved salts. It is measured in siemens per metre (S/m) or thousandths of that (mS/m). The sea conducts a thousand times better than average farmland.

**Permittivity**, or dielectric constant. How much the soil "holds" the electric field, like the insulating material in a capacitor. It is a number with no units, relative to air, which is 1. Dry sand is 3 to 5, damp soil 13 to 20 and water 80. In practice it is a measure of **how much water the soil holds**.

On 160 and 80 m conductivity rules. As frequency rises permittivity weighs more and more, and on 40 m both matter.

You do not need to measure them. Pick the description in the table that most resembles your site. When in doubt, "average" is the usual choice, and the Designer lets you change it to see how much the result moves.

## Which angles are useful

Klaus Solbach, DF6QV, summarises typical DX take-off angles this way in his 4 Square papers:

| Band | Useful DX angles |
|---|---|
| 40 m | 10° to 15° |
| 80 m | 15° to 20° |
| 160 m | 20° to 40° |

A vertical over land peaks between 18° and 26°, so on 80 and 160 m it works close to its best angle. On 40 m it sits a little high, and that is where good terrain shows most.

## The sea

Salt water helps when it is **in the direction of interest and within a few wavelengths**. A beach to the north does nothing for the south. Being 50 m from the shore is very different from being 2 km away.

Fresh water is not salt water. A lake or river conducts little better than damp soil.

How much is lost at each distance from the shore, band by band, and what happens on a bluff, is covered in [The sea and the terrain: advanced analysis](mar.md).

## Slopes and obstacles

- **Terrain falling toward the target:** the pattern tilts down. A gentle slope of a few degrees already helps at low angles.
- **Terrain rising toward the target:** raises the angle and blocks the low angles.
- **Trees:** on the low bands the effect is small, unless they are wet and very close to the element tips.
- **Metal structures, fences and towers** within half a wavelength: they can resonate and distort the pattern. In an array they also matter because they affect some verticals and not others.

## What you can do

1. Choose the site, if you have a choice: as close as possible to salt water, or on terrain that falls toward the important directions.
2. Accept the far ground you were dealt. It cannot be fixed.
3. Put the effort into what you do control: radials for the near ground and four identical verticals.

A 4 Square does not change the take-off angle. It concentrates in azimuth the energy that was already leaving at that angle.

<div class="resumen" markdown>

**Take-aways**

- Near ground is efficiency and is fixed with radials.
- Far ground is take-off angle and cannot be fixed.
- Over land the peak sits between 18° and 26°, depending on ground quality.
- The sea helps if it is close and in the direction that matters.

</div>
