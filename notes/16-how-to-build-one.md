# 16. How would you build one?

## The starting idea

Witnesses describe the Tic Tac as a smooth white or silvery shell, with no windows, doors, wings or engines. So assume that everything is sealed inside a pressure vessel, and that everything outside it is an emitted field: the double bubble from note 8. What would it take to engineer, and with what tools?

![A sealed white hull holding a cabin, power, heat store and field generator, wrapped in an inner layer of ordinary space and an outer massless layer](images/tic-tac-section.svg)

The hull is buildable now. The field isn't. The realistic approach is to build it in stages, where each stage works by itself and tests something the next one needs.

The figures below are for a craft 12 metres long and 3 metres across. The 2019 paper in note 12 gives a larger estimate, about 17 metres long.

## Part 1: the hull

This is the easy part. A capsule is one of the best shapes for holding pressure, which is why gas tanks look like Tic Tacs. The wall thickness, t, needed to hold cabin pressure, p, at radius r is:

$$t = \frac{pr}{\sigma}$$

Here σ is the stress the material can safely take. For 100 megapascals, it comes to only **1.5 millimetres**. A practical wall of 5 millimetres in carbon fibre would weigh under a tonne.

**No seams.** Wind or lay carbon fibre over a mould in one piece, cure it, then polish and coat it. Large aircraft fuselage sections are already made in a similar way.

**No doors.** They could be there and just not show. A plug hatch, cut and ground to match the curve, closes from the inside and is held shut by cabin pressure. From an aircraft some way off, a hairline joint would be invisible.

**No windows.** Use cameras and radar behind the skin, with screens inside.

**White, not metal.** This matters more than it seems. Radio-frequency fields barely get through metal. At a million cycles a second, they fade within about 0.08 millimetres of aluminium. A field generator inside a metal hull would be trapped. So the hull should be carbon-free where the field comes out, using glass fibre or ceramic, or else the skin itself has to be the emitter. Note 19 has a better hull, made in layers.

## Part 2: the heat problem

This is the hidden cost of a sealed craft. With no exhaust or vents, heat can only leave through the skin. In space, or with no air touching it, the most it can lose is:

$$P = \epsilon \sigma_{\text{SB}} A T^4$$

A is the area of the hull, T is its temperature, ε is how well it radiates, and σ_SB is a fixed constant of nature.

| Skin temperature | Heat it can lose |
|---|---|
| 27 °C | 47 kW |
| 127 °C | 148 kW |
| 3,350 °C | 1 GW |

So a cool white craft can only throw away about **50 kilowatts** of waste heat. Its engine can be more powerful than that, but only if almost none of the power ends up as heat inside. If the 1,100 GW from note 12 all became heat, the skin would be at about 20,000 °C, hotter than the surface of the Sun.

This is a strong clue. If the reports are right, whatever moves the craft must need very little energy, waste almost none of it, or put its heat somewhere we can't see.

## Part 3: flying with nothing showing

There is a real way to fly with no moving parts. In 2018 a team at MIT flew a small aeroplane on **ion wind**: high voltage charges the air and pushes it backwards. It is almost silent, with no propeller and no exhaust flame.

It is far too weak for this job. To hover, a 5-tonne craft needs about 1,400 newtons from each square metre of its underside. A 2024 design for tiny flying machines reached about 18. That is **80 times** short.

There is one cheap way to hover silently today: fill the shell with helium. At this size it lifts about 82 kilograms, shell included. That is also a fair warning. A white, seamless, windowless, silent hovering Tic Tac already exists, and it is called a balloon.

## Part 4: the double bubble

Now the hard part. A round bubble big enough to hold the craft, 6 metres in radius, needs about **500 Earths** of energy to run time at half speed.

The massless layer means switching off the Higgs field. The nearest tool is a particle collider. When the Large Hadron Collider smashes lead nuclei together, the energy packed into the tiny fireball is about 14 GeV per cubic femtometre. The layer needs **about a billion times more**, held steady across the whole craft, and not for a flash smaller than an atom.

No tool exists for this, and nobody knows how to design one.

### The version we could nearly test

A much weaker time bubble is almost within reach. Inside a thick hollow ball of density ρ, with outer radius b and inner radius a, clocks run slow by a fraction:

$$\frac{\Delta t}{t} = \frac{2\pi G\rho}{c^2}\left(b^2 - a^2\right)$$

For a lead ball 3 metres in radius with a small space in the middle, that is about 5 parts in 10²². It would weigh 1,300 tonnes.

In 2022 a team in Colorado measured differences in clock rate down to 7.6 parts in 10²¹. That is only about **16 times** short. They compared atoms within one tiny cloud, though, and comparing a clock inside the ball with one outside would be harder. So with a big enough ball and somewhat better clocks, someone could build a real time bubble and measure it. It would be a tiny effect, but it would be the same effect as the bubble in note 8.

## The tooling

| Part | Tools needed | Ready? |
|---|---|---|
| Hull | Fibre-placement robot, one-piece mould, large curing oven, ultrasonic scanner to find flaws | Yes |
| Hidden hatch | Precision grinder, laser scanner, pressure test rig | Yes |
| Sensors through the skin | Radar-transparent panels, cameras, a chamber for radio testing | Yes |
| Cabin | Life support, as in a submarine or spacecraft | Yes |
| Power | Batteries, fuel cells or a small reactor (note 18), with no more than about 50 kW of waste heat | Yes |
| Silent thrust | High-voltage supplies, electrode arrays, wind tunnel | Only for small, light craft |
| Weak time bubble | Over 1,000 tonnes of lead or tungsten, the best atomic clocks | Nearly |
| Massless layer | A billion times the LHC's energy density, held steady | No |
| Phasing out of our space | Unknown | No |

## The staged plan

1. **Shell.** Build a helium-filled, one-piece white Tic Tac. Film it with radar, infrared and ordinary cameras at known distances.
2. **Sealed hull.** Build the pressure vessel without a crew, with a hidden hatch and cameras for windows. Measure how much heat it can really lose.
3. **Quiet flight.** Add ion-wind panels to the light version, and work on thrust for each square metre.
4. **Clock test.** Separately, build the heavy ball and look for slowed time inside.
5. **Field test.** Look for any change in mass near strong fields, using a precise balance. This is the Pais claim from note 13. If the answer is zero, the plan stops here, unless the neutron test in note 20 finds something.
6. **Bubble.** Only if stage 5 finds something new.

Stage 1 is useful straight away. It would show exactly what an ordinary object of this shape looks like on each kind of sensor, which is what is needed to judge the real sightings.

## Where that leaves it

We could build something that **looks** exactly like a Tic Tac. We couldn't build something that **moves** like one. The gap isn't in the workshop. It is one missing piece of physics: a way to change mass, or to step out of our space, without a planet's worth of energy.

## Open question

If the craft can only lose about 50 kilowatts of heat, what is the least energy a jump could possibly use? Note 17 works it out.

## Papers

- Chatrchyan, S. and others (CMS Collaboration) (2012). "Measurement of the Pseudorapidity and Centrality Dependence of the Transverse Energy Density in Pb-Pb Collisions at √sNN = 2.76 TeV." *Physical Review Letters 109, 152303*. [doi:10.1103/PhysRevLett.109.152303](https://doi.org/10.1103/PhysRevLett.109.152303)
- Xu, H. and others (2018). "Flight of an aeroplane with solid-state propulsion." *Nature 563, 532–535*. [doi:10.1038/s41586-018-0707-9](https://doi.org/10.1038/s41586-018-0707-9)
- Bothwell, T. and others (2022). "Resolving the gravitational redshift across a millimetre-scale atomic sample." *Nature 602, 420–424*. [doi:10.1038/s41586-021-04349-7](https://doi.org/10.1038/s41586-021-04349-7)
- Nelson, C. L. and Drew, D. S. (2024). "High Aspect Ratio Multi-Stage Ducted Electroaerodynamic Thrusters for Micro Air Vehicle Propulsion." *IEEE Robotics and Automation Letters 9, 2702–2709*. [doi:10.1109/LRA.2024.3355728](https://doi.org/10.1109/LRA.2024.3355728)
