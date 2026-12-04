# Modelling with NEC-2

The Designer computes the array in two independent ways: with formulas, instantly, and with NEC-2, which simulates the antenna conductor by conductor. This page explains what each does and how far to trust it.

## What NEC-2 is

NEC, for *Numerical Electromagnetics Code*, is a program developed at Lawrence Livermore National Laboratory. It divides each conductor into short segments, computes the current in each and from there derives impedances and radiation patterns. Version 2 is in the public domain and underlies nearly every modelling program amateurs use.

The Designer includes **nec2c**, a version of NEC-2 compiled to run inside the browser. There is nothing to install and the calculations run on your own computer.

## What the Designer does with NEC

1. Builds the model: the four verticals, every radial with its height and slope, and the chosen ground.
2. Computes how the four verticals influence each other.
3. Applies the currents delivered by the chosen phasing system.
4. Returns impedances, gain and patterns, and sets them beside those of the quick calculation.

If the two methods agree, the design is consistent. If they differ, the difference usually teaches something.

## Where it is right

- **Pattern shape**: direction, beamwidth, lobes, front/back.
- **Mutual impedances** between verticals.
- **The effect of far ground** on take-off angle.
- **Comparisons**: what happens if you change radial count, height or spacing. Even when the absolute value is off, the trend is reliable.

## Where it is not

**Radials on or in the ground.** NEC-2 cannot model conductors in contact with the earth. For ground radials the Designer estimates loss from a table based on measurements, and that estimate carries uncertainty.

**Very low elevated radials.** Below about one metre, NEC-2 underestimates ground loss. The model predicts lower resistances and higher efficiencies than real ones. Measurements rule.

**Real ground.** The program assumes uniform, flat ground out to infinity. No terrain is like that.

**Surroundings.** Towers, fences, power lines and buildings are not in the model.

**Exact resonance.** The model uses the calculated lengths and does not trim them to resonance as you do in the field. The reactances it shows may differ from measured ones.

## Calibrating with a measurement

For all those reasons, the Designer has a field for the **measured resistance** of a single vertical. With that figure it adds to the model the loss resistance needed to match reality, and recomputes gain, drive impedances and dump power.

That is the recommended use: design with the estimated values, build one vertical, measure it, enter the value and let the rest of the design adjust.

## Reading the results

| Item | What to look at |
|---|---|
| Drive impedances | That they resemble those of the quick calculation |
| Gain | Compare between variants of the same design, not as an absolute value |
| Front/back | Very sensitive to small differences: 15 and 18 dB are, in practice, the same |
| Radiation straight up | If a sizeable vertical lobe appears, radial currents are unbalanced |

That last point is a useful diagnostic. Resonant radials of neighbouring verticals crossing very close together couple, their currents stop cancelling and radiation toward the zenith appears. That is why the Designer separates the crossings in the model and recommends doing the same in the field.

## When to use a fuller program

The built-in NEC is enough to design and check a 4 Square. Moving to a desktop program such as EZNEC, 4nec2 or a NEC-4 or NEC-5 engine is worthwhile to:

- Model buried radials.
- Include towers and other antennas on site.
- Study bandwidth with detailed frequency sweeps.
- Assess real terrain with dedicated tools.

The Designer lets you download the NEC input file to open it in those programs.

<div class="resumen" markdown>

**Take-aways**

- Two independent calculations that check each other.
- NEC-2 is reliable on shapes and trends, and optimistic on loss with low radials.
- Entering the measured resistance corrects the model.
- A lobe straight up means unbalanced radials.

</div>
