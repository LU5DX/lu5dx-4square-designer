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

| Ground | Permittivity | Conductivity | Peak | Angle of peak |
|---|---|---|---|---|
| Salt water | 81 | 5 S/m | 5.2 dBi | 8° |
| Average | 13 | 5 mS/m | 0.1 dBi | 22° |
| Poor (sand, rock, city) | 5 | 1 mS/m | −0.6 dBi | 26° |

Between average and poor ground the difference is under 1 dB. Between either of them and salt water it is 5 dB at the peak and a good deal more at low angles: at 5° elevation the sea beats land by about 10 dB.

## Which angles are useful

Klaus Solbach, DF6QV, summarises typical DX take-off angles this way in his 4 Square papers:

| Band | Useful DX angles |
|---|---|
| 40 m | 10° to 15° |
| 80 m | 15° to 20° |
| 160 m | 20° to 40° |

A vertical over ordinary soil peaks near 22° to 26°, so on 80 and 160 m it works close to its best angle. On 40 m it sits a little high, and that is where good terrain shows most.

## The sea

Salt water helps when it is **in the direction of interest and within a few wavelengths**. A beach to the north does nothing for the south. Being 50 m from the shore is very different from being 2 km away.

Fresh water is not salt water. A lake or river conducts little better than damp soil.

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
- Over ordinary soil the peak sits between 22° and 26°.
- The sea helps if it is close and in the direction that matters.

</div>
