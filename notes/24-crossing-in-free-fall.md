# 24. Crossing in free fall

## The starting idea

Note 20's magnetic door only works for something that is in tune with it. On Earth, gravity puts the top and bottom of a craft out of tune. So would crossing be easier in free fall, where everything on board is weightless?

The short answer: **no, being weightless doesn't help. Being somewhere with almost no gravity does.** They sound the same, but they aren't. There is a place like that closer than the Moon, about 259,000 km away, where the Earth's pull and the Sun's cancel. A craft there would be in tune from end to end. That solves gravity, but it uncovers a harder problem: the bonds that hold solid things together.

![Three craft: hovering and in orbit only a thin slice is in tune, but where the pulls of the Earth and Sun cancel the whole craft is. Below, a scale map of that place, 259,000 km from Earth.](images/free-fall-door.svg)

All of this supposes that the other sheet exists, which nobody has shown.

## Why falling doesn't help

An astronaut in orbit floats because they and their ship fall together. Gravity is still there. At the height of the space station it is 88% as strong as on the ground.

What puts the craft out of tune is a **comparison**: the energy a particle has here, less the energy it would have there. Over a height z, that changes by:

$$\Delta(z) = m\,(g_{\text{here}} - g_{\text{there}})\,z$$

- **m** is the particle's mass.
- **g(here)** and **g(there)** are the pull of gravity in each sheet.

Now let the craft fall, with acceleration a. Falling takes the same amount off both sides:

$$(g_{\text{here}} - a) - (g_{\text{there}} - a) = g_{\text{here}} - g_{\text{there}}$$

The a cancels, and the tilt is unchanged. You can fall along with one sheet's gravity, but not with two different gravities at once.

This kind of tilt is real and has been measured. In 1975 Colella, Overhauser and Werner split a beam of neutrons, sent the halves along at different heights, and saw the halves drift out of step.

## It depends on the other sheet

The equation gives two cases, and the published theories disagree about which is right.

| Gravity in the other sheet | Tilt | Does falling matter? |
|---|---|---|
| **Shared:** both sheets feel the same pull | None, anywhere | No, there was never a problem |
| **Separate:** each sheet has its own | Full tilt near any planet | No, the tilt stays |

"Mirror matter" theories usually take the first. Sarrazin and Petit's brane theory, which the magnetic door comes from, takes the second. Note 20 quietly assumed the second as well.

The rest of this note takes the harder case, and supposes there is nothing heavy nearby in the other sheet.

## Where gravity really does cancel

Note 20 found that a neutron has to stay tuned to about 5 × 10⁻¹³ electronvolts. For a craft 3 metres tall, that means gravity weaker than about 1.6 × 10⁻⁵ m/s², roughly 600,000 times less than on the ground.

| Place | Gravity, m/s² | Tilt across 3 m, compared with the limit |
|---|---|---|
| On the ground | 9.8 | 615,000 times too much |
| Space station | 8.6 | 540,000 times too much |
| L1, from note 8 | 0.0059 | 370 times too much |
| Uranus's distance from the Sun | 1.6 × 10⁻⁵ | Right on the limit |
| **Where Earth's and Sun's pulls cancel** | **0 at the centre** | **About a millionth of the limit** |

L1 fails because its pulls don't cancel. A little of the Sun's pull is left over, and that is what carries a craft there round the Sun in step with the Earth.

The point where they do cancel is much closer in:

$$r = \frac{d}{1 + \sqrt{M_{\text{Sun}}/M_{\text{Earth}}}} \approx 259{,}000 \text{ km}$$

Here d is the distance from the Earth to the Sun. The Moon shifts the point by up to about 6,000 km as it goes round.

It is also a roomy target. A 12 metre craft could be 70 km off centre and still be in tune from end to end. Without engines it would take over an hour to drift that far, and a crossing takes about 9 thousandths of a second.

**One thing still moves.** The Earth's path round the Sun isn't a perfect circle, so the tuning of everything drifts slowly. Sarrazin and Petit put it at 1.7 thousandths of an electronvolt a day. That is about 340 times the limit during a single crossing. But it is the same for the whole craft, so the door's frequency could be steadily changed to follow it. Laboratories already do this to keep a laser in tune with falling atoms.

## What happens near a planet

In the separate case, a door near the Earth is a **level surface**, like the top of a pond. Only one height is in tune, and that layer is about 5 thousandths of a millimetre thick.

A craft could be lowered through it, with each slice crossing as it passes. The Landau–Zener formula gives the chance that a particle crosses:

$$P = 1 - e^{-v_0/v} \qquad v_0 = \frac{2\pi\hbar\,\Omega^2}{m g} \approx 1.4 \text{ mm/s}$$

Here v is the speed through the layer, and Ω is the strength of the link from note 20. Slower is better:

| Speed | Chance of crossing | Time for a 3 m craft |
|---|---|---|
| 100 mm/s | 1% | 30 seconds |
| 2 mm/s | 50% | 25 minutes |
| 0.6 mm/s | 90% | 1.4 hours |

So dropping through is the worst way to do it. And halfway through, the craft would be sliced in two, with its lower half in another universe.

## Hold it up instead

The first equation has a surprising consequence. The tilt vanishes whenever a particle feels **the same total force on both sides**. If the other sheet has no gravity, the particle here needs to feel no force either. Falling doesn't do that, but **holding it up evenly** does.

It has to be held in the right way. A floor pushes only on the bottom of a craft. A magnetic field can push on every particle at once. For neutrons, the strength needed is:

$$\frac{dB}{dz} = \frac{mg}{\mu} \approx 1.7 \text{ tesla per metre}$$

Because the magnet is only in our sheet, it cancels the tilt. Neutrons can already be held up this way: an experiment published in 2018 measured how long neutrons live by floating them above a magnetic surface. The catch is that such a field can't be perfectly even. With a 10 tesla magnet, the part in tune would be about 3 cm across. That is enough for an experiment, though not for a craft.

Strong magnets have floated solid things too, including a live frog, by pushing on the water all through it. But each material needs a different field, so a hull, its wiring and its crew couldn't all be evened out together.

## The harder problem: glue

Suppose gravity is solved. In a solid, each atom is held to its neighbours by about 5 electronvolts. If one crosses alone, it has to break those bonds, which puts it out of tune by 5 electronvolts. That is **ten trillion times** the limit, and over a million times worse than the tilt from gravity on the ground.

Clouds of cold atoms show the same effect. Two linked clouds normally swap atoms back and forth. If the atoms affect each other strongly enough, the swapping stops and they stay put. This is called **self-trapping**. It was predicted in 1997 and seen in 2005.

Atoms can get round it by crossing together, so the bond never breaks. Pairs have been seen doing this in a laboratory. But it is far slower:

$$t \approx \frac{\pi\hbar\,U}{4\,(\hbar\Omega)^2}$$

U is the strength of the bond. For just **two** atoms with a 5 electronvolt bond, linked as strongly as note 20's neutron, t is about **6,000 years**. Each extra atom makes it far worse.

This is our own estimate, not a published one. It supposes that every atom has its own separate link to the other sheet. If a whole object could be linked as one thing, the glue would stop mattering.

## Where that leaves it

| Problem | Free fall | Where the pulls cancel | Held up by a magnet |
|---|---|---|---|
| Tilt from gravity | No help | **Solved** | Solved over about 3 cm |
| Slow drift in tuning | No help | Can be followed | Can be followed |
| Glue between atoms | No help | No help | No help |

Three things follow.

1. **For the Tic Tac:** one that vanishes just above the sea, all at once, doesn't fit a door with separate gravity. It would need the two sheets to share gravity.
2. **For the plan in note 16:** the floating neutron test can be done on the ground. An experiment in Grenoble, published in 2023, searched for vanishing neutrons by changing a magnetic field in small steps, and found none. But it covered a range of only 2 to 69 trillionths of an electronvolt. If gravity is separate, one **millimetre** of height shifts the tuning by about 100 trillionths, more than that whole range. We haven't come across a search that cancels the tilt first, though we haven't looked through all of them.
3. **For the craft:** the main obstacle is no longer energy or gravity. It is getting a solid object to cross as one thing.

## Open question

Is there a way to link a whole object at once, so that its atoms never have to leave one another? A superconductor is the nearest thing we know, since its electrons already act as one. Note 25 looks at what experiments say.

## Papers

- Zener, C. (1932). "Non-adiabatic crossing of energy levels." *Proceedings of the Royal Society of London A 137, 696–702*. [doi:10.1098/rspa.1932.0165](https://doi.org/10.1098/rspa.1932.0165)
- Colella, R., Overhauser, A. W. and Werner, S. A. (1975). "Observation of Gravitationally Induced Quantum Interference." *Physical Review Letters 34, 1472–1474*. [doi:10.1103/PhysRevLett.34.1472](https://doi.org/10.1103/PhysRevLett.34.1472)
- Berry, M. V. and Geim, A. K. (1997). "Of flying frogs and levitrons." *European Journal of Physics 18, 307–313*. [doi:10.1088/0143-0807/18/4/012](https://doi.org/10.1088/0143-0807/18/4/012)
- Smerzi, A., Fantoni, S., Giovanazzi, S. and Shenoy, S. R. (1997). "Quantum Coherent Atomic Tunneling between Two Trapped Bose-Einstein Condensates." *Physical Review Letters 79, 4950–4953*. [doi:10.1103/PhysRevLett.79.4950](https://doi.org/10.1103/PhysRevLett.79.4950)
- Peters, A., Chung, K. Y. and Chu, S. (1999). "Measurement of gravitational acceleration by dropping atoms." *Nature 400, 849–852*. [doi:10.1038/23655](https://doi.org/10.1038/23655)
- Albiez, M., Gati, R., Fölling, J., Hunsmann, S., Cristiani, M. and Oberthaler, M. K. (2005). "Direct Observation of Tunneling and Nonlinear Self-Trapping in a Single Bosonic Josephson Junction." *Physical Review Letters 95, 010402*. [doi:10.1103/PhysRevLett.95.010402](https://doi.org/10.1103/PhysRevLett.95.010402)
- Fölling, S., Trotzky, S., Cheinet, P., Feld, M., Saers, R., Widera, A., Müller, T. and Bloch, I. (2007). "Direct observation of second-order atom tunnelling." *Nature 448, 1029–1032*. [doi:10.1038/nature06112](https://doi.org/10.1038/nature06112)
- Sarrazin, M. and Petit, F. (2011). "Laser frequency combs and ultracold neutrons to probe braneworlds through induced matter swapping between branes." *Physical Review D 83, 035009*. [doi:10.1103/PhysRevD.83.035009](https://doi.org/10.1103/PhysRevD.83.035009), [arXiv:0809.2060](https://arxiv.org/abs/0809.2060)
- Sarrazin, M., Pignol, G., Petit, F. and Nesvizhevsky, V. V. (2012). "Experimental limits on neutron disappearance into another braneworld." *Physics Letters B 712, 213–218*. [doi:10.1016/j.physletb.2012.04.069](https://doi.org/10.1016/j.physletb.2012.04.069), [arXiv:1201.3949](https://arxiv.org/abs/1201.3949)
- Pattie, R. W. and others (2018). "Measurement of the neutron lifetime using a magneto-gravitational trap and in situ detection." *Science 360, 627–632*. [doi:10.1126/science.aan8895](https://doi.org/10.1126/science.aan8895)
- Ban, G. and others (2023). "Search for Neutron-to-Hidden-Neutron Oscillations in an Ultracold Neutron Beam." *Physical Review Letters 131, 191801*. [doi:10.1103/PhysRevLett.131.191801](https://doi.org/10.1103/PhysRevLett.131.191801), [arXiv:2303.10507](https://arxiv.org/abs/2303.10507)
