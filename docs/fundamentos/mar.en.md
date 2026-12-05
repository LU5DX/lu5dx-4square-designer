# The sea and the terrain: advanced analysis

This chapter goes one step beyond [Ground, take-off angle and terrain](suelo.md). It answers three specific questions: how far the ground zone that forms the signal reaches, how much is lost by moving away from the shore, and what changes if the land falls toward the sea. At the end there is a method for analysing a real site.

!!! warning "How firm these numbers are"
    The tables in this chapter are **estimates** from a simplified model: flat or uniformly sloping ground, a straight shoreline, no diffraction or roughness. They are good for comparing sites and setting priorities. They do not replace a measurement, and they have not been verified in the field. The script that computes them is in the repository's `tools` folder (`sea_tables.py`).

## The zone where the reflection forms

The signal leaving toward the horizon is the sum of the direct wave and its reflection from the ground. That reflection does not happen at a point: it builds up along a strip of ground that starts at the antenna and runs away from it. This is called the Fresnel zone.

<figure markdown>
  ![Geometry of the reflection over flat ground and over a bluff down to the sea](../assets/mar-geometria_en.svg)
  <figcaption>Top, flat ground with the sea at a distance D. Bottom, the antenna on a bluff.</figcaption>
</figure>

The key point is that **the length of that strip depends on the take-off angle**. For high angles it is short. For low angles it is very long.

A practical measure is the distance within which **half the effect** forms:

\[
D_{1/2} \approx \frac{\lambda}{8\,(1 - \cos\psi)}
\]

where ψ is the take-off angle.

!!! example "Example: 40 m, 10° angle"
    1 − cos 10° = 0.0152

    D = 42.5 / (8 × 0.0152) = **350 m** (1150 ft)

    The ground out to about 350 m from the antenna decides half of what happens at 10°. The rest is decided further out.

| Take-off angle | In wavelengths | 160 m | 80 m | 40 m |
|---|---|---|---|---|
| 30° | 0.9 λ | 165 m | 75 m | 35 m |
| 20° | 2.1 λ | 375 m | 175 m | 75 m |
| 15° | 3.7 λ | 670 m | 315 m | 140 m |
| 10° | 8.5 λ | 1.5 km | 745 m | 335 m |
| 5° | 40 λ | 6.5 km | 3.4 km | 1.6 km |

Two readings of this table:

- **Low angles "look" far.** For 5° on 80 m the ground matters out to several kilometres.
- **In metres, the lower bands look further.** The same beach 500 m away helps more on 160 m than on 40 m.

Radials cover a tiny fraction of these distances. That is why they do not change the take-off angle.

## Flat ground: how much is lost by moving away from the sea

With the antenna over average land and the sea at a distance D, the reflection strip is shared: the near part falls on land and the rest on water. The lower the angle, the more of it falls on water.

The tables show **how many dB are gained over the same antenna inland**, at each band's typical DX angles.

### 40 m

| Angle | At the shore | At 100 m | At 200 m | At 500 m | At 1 km |
|---|---|---|---|---|---|
| 5° | 10.5 dB | 9.4 dB | 9.0 dB | 8.1 dB | 6.8 dB |
| 10° | 6.9 dB | 5.3 dB | 4.5 dB | 2.0 dB | ≈ 0 |
| 15° | 5.2 dB | 3.1 dB | 1.6 dB | ≈ 0 | ≈ 0 |
| 20° | 4.2 dB | 1.5 dB | ≈ 0 | ≈ 0 | ≈ 0 |

### 80 m

| Angle | At the shore | At 100 m | At 200 m | At 500 m | At 1 km |
|---|---|---|---|---|---|
| 5° | 9.2 dB | 8.6 dB | 8.3 dB | 7.8 dB | 7.2 dB |
| 10° | 5.8 dB | 5.0 dB | 4.6 dB | 3.7 dB | 2.0 dB |
| 15° | 4.3 dB | 3.3 dB | 2.7 dB | 1.0 dB | ≈ 0 |
| 20° | 3.4 dB | 2.3 dB | 1.4 dB | ≈ 0 | ≈ 0 |

### 160 m

| Angle | At the shore | At 100 m | At 200 m | At 500 m | At 1 km |
|---|---|---|---|---|---|
| 10° | 4.5 dB | 4.1 dB | 3.9 dB | 3.5 dB | 2.9 dB |
| 15° | 3.2 dB | 2.8 dB | 2.6 dB | 2.0 dB | 0.8 dB |
| 20° | 2.5 dB | 2.1 dB | 1.8 dB | 0.8 dB | ≈ 0 |
| 30° | 1.8 dB | 1.2 dB | 0.7 dB | ≈ 0 | ≈ 0 |

Where it says "≈ 0", the model swings a dB or two up and down. In practice read it as "no advantage".

What the tables say:

- **On 40 m, for DX at 10° to 15°,** being 100 m from the shore keeps most of the advantage. At 500 m little is left.
- **On 80 m, for 15° to 20°,** more than half is kept out to 200 m.
- **On 160 m, where you work at 20° or more,** the sea advantage is smaller to begin with, 2 to 3 dB, and at 500 m it is almost gone.
- **Very low angles,** around 5°, keep the advantage at a kilometre or more on every band.

These tables speak only of take-off angle. **Efficiency** is a separate matter: Rudy Severns, N6LF, points out that most ground loss is concentrated within half a wavelength of the base, while the far pattern is set by the ground out to many wavelengths. Putting the bases in the water or the salt marsh fixes the first. The second depends only on the site.

And it holds only for the direction where the sea is. A vertical with the sea to the north gains nothing to the south.

## Ground falling toward the sea

A bluff or a hillside changes two different things.

### Effect 1: slope tilts the pattern

Over ground falling at a slope α, the whole pattern tilts down by that same angle. What left at 15° over flat ground now leaves at 15° − α.

For a 40 m vertical over average ground:

| True angle | Flat ground | 5° slope | 10° slope |
|---|---|---|---|
| 5° | −5.6 dBi | −1.8 dBi (+3.8 dB) | −0.4 dBi (+5.2 dB) |
| 10° | −1.8 dBi | −0.4 dBi (+1.4 dB) | 0.1 dBi (+1.9 dB) |
| 15° | −0.4 dBi | 0.1 dBi (+0.5 dB) | 0.0 dBi (+0.4 dB) |

A gentle slope already gives several dB at low angles, **with no sea at all**. For it to work, the slope must hold along the reflection strip, entering the first table with the angle ψ + α. For a true 10° and a 5° slope you enter with 15°: on 40 m that takes about 140 m of hillside.

### Effect 2: height lets you see the sea from further away

This is the answer to whether the zone can be extended. Yes: when the antenna is at a height H above sea level, the reflection on the water lands at a distance

\[
d = \frac{H}{\tan\psi}
\]

| Height above the sea | 5° | 10° | 15° | 20° |
|---|---|---|---|---|
| 10 m (33 ft) | 115 m | 57 m | 37 m | 27 m |
| 30 m (100 ft) | 345 m | 170 m | 110 m | 82 m |
| 60 m (200 ft) | 685 m | 340 m | 225 m | 165 m |
| 100 m (330 ft) | 1.1 km | 565 m | 375 m | 275 m |

If the shore is **closer** than that distance and nothing blocks the view, the reflection for that angle happens on the sea even though the antenna is inland. An antenna 60 m up and 300 m from the shore uses the sea at 10° almost as if it were on the beach.

### The cost of height: nulls

Height is not free. The direct wave and the one reflected from the sea travel different paths, and at certain angles they arrive out of phase. The first null appears at

\[
\sin\psi = \frac{\lambda}{4H}
\]

| Height above the sea | 160 m | 80 m | 40 m |
|---|---|---|---|
| 10 m | no null | no null | no null |
| 20 m | no null | no null | 32° |
| 30 m | no null | 45° | 21° |
| 60 m | 43° | 21° | 10° |
| 100 m | 24° | 12° | 6° |

Below λ/4 of height there is no null. Higher up, the null moves down and can land right where you work: a 40 m vertical at the edge of a 60 m cliff has a null near 10°.

This applies to an antenna **at the edge**, with the sea directly below. If the antenna is set back from the edge, mid angles reflect from land and the null fills in. That is the most favourable case: low angles reflect from the sea and mid angles from the hillside.

### In short, by type of site

| Site | What to expect |
|---|---|
| On the beach, at sea level | The best case. The full advantage at every angle |
| Flat, 100 to 200 m from the shore | Most of it kept on 80 and 160 m, more than half on 40 m |
| Flat, 1 km or more | Only the very low angles remain |
| Gentle hillside falling to the sea, antenna on top | Very good: the slope adds and the sea is seen from far away |
| Edge of a high cliff | Excellent at very low angles, with a risk of nulls at mid angles on 40 m |
| Ground rising toward the target | Poor, sea or no sea |

## How to analyse a real site

### What HFTA does and does not do

HFTA, by Dean Straw N6BV, is the reference program for analysing terrain effects, and it comes with *The ARRL Antenna Book*. It computes the vertical pattern over the real terrain profile, with reflections and diffraction.

It has a limit that matters here: **HFTA works only with horizontal polarization**. It is good for Yagis and dipoles. It does not compute verticals.

So for a 4 Square there is no equivalent program within an amateur's reach. What you can do is use the same tools to get the **terrain profile** and read it with this chapter's tables. And if the site also has horizontal antennas, HFTA analyses them with those same profiles.

### Step 1: get the profile

Terrain height data for nearly the whole world is public. It comes from the SRTM mission, a radar flown on the Space Shuttle in 2000 by NASA and the US defence geospatial agency. Resolution is about 30 m.

There are three ways to use it, from simplest to most complete:

1. **Google Earth Pro**, free. With the path tool, draw a line from the antenna in the direction of interest, about 5 km long, then right-click and choose "Show Elevation Profile".
2. **K6TU's service** (k6tu.net), which automatically generates profiles in HFTA format for every direction from the coordinates.
3. **The raw SRTM files**, for those who want to process them themselves.

Get a profile for each important direction. For a 4 Square, all eight.

### Step 2: read three figures from each profile

| Figure | How to get it |
|---|---|
| **D**: distance to the shore | Where the profile reaches zero height and stays there |
| **H**: antenna height above the sea | The height of the first point of the profile |
| **α**: average slope | Height difference divided by distance, over the stretch the first table gives for the angle of interest |

To turn slope into degrees: a 9 m drop per 100 m is 5°, and 18 m per 100 m is 10°.

Also check whether **something blocks the view**: a hill between the antenna and the target. An obstacle subtending 5° as seen from the antenna blocks everything leaving below 5°.

### Step 3: apply the tables

1. Choose the band's working angle: 10° to 15° on 40 m, 15° to 20° on 80 m, 20° or more on 160 m.
2. If the ground is flat to the sea: distance-to-shore table.
3. If there is slope: add the gain from the slope table.
4. If there is height: check the H / tan ψ table to see whether the reflection lands on water, and check the null table.
5. Repeat for each direction and compare.

### Step 4: compare sites, do not predict values

The result is for deciding **where** to put the array within a property, or for choosing between two sites. Differences of 3 dB or more between two options are reliable as a trend. Differences of 1 dB mean nothing with this method.

<div class="resumen" markdown>

**Take-aways**

- The reflection forms along a strip that for low angles is tens of wavelengths long.
- Over flat ground, the sea advantage at 10° to 15° is kept out to about 100 to 300 m from the shore, depending on band.
- A slope toward the target adds several dB at low angles, sea or no sea.
- Height above the sea lets you use it from further away, and too much height can bring nulls.
- HFTA does not compute verticals. The terrain profile plus these tables let you compare sites.

</div>
