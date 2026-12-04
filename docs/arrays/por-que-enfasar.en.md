# Why phase verticals

A vertical spreads power in every direction. If the other station is to the north, whatever goes south, east and west is wasted, and on receive noise comes in from all sides. Phasing means using several verticals to steer that energy one way.

## Two verticals

The simplest case shows the whole idea. Two identical verticals carrying the same current. All you can choose is **how far apart** to put them and **what phase difference** to feed them with.

<figure markdown>
  ![Patterns of two verticals with three combinations of spacing and phase](../assets/dos-verticales_en.svg)
  <figcaption>The orange dot is the vertical fed with lag.</figcaption>
</figure>

- **λ/2 apart, in phase.** Toward the sides both waves travel the same distance and arrive together: they add. Along the line joining the antennas, one travels half a wave further and arrives inverted: they cancel.
- **λ/2 apart, 180°.** The opposite. The feed lag makes up for the half wave of travel, and the adding happens along the line.
- **λ/4 apart, 90°.** One way, the quarter wave of travel and the 90° lag offset each other and the waves add. The other way they pile up to 180° and cancel. A single lobe remains.

The third case is the one that matters. Swap which of the two carries the lag and the lobe points the other way. A relay does that.

## Three words

**Gain.** How much stronger the signal is in the favoured direction, against a reference. In this guide the reference is always one of the array's own verticals.

**Front/back.** How much weaker the signal is to the rear than to the front.

**Beamwidth.** The angle within which the signal stays within 3 dB of the peak.

The three are tied together. More gain means a narrower beam, because the energy is the same and only gets redistributed.

## Adding is easy, cancelling is hard

Two equal waves in phase give double. If one is 10 % smaller, the sum is 1.9 instead of 2: a 0.4 dB difference nobody notices.

To cancel, the two waves must be equal and exactly opposite. With that same 10 % difference, the subtraction leaves 0.1 instead of 0: cancellation stops at 26 dB instead of being total. With a 10° phase error it stops at about 21 dB.

That gives a rule that holds for everything that follows: **array gain forgives errors and front/back does not**.

## Why it pays more on receive on the low bands

On 160, 80 and 40 m, atmospheric and man-made noise far exceed the receiver's own noise. What limits reception is the ratio between the signal and that external noise, which arrives from every direction.

An array that knocks 15 dB off whatever comes from the back and sides reduces total received noise without touching the wanted signal. That is why stations with a 4 Square hear signals that a single vertical leaves buried, even though the gain is only 5 dB.

## When it is worth it and when it is not

| Worth it | Not worth it |
|---|---|
| There is room for a λ/4 square plus radials | The site does not allow four identical verticals |
| You work DX in several directions | Only one direction matters: two or three fixed elements will do |
| You already have a vertical that works well | The single vertical still has unresolved loss |
| You have the patience to measure and adjust | You want something to install and forget |

Four mediocre verticals phased together make a mediocre array with good front/back. The right order is one efficient vertical first, then multiply it by four.

<div class="resumen" markdown>

**Take-aways**

- Phasing plays distance against phase so waves add one way and cancel the other.
- Two verticals λ/4 apart at 90° already give a beam you can reverse with a relay.
- Gain tolerates errors. Front/back demands precision.
- On the low bands the bigger benefit is usually on receive.

</div>

Next: [The 4 Square](four-square.md).
