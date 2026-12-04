# Frequently asked questions

??? question "My vertical shows 1:1 SWR. Does that mean it works well?"
    Not necessarily. SWR says the load matches the line. The resistance producing that SWR may be radiation or loss. See [How a vertical works](../fundamentos/vertical.md).

??? question "How many radials do I need?"
    On the ground, 16 at least and 30 to 60 for a good system. Elevated, four are enough and eight are more forgiving of differences. See [Radials](../fundamentos/radiales.md).

??? question "Elevated radials or on the ground?"
    Elevated ones need far less wire for the same efficiency, but demand height, symmetry and adjustment. Ground radials need no adjustment and are less in the way, but you need many.

??? question "Why 75 Ω coax if my radio is 50 Ω?"
    Each hybrid output is 50 Ω and feeds two verticals in parallel, so each branch has to present about 100 Ω. A 75 Ω λ/4 line turns each vertical's 50 Ω into 112 Ω, and two in parallel give 56 Ω. With 50 Ω lines a sizeable share of the power ends up in the dump load.

??? question "What front/back can I really expect?"
    With a well-built hybrid box, 10 to 15 dB depending on direction. The 20 dB or more of ideal calculations needs exact currents, which take networks adjusted for each direction. See [The 4 Square](../arrays/four-square.md).

??? question "Why watch dump-load power?"
    It is the simplest indicator of array health. If it rises above its usual value, something changed: a broken radial, a wet connector or a relay that does not close.

??? question "Is a 4 Square any good on receive?"
    Yes, and that is often where it shows most, because it attenuates noise and signals arriving from the back and sides.

??? question "Can I use the Designer without internet?"
    Yes. It is a single file you save from the browser, and it works offline.
