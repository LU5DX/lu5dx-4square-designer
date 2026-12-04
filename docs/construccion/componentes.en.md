# Components for power

At 100 W almost any component will do. From 1 kW up, every part in the phasing box has to be chosen for the voltage and current it will carry, with margin for the day something fails.

All values on this page are for the 7.05 MHz example. The Designer recomputes them for another band and power.

## The hybrid toroid

Use powdered iron, **mix 2 (red)**, which has low loss at low HF and does not saturate easily. Ferrites are not suitable for this job.

| Power | Core | Wire |
|---|---|---|
| Up to 500 W | T157-2 | AWG 16, PTFE insulated |
| Up to 1500 W | T200-2 or T225-2 | AWG 14, PTFE |
| Up to 3000 W | T300-2, or two stacked T200-2 | AWG 12, PTFE |
| Above 3000 W | T400-2, or three stacked T200-2 | AWG 10 to 12, PTFE |

The two windings are **bifilar**: both wires together and parallel, wound at the same time, so the coupling between them is as high as possible.

!!! example "Example: 1.13 µH on a T200-2"
    The Designer gives about 10 bifilar turns. The exact number is set by measuring the inductance of one winding with the other open, and spreading or closing turns.

## Capacitors

The hybrid capacitors carry RF voltage and, above all, RF **current**. Ordinary ceramic discs heat up and drift. Use silver mica, class 1 high-voltage RF ceramics (C0G/NP0), or transmitting capacitors.

At 1500 W the calculation gives about 190 V peak and close to 2 A in each 226 pF capacitor. This guide's rule is a voltage rating of **at least three times the calculated peak**.

### Banks with redundancy

Rather than one large capacitor, use a bank of several small ones, for two reasons: the current is shared, and if one fails the array keeps working.

The Designer's default arrangement is **3 parallel branches, each with 2 capacitors in series**:

| | Value |
|---|---|
| Total capacitance wanted | 226 pF |
| Each capacitor | 150 pF |
| Current per branch | 0.65 A |
| Recommended voltage rating | 500 V |

Two 150 pF in series give 75 pF, and three branches in parallel give 225 pF.

If one capacitor shorts, its branch is left with the other capacitor alone and total capacitance rises. The hybrid goes slightly off: SWR moves to 1.6:1 and front/back drops a little, but the array stays on the air and the contest is not lost.

## Relays

What defines a relay for RF is the current its closed contacts can carry and the isolation between open contacts.

| Power | Type | Examples |
|---|---|---|
| Up to 800 W | 16 A board relay | Omron G2R-1-E, Schrack RT314 |
| Up to 2000 W | 30 A power relay | TE/Potter & Brumfield T92, Omron G8P |
| Above 2000 W | Vacuum relay | Jennings RJ1A, Kilovac HC-1, Gigavac G2 |

In the 1500 W example each vertical carries about 3 A and line voltage is about 240 V RMS. A T92 handles that with margin.

Always **cold switched**: no RF at the moment of the change.

## Dump load

In normal operation it dissipates little: with 75 Ω lines, 3 to 20 W out of 1500 W. But it has to survive a fault. If a vertical goes open or a relay fails to close, a large share of the power can go to the load until the operator notices.

The Designer sizes it at **10 % of transmitter power** as a minimum: 150 W for 1500 W. A non-inductive resistor on a heat sink, outside the box or ventilated.

## What happens at high SWR

All the calculations assume the array is working properly. In a fault, voltages inside the box can double. That is where the margins come from: three times on capacitors, generous relays and a load that can take it.

The real protection is the **dump detector** plus the amplifier's SWR protection. If dump power rises, stop transmitting and go and look.

## Two arrays

With two 4 Squares and a Master Phaser, either one can be left working alone and receive all the power. Each phasing box is therefore sized for **full power**, not half.

<div class="resumen" markdown>

**Take-aways**

- Powdered-iron toroids, mix 2, bifilar winding.
- RF capacitors in a series-parallel bank, rated three times the peak voltage.
- Relays chosen by current, always cold switched.
- Dump load for 10 % of the power.

</div>
