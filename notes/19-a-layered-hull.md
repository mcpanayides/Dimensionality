# 19. A layered hull

## The starting idea

Note 16's hull was plain carbon fibre. What if it had layers instead: a carbon fibre ceramic outside that takes the heat, pipes running through it to carry heat away, and a carbon fibre or metal shell inside that holds everything together? The outside could run hot while the crew stay cool.

The short answer: **yes, this is a better hull**, and every layer already exists. It makes the 50-kilowatt reactor from note 18 practical, even in space. The limit then stops being heat and becomes **power for each kilogram**.

![A cut through the hull wall: white ceramic skin, heat pipes, insulation, carbon fibre pressure shell and cool cabin, with a pipe carrying reactor heat straight to the skin](images/hull-layers.svg)

## Choosing the materials

Carbon fibre ceramic is real. Carbon fibres are set in silicon carbide instead of plastic. It is used for the brakes of fast cars, and has been developed for spacecraft.

What matters isn't only when something melts, but when it stops being strong. These are rounded, typical figures:

| Material | Melts at | Useful up to about | Best place for it |
|---|---|---|---|
| Carbon fibre in plastic | Chars instead | 150 °C | Inner pressure shell |
| Magnesium | 650 °C | 200 °C | Not on the outside |
| Titanium | 1,670 °C | 600 °C | Frames, hatch ring, joints |
| Carbon fibre ceramic | Breaks down instead | 1,600 °C | Outer skin |
| Tungsten | 3,420 °C | Very hot, but it burns away slowly in air | Too heavy for a hull |
| Hafnium carbide and similar | Up to about 3,900 °C | 2,000 °C or more | Nose and hottest spots |

**Magnesium is the surprise.** It is very light, but it melts at about the same temperature as aluminium, and once alight it burns fiercely. Titanium is the better metal here.

## Two ways to handle heat

The idea joins two methods that work differently.

- **Heat pipes** move heat and use nothing up. Liquid metal boils at the hot end, the vapour rushes to the cool end, turns back to liquid and soaks back. There are no moving parts. NASA has tested them inside carbon composites, for the front edges of very fast aircraft.
- **Ablation** gets rid of heat by letting the surface burn away. It copes with far more heat, but it can only be used until the layer runs out. It would also spoil the smooth white finish.

So heat pipes are for every day, and an ablative layer is for emergencies.

## Why a hot skin helps so much

Insulation works both ways. A ceramic layer keeps outside heat out, but it also traps the heat made **inside**. On its own, it would cook the crew.

The heat pipes solve that. They carry the reactor's heat past the cabin and straight to the skin, which can then run hot. How much heat it sheds depends on the fourth power of its temperature, T:

$$P = \epsilon \sigma_{\text{SB}} A T^4$$

| Skin | Heat it can lose in space |
|---|---|
| 27 °C, as in note 16 | 47 kW |
| 160 °C | 200 kW |
| 650 °C, the limit for the Space Shuttle's white tiles | 4,200 kW |
| 1,600 °C, about the limit for carbon fibre ceramic | 71,000 kW |

The 50-kilowatt reactor makes 200 kilowatts of heat. Its skin sits at 160 °C, which is easy for ceramic and no longer a problem for the people inside.

### Hotter isn't always better

A reactor makes electricity from the **difference** between its hot core and its cool end. Let the skin get as hot as the core, and it makes none. In the best possible engine, the share turned into electricity is:

$$\eta_{\text{max}} = 1 - \frac{T_{\text{skin}}}{T_{\text{core}}}$$

Take a core at 800 °C, as in Kilopower, and an engine half as good as perfect. The most electricity comes with the skin at about **565 °C**: roughly **350 kilowatts**, seven times what we were hoping for. A skin that hot would just start to glow dull red in the dark.

Two catches come with that number:

- **Only power used outside, or by things that can run hot, counts.** Power used in the cabin turns into cool heat, which has to be pumped uphill to the skin.
- **Such a reactor would be too heavy.** NASA expects this family of reactors to give 2.5 to 6.5 watts per kilogram. At that rate, 350 kilowatts would weigh over 50 tonnes. Even 50 kilowatts would weigh about 8, more than the whole 5-tonne craft.

So heat was hiding the next problem. Now the reactor has to get lighter.

## Is being heavy really a problem?

SpaceX's Starship is far heavier and still flies. Its upper stage alone weighs roughly 85 to 126 tonnes **empty**, depending on the version and the estimate. So a craft of 10 tonnes, or even 60, isn't too heavy to build. At 60 tonnes, ours would still be lighter than water for its size.

Whether the weight matters depends on how the craft moves:

- **Phasing doesn't mind.** Pushing the air aside costs the same 8 million joules at any weight, because it depends on size. Changes in height do cost more.
- **Hovering minds a lot.** Starship lifts itself with enormous engines, burning over 1,000 tonnes of fuel in minutes. A silent, sealed craft has no such engine. At 60 tonnes, the ion wind from note 16 would be about 900 times too weak, up from 80.
- **Climbing on reactor power is slow at any size.** The fastest possible climb is the power for each kilogram, divided by gravity, g:

$$v_{\text{max}} = \frac{P/m}{g}$$

At NASA's best figure of 6.5 watts per kilogram, that is 0.66 metres a second, or 25 minutes for each kilometre. This is for a craft that is nothing but reactor. A bigger reactor doesn't help, because it brings its own weight along.

So the number to beat isn't total weight. It is **power for each kilogram**.

## Keeping the crew cool

With the skin at 565 °C, about 18 kilowatts would still leak in through 10 centimetres of very good insulation with the air pumped out of it. Pumping that back out takes at least 35 kilowatts, and more like 70 with a real pump. At 160 °C, the leak is only about 5 kilowatts, and pumping it out is far easier.

That makes 160 °C the sensible everyday temperature.

## What the wall would weigh

| Layer | Thickness | Rough weight |
|---|---|---|
| White ceramic skin on carbon fibre ceramic | 3 mm | 0.7 t |
| Heat pipes | 1–2 cm | 0.6 t |
| Insulation | 10 cm | 1.1 t |
| Carbon fibre pressure shell | 5 mm | 0.9 t |
| **Total** | About 12 cm | **3.3 t** |

These are our own estimates. They leave only 1.7 tonnes of the 5 for everything else, so the finished craft would probably weigh nearer 10.

The layers also grow by different amounts as they warm. Fixed rigidly together, they would crack. Real designs let the hot skin **float** on small flexible mounts, with narrow gaps for it to grow into. So the outside would have fine joints, unless the skin were made in one piece and allowed to slide.

## Will the field get through?

This is the main clash with note 16. Carbon fibre, carbon fibre ceramic and metal pipes all block radio-frequency fields.

The neat answer is to put the field emitter **outside** them, just under a thin layer of white ceramic that lets the field through, such as alumina. The emitter would then have to work hot. Magnets that must be kept extremely cold couldn't go there.

## Could it survive a real dash?

Take the 0.78-second dash from note 12, pushing through air the hard way. Our rough sum gives about 1.8 trillion joules lost to drag. Most of that heats the air. Suppose between 1% and 10% reaches the hull. Burning off a carbon layer carries away very roughly 60 million joules per kilogram, so each dash would cost **0.3 to 3 tonnes** of hull.

For comparison, the Galileo probe hit Jupiter's atmosphere at 47 kilometres a second in 1995, and lost about 80 kilograms of its shield.

So one dash might be survivable, as far as heat goes. The craft would arrive scorched, trailing glowing carbon, and wouldn't have many more in it. That isn't what the witnesses described. A smooth, white, unmarked craft still points to something that never touches the air.

## Where that leaves it

This replaces note 16's hull:

1. **Outside:** thin white ceramic, with the field emitter just beneath.
2. **Hot layer:** carbon fibre ceramic with heat pipes inside it.
3. **Gap:** insulation with the air pumped out.
4. **Inside:** a carbon fibre pressure shell, with titanium for the hatch ring and joints.

It is the best hull we could build today. It solves heat for ordinary running, and shows that power for each kilogram is the next thing to beat.

## Open question

If the skin has to run warm, would a real craft show up on an infrared camera at just the temperature its power needs, and could that tell us how much power it uses?

## Sources

- [Space Shuttle thermal protection system](https://en.wikipedia.org/wiki/Space_Shuttle_thermal_protection_system)
- [NASA: Heat-Pipe-Cooled Leading Edges for Hypersonic Vehicles (Glass, 2006)](https://ntrs.nasa.gov/citations/20080014285)
- [NASA: the Kilopower design, with watts per kilogram](https://ntrs.nasa.gov/citations/20170007986)
- [Starship's empty weight, by version](https://en.wikipedia.org/wiki/SpaceX_Starship_%28spacecraft%29) and a [2026 paper's estimate for the newest one](https://www.nature.com/articles/s41598-026-82470-1)
- [NASA summary of the Galileo probe's entry](https://ntrs.nasa.gov/api/citations/20200003199/downloads/20200003199.pdf)

## Papers

- Milos, F. S. (1997). "Galileo Probe Heat Shield Ablation Experiment." *Journal of Spacecraft and Rockets 34, 705–713*. [doi:10.2514/2.3293](https://doi.org/10.2514/2.3293)
- Krenkel, W. and Berndt, F. (2005). "C/C–SiC composites for space applications and advanced friction systems." *Materials Science and Engineering A 412, 177–181*. [doi:10.1016/j.msea.2005.08.204](https://doi.org/10.1016/j.msea.2005.08.204)
- Fahrenholtz, W. G. and Hilmas, G. E. (2017). "Ultra-high temperature ceramics: Materials for extreme environments." *Scripta Materialia 129, 94–99*. [doi:10.1016/j.scriptamat.2016.10.018](https://doi.org/10.1016/j.scriptamat.2016.10.018)
- Kingdon, J. (2026). "Using Starship to send heavy payloads directly to Europa." *Scientific Reports*. [doi:10.1038/s41598-026-82470-1](https://doi.org/10.1038/s41598-026-82470-1)
