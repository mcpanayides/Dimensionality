# From a point to a door
## What it would take to step outside our space and time
Mia Christina Panayides
Working paper, 27 December 2026. Not peer reviewed.

:::abstract
This paper follows one question from its simplest form to its hardest: what would it take to step outside our own space and time? It begins with a single point, builds up to a fourth direction of space, and then asks which parts of known physics would let a person or a craft leave one place, or one moment, and arrive at another. Each step was checked against published work or calculated from standard equations, and the dead ends have been left in.

Three results stand out. Travelling forwards in time is allowed, and moving fast is over 10^21 times cheaper than sitting inside something heavy. Stepping *beside* our space would explain more of the reported "Tic Tac" sightings than controlling mass would, although those reports have not been confirmed. And the cheapest way out that we found in print, a magnetic link to a neighbouring universe, would need only about 40 million joules if it exists. No experiment has seen it.

If that link is real, energy is no longer the obstacle. The obstacle is keeping a whole solid object in tune, and getting all of its atoms to cross together.
:::

# How to read this paper

The ideas here run from settled science to pure guesswork, so each section of physics carries a label saying which it is.

Table: The four labels {#labels}
| Label | Meaning |
|---|---|
| {E} | Measured, or part of well-tested physics. |
| {T} | Worked out in published papers, but not observed. |
| {O} | Calculated for this paper from standard equations. Not checked by anyone else. |
| {S} | An idea that fits together, with no evidence for it yet. |

The paper condenses 24 working notes, which hold the longer arguments. They are linked where they are used.

# The shape of space and time

## Counting dimensions {E}

Imagine an existence with no length, breadth or height: a single point. In a 3D engine this is a vertex. It can have a position, but it has no size. Drag it in a straight line and it becomes an edge. Drag the edge sideways and it becomes a face. Drag the face and it becomes a solid. Each step adds one **dimension**, meaning one new direction that is independent of the others ({note:1}).

{{fig sweep|Each shape is the one before it, swept in a new direction. The blue edges are the ones made by the latest sweep. Nothing in the pattern stops at three.}}

Each sweep copies every corner and joins it to its copy, so after $n$ sweeps:

$$\text{corners} = 2^n \qquad\qquad \text{edges} = n \, 2^{n-1}$$

The fourth sweep needs a direction at right angles to length, breadth and height. It is usually called $w$. We can't point along it, but the arithmetic works without any trouble, and gives the **tesseract**: 16 corners and 32 edges ({note:2}).

It matters whether a dimension belongs to a thing or to the space around it. A vertex has three coordinates in an engine, but they describe the scene. The vertex itself has none.

### What we would see of a fourth direction {S}

If a fourth direction of space existed and we had no extent along it, we would be like drawings on a sheet of paper. Something passing through would show us only a slice. For a ball of radius $R$ whose centre is a distance $w$ away from our space, the slice has radius:

$$r = \sqrt{R^2 - w^2}$$ {#slice}

{{fig slice|A four-dimensional ball crossing our space. The ball never changes, but we would see a sphere appear, swell, shrink and vanish.}}

Two things follow, and both matter later. A sealed room isn't sealed along $w$, so something could leave it without touching the walls. And a body crossing our space should look like shifting blobs, not like a human figure, which counts against ghosts being visitors of this kind ({note:3}).

### Why we haven't noticed one {E}

Gravity spreads out over the surface that surrounds a mass. With $D$ directions of space, it would weaken as:

$$F \propto \frac{1}{r^{\,D-1}}$$

We measure an inverse square, so $D = 3$. With a fourth large direction, planets would have no stable orbits [@Tangherlini1963]. Any extra direction must therefore be tiny, or be something that ordinary matter can't enter. Physicists have proposed both [@Arkani-Hamed1998; @Randall1999]. The second is the idea of a **brane**: our universe as a sheet inside a larger space. The last part of this paper depends on it.

## Time as a dimension {E}

Relativity joins time to space, but with a minus sign:

$$ds^2 = dx^2 + dy^2 + dz^2 - c^2\,dt^2$$ {#interval}

That sign is the whole difference between time and a fourth direction of space, where $dw^2$ would be added. It splits spacetime into a future that can be reached, a past that can't, and an "elsewhere" that light can't get to in time.

{{fig spacetime|(a) Light travels along the dashed lines. The red axes belong to someone moving past. The same event is in the future of the first observer (above the black axis) and in the past of the second (below the red one). (b) A moving clock records less time than one left at home.}}

Because two people can disagree about what is happening "now", many physicists picture time as a **block**, in which every moment exists and none is specially the present ({note:4}). This is an interpretation, not a proven fact. It also doesn't settle free will: a future that exists isn't the same as a future that is forced ({note:6}).

Travelling forwards in time is real. A clock moving at speed $v$ runs slow by the factor:

$$k = \sqrt{1 - \frac{v^2}{c^2}}$$ {#dilation}

At 99% of the speed of light, 10 years at home is 1.4 years on board. The same effect, at a much smaller size, has to be corrected for in GPS satellites.

## Trying to go back {T}

### A portal

A **wormhole** joins two places by a short tunnel. In 1988 Morris, Thorne and Yurtsever showed how one could become a time machine [@Morris1988a; @Morris1988b]. Take one end on a fast trip and bring it back. It has aged less than the end that stayed. Through the tunnel the two ends still agree, so walking into the travelled end brings you out of the other in the past.

{{fig portal|(a) The simplest wormhole, with one direction of space left out. (b) End B makes a 10-year round trip at 99% of light speed and ages 1.4 years. Stepping into B in year 10 leads out of A in year 1.4.}}

Three things stand in the way. The throat must be held open by **negative energy**, and nobody knows how to gather more than a trace of it. No wormhole has ever been seen. And Hawking conjectured that nature always destroys such a loop as it forms [@Hawking1992]. Even if all three were solved, nobody could travel back to before the portal was made.

### Black holes {E}

Are black holes breaches of this kind? They are certainly real. Their mergers have been heard [@Abbott2016] and two have been pictured [@EventHorizonTelescopeCollaboration2019; @EventHorizonTelescopeCollaboration2022]. The film *Interstellar* looked so similar because it was traced through the same equations [@James2015].

{{fig bending|Light passing a black hole that isn't spinning, calculated from Einstein's equations. Red rays never return, which is why the middle of the picture is dark.}}

They behave like ordinary mass, and we know how many of them form, so nothing points to a breach. But the idea isn't empty. Inside the horizon, whose radius is

$$r_s = \frac{2GM}{c^2}$$ {#horizon}

the roles of distance and time swap over, so the centre lies ahead of you as tomorrow does, not as a wall does ({note:5}). A black hole does cut its inside off from the rest of the universe. As a shield for a traveller it has one fatal fault: there is no way out.

# Machines for time

## A bubble with no mass {T}

If time and mass are tied together, what about a pocket where nothing has mass ({note:7})? A massless particle must move at the speed of light, and equation {eq:dilation} then gives $k = 0$: no time passes for it at all. That is the furthest forwards it is possible to go. It isn't backwards.

Particles such as electrons get their mass from the **Higgs field**, which fills all of space. Removing Higgs bosons would change nothing, because they are only brief ripples in the field. The field itself has to be switched off, and that means pushing empty space up a hill:

$$\rho = \frac{m_H^2 v^2}{8} \approx 2.5\times10^{45}\ \text{joules per cubic metre}$$ {#hill}

Here $m_H$ is the mass of the Higgs boson and $v$ is the normal strength of the field.

{{fig higgs|(a) Ordinary space sits at the bottom of the curve. A massless layer sits on top of the hill, at height ρ. (b) The field can't drop to zero and return at once. This is the cheapest shape it can take.}}

So a massless bubble is astonishingly heavy. One 10 centimetres across would weigh more than two Earths. A little larger, at a radius of about 8 centimetres, it would lie inside its own horizon and look like a black hole from outside, possibly with a private universe within [@Blau1987; @Aguirre2005].

It would also kill the traveller. With no mass, electrons can't be held in atoms.

## A bubble inside a bubble {O}

The answer to that is two layers. Inside, ordinary space, where atoms hold together. Around it, a thin massless shell ({note:8}). Inside a hollow shell the pull from every side cancels, so the traveller would float and feel nothing. Time, though, runs slow:

$$t_\text{inside} = t_\text{outside}\sqrt{1 - \frac{r_s}{R}}$$ {#shell}

{{fig bubble|(a) A traveller in ordinary space, inside a massless shell. The shell is drawn far thicker than it would be. (b) The clock rate across the bubble, for a shell heavy enough to halve it.}}

This does make a time machine, but the **weight** of the shell does the work, not its masslessness. For a radius $R$ and a clock rate $k$, the energy needed is fixed, whatever the shell is made of:

$$E_\text{bubble} = \frac{R c^4}{2G}\left(1 - k^2\right)$$ {#bubble}

For half speed and a radius of 2 metres, that is 9.1e43 joules, or 169 Earths. The layer would be about a millimetre thick, and at 2 millimetres the whole thing would collapse into a black hole. It only ever goes forwards, because the square root can shrink to zero but can't become negative.

### Speed is far cheaper

A ship reaches the same clock rate just by moving, at a cost of:

$$E_\text{ship} = m c^2 \left(\frac{1}{k} - 1\right)$$ {#ship}

A 100-tonne ship at 87% of the speed of light halves its clock rate for about 9e21 joules. That is some 15 years of the whole world's energy use, and still ten thousand billion billion times less than the bubble ({note:9}, {note:10}). A shell held up by the strongest matter imaginable could also slow time no more than five times. A ship has no such limit.

Our own motion doesn't help. The Sun moves at 370 kilometres a second compared with the afterglow of the Big Bang, which costs us 24 seconds a year, but everyone at home shares it.

{{fig cost|The energy needed to slow a traveller's clock, from equations {eq:bubble} and {eq:ship}. Going from 87% to 90% of light speed costs a ship 26% more, and a matching bubble only 7% more, but the bubble starts so far behind that it hardly matters.}}

### Would the planets survive it? {O}

We placed the bubble halfway between Earth and Jupiter and followed the planets for a million years, using a standard method [@Wisdom1991; @Duncan1998]. No planet was lost. But Earth's orbit slowly stretched to an eccentricity, $e$, of about 0.2, so sunlight would more than double between one end of its orbit and the other.

{{fig solar|(a) The test orbit, 3.1 times as far from the Sun as Earth is. (b) The ratio of strongest to weakest sunlight for a stretched orbit, $((1+e)/(1-e))^2$.}}

## Who else has been here {T}

We found no published design with a massless layer as the wall of a time machine. Nearly every other part has been studied ({note:11}).

Table: Published work closest to the nested bubble {#prior}
| Idea | Who | Needs negative energy? |
|---|---|---|
| Space shrinking ahead and stretching behind | Alcubierre [@Alcubierre1994] | Yes |
| A bubble tiny outside and roomy inside | Van Den Broeck [@VanDenBroeck1999] | Yes |
| A moving shell of matter with a passenger | Bobrick and Martire [@Bobrick2021]; Fuchs and others [@Fuchs2024] | No, below light speed |
| Gravity turning a wormhole into a time machine | Frolov and Novikov [@Frolov1990] | Yes, for the wormhole |
| A bubble that loops into its own past | Tippett and Tsang [@Tippett2017] | Yes, or matter just as exotic |
| A heavy shell in many states at once | Aharonov and others [@Aharonov1990; @Aharonov2026] | No, but only for tiny systems, and rarely |

The pattern is clear. Going forwards takes a great deal of ordinary energy. Every way back takes something nobody has ever found in the amounts required.

# The craft

## What was reported {O}

The best-known "Tic Tac" report is from 2004, when ships and aircraft with the USS *Nimitz* described a smooth, white, wingless object. In one account, objects on radar dropped 28,000 feet to the sea in 0.78 seconds. Knuth, Powell and Reali worked out what that would mean if it were accurate [@Knuth2019], and our own sums agree ({note:12}). For a distance $d$ covered in time $t$, speeding up for the first half and slowing for the second:

$$a = \frac{4d}{t^2} \approx 5{,}700\,g \qquad\qquad v_\text{peak} = \frac{2d}{t} \approx 22\ \text{km/s}$$ {#drop}

Controlling the craft's mass is a sensible first idea, because force and power both fall with mass. Figure {fig:drop} shows why it isn't enough. **The air doesn't care how heavy you are.** Even a craft with no mass at all would need thousands of gigawatts, and would glow and boom. The reports mention neither.

:::key Were they really moving like that?
Every number in this section rests on a radar operator's account. We found no released radar data that confirms it. If the drop had taken 78 seconds instead, the acceleration would be 10,000 times smaller and quite ordinary. US government files show that nearly all of these ideas have been studied at public expense, including a Navy patent for a craft that reduces its own mass [@Pais2017], but none that we found reports a working device ({note:13}).
:::

{{fig drop|(a) Speed during the reported drop. (b) Making the craft lighter cuts the power needed to speed it up, but not the power needed to push through the air, estimated here at 9,000 GW for a craft 3 metres across.}}

## Beside our space {S}

Suppose the craft never passed through the air. It leaves our space at 28,000 feet, drops beside it, and returns near the sea ({note:14}). Nothing touches the air on the way, so there is no drag, no heat and no boom.

Three things are easily mixed up here. Being massless doesn't help, since light has no mass and still hits things. Being shifted in time doesn't help, since the air is still there a second later. Only being shifted **sideways** does.

{{fig phase|(a) The sealed room from Section {sec:counting-dimensions}, with the sky in place of the wall. (b) The two explanations would leave different radar tracks. Full data from the day could tell them apart.}}

There is a price at each end. The craft must push aside 78 cubic metres of air when it arrives, which takes at least:

$$E = pV \approx 8\ \text{million joules}$$ {#air}

If it arrived in a hundredth of a second there would be a loud bang. Spread over a second, it would be a puff.

### Seeing what can't be touched

Seeing and touching are both electromagnetism, so something that air passes through should also be nearly invisible. The simplest way out is that the craft is fully here while it is seen, and gone only during the jump. Light leaking between worlds is another. It is a real theory [@Holdom1986], but searches that shine lasers at walls have found nothing [@Ehret2010; @Redondo2011; @Brotherton2025]. To look as bright as a sunlit craft through a natural leak that faint, it would have to shine with nearly 3,000 times the power the whole world uses ({note:15}).

## A craft that could be built {O}

What could be built today? We assumed a sealed capsule 12 metres long and 3 metres across, with no seams, windows or exhaust ({note:16}). Figure {fig:craft} shows where the design stands after several rounds of changes: a layered hull, a small reactor, a superconducting coil that both stores the energy for a jump and makes the field, and a ring of liquid metal to turn the craft.

{{fig craft|The current design, cut along its length. Each part exists or has been designed for other uses. What is missing is any evidence that the coil would work as a door. The shield is drawn far smaller than a crew would need.}}

### Heat sets the rules

With no exhaust, waste heat can only leave through the skin. In space, a skin of area $A$ at temperature $T$ can radiate:

$$P = \epsilon\,\sigma_\text{SB}\,A\,T^4$$ {#radiate}

At room temperature that is only 47 kilowatts. Letting the outside run hot changes everything, because of the fourth power. So the hull is built in layers, with heat pipes carrying heat straight to a ceramic skin while the crew stay cool behind insulation ({note:19}). Carbon fibre ceramic of this kind already exists [@Krenkel2005].

{{fig wall|The wall, from the outside on the left to the cabin on the right. We estimate it would weigh 3.3 tonnes in all, so the finished craft would come nearer 10 tonnes than 5.}}

{{fig heat|(a) Heat radiated by the hull, from equation {eq:radiate}. (b) A hotter skin sheds more heat but leaves the reactor's engine less of a difference to work with, so there is a best temperature. This assumes an engine half as good as a perfect one.}}

Heat then stops being the limit, and **power for each kilogram** takes over. NASA expects small space reactors to give at most about 6.5 watts per kilogram. A craft that was nothing but reactor could climb at only 0.66 metres a second on that ({note:19}).

### Two sources of power

The best match we found is a reactor like NASA's Kilopower design, whose small prototype ran in 2018 [@Poston2020]. It would make about 10 kilowatts of electricity ({note:18}). That is a marathon runner, and a jump is a sprint. So the craft needs a second source that charges slowly and lets go quickly ({note:22}).

{{fig power|The reactor runs the cabin and slowly charges a superconducting coil. The coil's field is the energy a jump needs, so no other store is required.}}

**Antimatter** was the other candidate for the sprint, since nothing holds more energy for its weight: $E = 2mc^2$ for a mass $m$ of antimatter. One jump through the magnetic door would need just 0.22 millionths of a gram. But CERN says that a year of its non-stop production would release about 500 joules, so one jump's worth would take 80,000 years to make ({note:22}). There is also a limit on holding it. For charged antimatter in a magnetic trap [@Turner1991]:

$$n m c^2 \le \frac{B^2}{2\mu_0}$$ {#trap}

A magnet strong enough to hold the fuel already stores half the energy the fuel would release. It is simpler to use the magnet.

Frozen **antimercury** would get round that limit, because whole atoms have no charge. It might even float over a magnet, since mercury is a superconductor when very cold [@Tresca2022]. The fuel for a jump would be a cube 0.03 millimetres across. But the heaviest antimatter nuclei ever made have four particles in them [@Agakishiev2011; @Abdulhamid2024], and antimercury has about 200 ({note:23}).

### What liquid mercury is good for

Stories about strange craft keep returning to liquid mercury ({note:21}). The physics behind them is partly real. NASA flew a mercury ion engine for 18,000 hours [@Kerslake1981]. In a sealed craft, liquid metal pumped round a ring would turn the hull the other way with nothing showing outside, as small satellites now do [@Vu2026]. It couldn't push the craft along, because everything it does to the hull is undone on the way round. Its best use here may be as a **sensor**: mercury atoms are already used to measure the magnetic field around very cold neutrons [@Abel2020].

# The door

## The price of a jump {O}

A jump that starts and ends at rest, at the same height, needs no energy at all in principle ({note:17}). The limits set by quantum physics [@Margolus1998] and by information [@Landauer1961; @Bérut2012] are far too small to matter. Climbing costs 49,000 joules a metre for 5 tonnes, and air has to be moved aside. All the real expense is in the **door**, the way out of our space.

Using the Higgs field, the cheapest skin is set by the best balance between a thin layer and a sharp change:

$$\sigma = \frac{2}{3}\,\frac{m_H v^2}{(\hbar c)^2} \approx 2\times10^{28}\ \text{joules per square metre}$$ {#skin}

To cover the hull takes 2.4e30 joules, or everything the Sun gives out in 100 minutes. That is 100 trillion times cheaper than the full bubble, and still hopeless.

{{fig ladder|What each part of the problem costs. Red marks are out of reach for a cool, sealed craft. Of the four kinds of door listed, only the magnetic one is within reach.}}

We looked for other sources ({note:20}):

- **Melting protons.** Most of the mass of ordinary matter comes from the energy of quarks, not from the Higgs field [@Yang2018]. Releasing them takes about 2 trillion degrees [@Bazavov2014]. A skin of that would cost about 8e21 joules, and be gone at once.
- **Graphene and metamaterials.** Electrons in graphene really do move as if massless [@Novoselov2005], and metamaterials can imitate curved space for light [@Smolyaninov2011]. Neither does anything for the material itself. A recent claim that metamaterials could make a cheap warp drive doesn't hold up [@Rodal2025].
- **A magnetic door.** This one is different.

## The magnetic door {T}

Suppose our universe is a sheet with another beside it. Sarrazin and Petit worked out what that would mean for ordinary particles [@Sarrazin2010; @Sarrazin2011]. A particle that acts as a tiny magnet, such as a neutron, could **swap** from one sheet to the other, driven by a magnetic vector potential $A$. That is the quantity magnetic fields are made from.

The chance that it has crossed after a time $t$ is:

$$P = \frac{\Omega^2}{\Omega^2 + (\Delta/2)^2}\,\sin^2\!\left(t\sqrt{\Omega^2 + (\Delta/2)^2}\right) \qquad\qquad \Omega = \frac{g\mu A}{\hbar}$$ {#rabi}

Here $\Omega$ is the strength of the link, $\Delta$ is how far the two sides are out of tune, $\mu$ is the neutron's magnetism, and $g$ is an unknown number that says how close the sheets are.

{{fig branes|The magnetic door. A magnetic field in our sheet links a neutron to its place in the other. In theory it swaps over completely if the energies on both sides match.}}

When $\Delta$ is zero, the particle crosses **completely**, however weak the link is. A weak link only makes it slower. Small pushes on a swing work in the same way, if they come at the right moment. There is no hill to climb, so the only cost is the field itself:

$$E = \frac{B^2}{2\mu_0}V \approx 40\ \text{million joules}$$ {#field}

for 1 tesla through 100 cubic metres. That is within reach of ordinary engineering, and about 10^22 times cheaper than the Higgs skin.

{{fig resonance|A neutron with the strongest link that experiments still allow, by our estimate, driven by 1 tesla-metre. (a) In tune it crosses fully in 8.6 thousandths of a second. Out of tune it barely starts. (b) The match has to be good to about 5 × 10^{-13} electronvolts.}}

**Nobody has seen this happen.** Experiments have looked for neutrons that vanish, or pass through walls [@Sarrazin2015; @Sarrazin2016; @Stasser2021; @Abel2021; @Ban2023]. The tightest limit puts the chance of a swap below 3 in 100 billion for each collision [@Almazán2022]. Those neutrons weren't tuned, so the idea survives, but any link must be weak.

## Gravity and tuning {O}

Lifting a neutron by one metre changes its energy by 10^-7 electronvolts, about 200,000 times more than the door can tolerate. So can a whole craft ever be in tune? What matters is how the mismatch changes over a height $z$ ({note:24}):

$$\Delta(z) = m\,(g_\text{here} - g_\text{there})\,z$$ {#tilt}

This depends on whether the two sheets share their gravity, and the published theories disagree. "Mirror matter" theories usually say they do. Sarrazin and Petit's says they don't [@Sarrazin2012].

{{fig tilt|How the energy of a particle changes with height. (a) If each sheet has its own gravity, only one height matches. (b) If gravity is shared, the gap is the same everywhere, and the frequency of the field can bridge it. (c) A magnet that holds each particle up removes the slope on our side.}}

**Free fall doesn't help.** Falling takes the same acceleration off both terms in equation {eq:tilt}, and the difference stays. An astronaut in orbit is weightless because they are falling, not because gravity has gone. It is still 88% as strong as on the ground.

What helps is being somewhere with almost no gravity. There is such a place closer than the Moon. Where the Earth's pull and the Sun's cancel, 259,000 kilometres away, the remaining mismatch across a 3-metre craft is about a millionth of the limit. A 12-metre craft could be 70 kilometres off centre and still be in tune from end to end.

Neutrons can also be held up on the ground. A field that changes by 1.7 tesla per metre cancels their weight, and one experiment has already floated them over a magnetic surface [@Pattie2018]. The part in tune would be only about 3 centimetres across, which is enough for a test and useless for a craft.

{{fig neutral|The combined pull of the Earth and the Sun. It passes through zero at 259,000 km. At L1, a favourite place to park spacecraft, some of the Sun's pull is left over. This assumes nothing heavy lies nearby in the other sheet.}}

## The glue {O}

Suppose gravity is dealt with. A solid has another way to hold itself back. Each atom is bound to its neighbours by about 5 electronvolts. If one crosses alone it must break those bonds, and that puts it ten trillion times too far out of tune.

{{fig glue|(a) A solid holds on to each of its atoms. (b) On this scale each mark is ten thousand times the last. The bond is over a million times worse than the effect of Earth's gravity.}}

Clouds of cold atoms show the same effect. If the atoms affect each other strongly enough, they stop swapping between two places and stay where they are [@Smerzi1997; @Albiez2005]. Pairs can get round it by crossing together [@Fölling2007], but slowly:

$$t \approx \frac{\pi\hbar\,U}{4\,(\hbar\Omega)^2}$$ {#pair}

For a bond $U$ of 5 electronvolts and the link used above, two atoms would take about **6,000 years**, and every extra atom makes it far worse.

This estimate assumes that each atom has its own separate link to the other sheet. If a whole object could be linked as one thing, the glue would stop mattering. That is now the most important open question in the project.

# Where we are

## How the obstacle has moved

Each stage solved the problem before it and uncovered a new one.

Table: The main obstacle at each stage {#moves}
| Stage | What stood in the way | What came next |
|---|---|---|
| Portal | Negative energy, and no known wormhole | Use weight to slow time instead |
| Massless bubble | It destroys the traveller's atoms | Add an ordinary layer inside |
| Nested bubble | The energy of hundreds of Earths | Ask what the layer is really for |
| Controlling mass | The air | Go beside our space, not through it |
| Going beside our space | No known way out | A magnetic link |
| Magnetic door | Gravity puts the craft out of tune | Hold it up evenly, or go where gravity cancels |
| **Now** | **The bonds between atoms** | **Open** |

Table {tab:status} sums up the answers so far.

Table: What we can and can't say {#status}
| Statement | Status |
|---|---|
| Time travel forwards is possible | Yes, and measured |
| A heavy bubble would slow time inside | Yes in theory, at a hopeless cost |
| Anything can travel backwards | Not by any method known to work |
| The hull, reactor and coil could be built | Yes, as separate parts. The crew's shield is unsolved |
| Another sheet exists beside ours | Unknown. Every search has found nothing |
| A neutron could cross to it | Only if the sheet exists. Can be tested now |
| A solid craft could cross to it | Not by any route we have found |
| The Tic Tac reports show any of this | No. They are unconfirmed |

## What to do next

The useful step is an experiment, not a craft. Each test below is worth doing only if the one before it says yes, and any "no" is a real answer.

{{fig plan|A plan that can fail. The first test uses methods that laboratories already have. We haven't come across a search that cancels the tilt first, though we haven't looked through all of them.}}

Two other projects don't depend on the door at all. A helium-filled white shell of the same shape, filmed by radar, infrared and ordinary cameras at known distances, would show what a plain object looks like to each of them. And a clock inside a lead ball 3 metres in radius should run slow by 5 parts in 10^22, about 16 times too small for the best comparison made so far [@Bothwell2022]. A bigger ball and a better clock could make a real, if tiny, time bubble.

## Limits and corrections

This work should be read with some care.

- It hasn't been reviewed by a physicist. Results marked {O} are ours alone.
- Many of the papers cited were read only as abstracts, and a few only as publication details. The search for earlier work was short.
- The strength of the magnetic link is our estimate from published limits. If the true link is weaker, every crossing is slower and every tuning finer.
- The link was worked out for single particles. Using it for atoms, let alone solids, goes beyond the published theory.
- Rough engineering figures, such as the wall's weight, could easily be out by a factor of two.

We also made mistakes along the way, and fixed them. The bubble's layer was first given as 0.73 millimetres, because we had left out its own gravity. The 50-kilowatt limit was first described as a limit on power, when it is a limit on waste heat. The craft's weight was called the main problem, when power per kilogram is. And the magnetic door was first described without saying that it assumed separate gravity in the other sheet.

## Conclusion

We started with a point that had no size, and asked what else might exist beside the space we can see. Known physics allows travel into the future, and prices it. It allows no way into the past that anyone knows how to build. It leaves a narrow opening for a way *out*: a neighbouring sheet, reached by a tuned magnetic field, at a cost a small reactor could pay in about an hour.

That opening may well be closed. No experiment has found a neighbouring sheet, and a solid object seems to hold itself in place even if there is one. But the question has changed. It began as one that needed the energy of a planet, and it is now one that a laboratory could begin to answer with a bottle of cold neutrons.

:::note About this paper
The ideas and questions are the author's. The calculations, literature search, figures and drafting were done with Claude, an AI model made by Anthropic, working from the project's notes. The notes, the code for the simulations and the source of this paper are at [github.com/mcpanayides/Dimensionality](https://github.com/mcpanayides/Dimensionality).
:::

# Values used {.plain}

Table: Assumptions behind the estimates {#values}
| Quantity | Value |
|---|---|
| Craft | 12 m long, 3 m across; surface 113 m², volume 78 m³ |
| Mass of the craft | 5 t in the energy sums; about 10 t is more likely |
| Skin's ability to radiate, $\epsilon$ | 0.9 |
| Bubble radius | 2 m for time machines; 6 m to hold the craft (2.7e44 J) |
| Higgs boson mass and field strength | 125 GeV and 246 GeV |
| Link between the sheets, $g$ | 2e-6 per metre at most (our estimate) |
| Magnetic vector potential, $A$ | 1 tesla-metre |
| Mercury needed to shield one jump's worth of antimatter | About 7 t, for gamma rays only |
