# Phasing box and controller

A 4 Square has two boxes, and it helps to always call them the same thing.

<figure markdown>
  ![System block diagram: shack and field](../assets/sistema-bloques_en.svg)
  <figcaption>One coax and one control cable run between the shack and the field.</figcaption>
</figure>

**Phasing box.** Out in the field, at the centre of the square. It handles RF: inside are the hybrid, the 180° inverter, the relays and the connectors for the four lines, the input and the load.

**Controller.** In the shack. It handles no RF: it has the direction knob, the lights and the supply that powers the relays. There is **one controller per array**.

## The reference: RemoteQTH

Jan Šustr, OK2ZAW, publishes open designs for a 4 Square phasing box and controller at remoteqth.com, with schematics, boards and bills of materials. This guide takes them as the building reference rather than proposing boards of its own, for three reasons: they are proven, they can be had assembled or as kits, and the documentation is complete.

The original files are on his site, under Creative Commons licences. They are not copied here.

## What the box does when you change direction

The hybrid always delivers the same thing: one output at 0° and one at −90°. The relays decide **which vertical connects to which output**, and which one also goes through the inverter.

| Mode | On the 0° output | On the −90° output | Through the inverter |
|---|---|---|---|
| Corner | Rear and front | The two sides | The front |
| Side | The two rear | The two front | None |

Turning the knob reassigns those roles among the four verticals.

## The control cable

An eight-wire network cable is enough:

| Wires | Function |
|---|---|
| 6 | Relay lines |
| 1 | Common return |
| 1 | DC from the dump-power detector |

On long runs, check the voltage drop: 12 V relays need more than 10 V at the far end. If they do not get it, feed with 13.8 V or double up wires.

## The dump detector

A diode and a resistive divider on the dump load produce a DC voltage proportional to the power arriving there. That voltage travels on the eighth wire to a meter or LED on the controller.

It does two jobs: tuning the array by looking for the minimum, and learning of a fault without leaving the shack. The Designer gives the values for each power level.

## Assembly rules

!!! warning "Never change direction while transmitting"
    The relays are sized to **carry** RF current, not to break it. Switching under power burns the contacts. The controller should be locked out by PTT or, at the very least, you need the discipline to unkey before turning.

- **Weatherproof box** with a breather at the bottom. Condensation does more damage than rain.
- **Connectors facing down** or sideways, sealed with self-amalgamating tape.
- **Short, symmetrical wiring inside.** Inside the box, every centimetre of difference between branches is phase.
- **Dump load outside, or well heat-sunk.** In a fault it receives a large share of the power.
- **Ground** the box with its own rod, and fit surge arresters on the control cable at the shack end. The array is the tallest thing in the field.
- **The braids of the four lines are bonded at the box.** At the bases, the braid goes to that vertical's radials and nothing else.

## Two arrays

With two 4 Squares, all of this is doubled: two phasing boxes and two controllers, each array complete and able to work alone. What combines them is a third box, the [Master Phaser](master-phaser.md).

<div class="resumen" markdown>

**Take-aways**

- Phasing box in the field, with RF. Controller in the shack, with DC.
- One coax and one eight-wire cable between them.
- RemoteQTH open hardware as the reference.
- No switching under power.

</div>
