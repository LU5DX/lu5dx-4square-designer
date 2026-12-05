# Radials

Radials are the half of the antenna you do not see. Their job is to give the base current a return path through copper, so it does not have to return through the soil, which is a poor conductor and turns power into heat.

There are three ways to lay them, each with its own rules.

<figure markdown>
  ![Radials on the ground, elevated level and elevated sloping](../assets/tipos-de-radiales_en.svg)
  <figcaption>Resistance values are from NEC-2 with four radials at 7.05 MHz.</figcaption>
</figure>

## Radials on the ground

Lying on the grass or buried a few centimetres. The soil detunes them completely, so **they are not resonant and their length is not critical**. What counts is how many.

| Count | What to expect |
|---|---|
| 4 to 8 | Works, with noticeable loss. Acceptable only as a starting point |
| 16 | Reasonable minimum |
| 30 to 60 | A good system. Beyond this each radial adds little |
| 120 | Broadcast standard. Not a requirement for an amateur station |

Two rules for spending your wire:

- **Many short ones beat a few long ones.** For a fixed amount of wire, make more radials. With 16 radials there is no point going past λ/8 each, and only with 60 or more is the full λ/4 put to use.
- **The wire can be thin.** Base current is shared among all of them. With 30 radials, each carries one thirtieth.

## Elevated radials

Strung in the air, insulated from the soil. Here the rules flip: **they are few, they are resonant and their length matters**.

- **Count:** four are enough, and eight are more forgiving.
- **Length:** start from the radiator length plus 5 %.
- **Height:** the higher, the lower the loss. With 2 to 3 m on 40 m and 3 to 5 m on 80 m you are in good shape.
- **Symmetry:** all identical and evenly spread around the base.

!!! example "Example: 7.050 MHz"
    Radiator: 10.10 m (33 ft 2 in)

    Radials: 10.10 × 1.05 = **10.60 m** (34 ft 9 in) each

    Fine adjustment is done by trimming all of them equally, never just one.

Rudy Severns, N6LF, measured real systems for years and published the results in QEX. Two of his conclusions matter here. First, four elevated radials a little over a metre up performed in his tests like roughly 64 radials on the ground. Second, the flip side: with only four, the system is sensitive to small differences between one radial and the next, and one odd radial unbalances the currents and distorts the pattern. More radials reduce that sensitivity.

!!! warning "Very low elevated radials"
    Below one metre on 40 m (about 0.02 λ), part of the current flows through the soil again and loss rises. NEC-2 underestimates this effect, so for very low radials trust the analyzer over the model. See [Modelling with NEC-2](../referencia/nec.md).

## Good ohms and bad ohms

A vertical with level elevated radials shows a low base resistance. This table comes from NEC-2 for a 40 m vertical (7.05 MHz) with four level radials over average ground. The column in λ lets you carry the heights over to another band:

| Radial height | In wavelengths | Base R | Gain at 22° |
|---|---|---|---|
| 6.0 m (20 ft) | 0.14 λ | 22 Ω | 0.10 dBi |
| 3.0 m (10 ft) | 0.07 λ | 27 Ω | 0.09 dBi |
| 1.5 m (5 ft) | 0.035 λ | 31 Ω | −0.07 dBi |
| 0.7 m (2 ft 4 in) | 0.016 λ | 34 Ω | −0.25 dBi |

As the radials come down, resistance goes up and gain goes down. Those added ohms are **bad ohms**: ground loss.

Now the same 40 m antenna, with its base at 6 m (0.14 λ) and the radials sloping down from the base:

| Slope | Base R | Gain at 22° |
|---|---|---|
| 0° (level) | 22 Ω | 0.10 dBi |
| 10° | 32 Ω | 0.15 dBi |
| 20° | 44 Ω | 0.16 dBi |
| 30° | 58 Ω | 0.14 dBi |

Resistance rises about 5 Ω for every 5° of slope and gain does not move. These are **good ohms**: radiation resistance. The antenna starts to resemble a vertical dipole, which has a higher resistance without losing anything.

That gives this guide's practical rule:

!!! tip "How to get to 50 Ω"
    First bring loss down as far as you can: high, symmetrical radials in sufficient number. Then, if resistance is still below 50 Ω, raise it with slope. A slope of 20° to 25° takes a vertical with high radials into the 50 Ω region.

    Reaching 50 Ω through loss also gives 1:1 SWR, but you pay for it in signal.

The analyzer cannot say how many of the ohms it reads are good and how many are bad. As a real example, an 80 m vertical at LU5DX with four low radials reads 49 Ω, while NEC-2 predicts considerably less for that geometry. Much of the difference is loss the model does not see. Telling one from the other takes a comparison against a known geometry or a field-strength measurement.

## In a 4 Square: radials on the ground

The four verticals are λ/4 apart, so the radials of one meet those of its neighbour halfway. Since ground radials are not resonant, the meeting is not a problem here, and there is a tidy way to handle it.

**The "more and shorter" rule still holds, and in an array it almost enforces itself.** Toward the neighbours, each radial can be at most half the spacing, that is λ/8. What adds up is laying many.

**Crossing or touching does no harm.** Two bare radials touching on the ground end up bonded, and that is harmless. What contributes nothing is the stretch of radial that carries on into the other vertical's ground: there is copper there already.

**The classic solution is a bus wire.** Run a wire along the midline between each pair of neighbouring verticals, and cut the radials from both sides there and solder them to it. You end up with two bus wires forming a cross through the centre of the square, and four more outside if you want to close the perimeter. Outward from the square, radials keep their full length.

Advantages: it saves wire, the four verticals get an identical ground system, which is what the array needs, and there are no loose crossings.

### Coax and radials

- **Radials passing over the coax:** no noticeable effect. Coax lying on the ground or buried, crossed by radials, is not a concern.
- **Coax running alongside a radial, on the ground:** not a problem either. The braid behaves as one more radial.
- **What does matter** is keeping RF current on the braid from travelling to the box or the shack. A common-mode choke at each base, on the line side, takes care of it.
- **With elevated radials it is different:** the coax drops straight down from the base to the ground and continues along the ground. Do not string it in the air parallel to a radial, because it couples to it and unbalances the system. The choke at the base is mandatory here.

## In a 4 Square: elevated radials that cross

With elevated radials the situation is the opposite, because they are resonant. Those of one vertical reach into its neighbour's space, and two resonant radials crossing almost in contact couple to each other. The pattern distorts in ways that are hard to diagnose.

- Keep crossings **50 cm (20 in) or more** apart vertically, by alternating base heights or using different slopes.
- Do not bond radials of different verticals together.
- Keep the same arrangement on all four verticals: what matters in an array is that the four are alike.

<div class="resumen" markdown>

**Take-aways**

- On the ground: many, length not critical. Sixteen at least, 30 to 60 is good.
- Elevated: few, resonant, identical and as high as you can.
- Resistance alone does not tell you whether the antenna is efficient.
- Slope raises resistance without adding loss.
- In an array with ground radials, the radials of neighbouring verticals join at a bus wire.
- In an array with elevated radials, crossings stay half a metre or more apart.
- A common-mode choke at each base.

</div>

Next: [Measuring and tuning a vertical](medir.md).
