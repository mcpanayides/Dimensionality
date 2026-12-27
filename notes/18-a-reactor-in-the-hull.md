# 18. A reactor in the hull

## The starting idea

Around 20 years ago, Toshiba was said to be making solid-state nuclear reactors small enough to fit inside the craft, perhaps running on cobalt and giving about 5 kilowatts. Could one of those, or something newer, supply the 50 kilowatts?

The short answer: **a small reactor could fit, and it would run the craft's ordinary systems well.** But 50 kilowatts was never the power the craft *needs*. It is the most **waste heat** a cool hull can lose in space. A reactor adds to that heat, so it uses up the limit instead of meeting it.

## What Toshiba was really doing

The memory looks like several real things that got mixed together, some of them by the news at the time.

- **The famous story wasn't true.** In December 2007 a website reported a Toshiba reactor of 200 kilowatts, about 20 feet by 6 feet, for blocks of flats. It spread widely. Toshiba told the nuclear writer Rod Adams that the story didn't come from them.
- **The 200 kilowatts came from a Moon base.** RAPID-L was a design study by a Japanese research institute, not Toshiba. It turned heat straight into electricity with no turbine, so "solid-state" is a fair description. It would make **5 megawatts** of heat, which may be where the 5 comes from, and 200 kilowatts of electricity. It was never built.
- **Toshiba's real reactor was much bigger.** The 4S was designed for 10 megawatts of electricity, in a vault 30 metres underground. It was proposed for Galena in Alaska, and dropped in 2011.
- **Toshiba has a newer design.** MoveluX makes 10 megawatts of heat and is cooled by sealed heat pipes. It hasn't been built.

## Why not cobalt?

Cobalt-60 doesn't run a reactor. It is radioactive, and gives off heat as it decays. That could power a **nuclear battery**, the kind used on space probes, which has no moving parts.

By our sums it gives about 17 watts of heat per gram, far more than the plutonium used in space. The trouble is how that energy comes out: mostly as gamma rays, which go through nearly everything.

A 5-kilowatt cobalt battery, turning 6% of its heat into electricity, would need about 5 kilograms of cobalt-60. Standing a metre away without a shield would be fatal in **about a second**. Making it safe to sit beside would take around 40 centimetres of lead on every side, weighing about 6 tonnes. That is more than the whole craft. Half the cobalt would also be gone in just over five years.

## What exists now

| Reactor | Heat | Electricity | Status |
|---|---|---|---|
| SNAP-10A (US) | – | 0.5 kW, solid-state | Flew in space for 43 days in 1965 |
| KRUSTY (NASA) | Up to 5 kW | Test for a 1 kW design | Ran for 28 hours in 2018 |
| Kilopower, large version (NASA) | About 40 kW | 10 kW | Design, about 1.5 tonnes |
| MARVEL (US) | 85 kW | 10 kW | First chain reaction in December 2026, full power planned for late 2027 |
| RAPID-L (Japan) | 5,000 kW | 200 kW | Design only |

So the best match is a **10-kilowatt** reactor of the Kilopower type. It could fit in the craft. Its weight assumes the crew stay well away from it, though. With people a few metres away, the shield would have to be much heavier. Note 25 puts it at 8 tonnes or more.

## The heat test

Reactors turn only part of their heat into electricity. For Kilopower it is about a quarter:

$$P_{\text{electric}} = \eta \, P_{\text{heat}}$$

Here η is the efficiency, 0.25. The other three quarters is waste straight away. Most of the electricity becomes heat too, once the computers, cabin and electronics have used it. In space, the hull must then radiate nearly all of it:

![Hull temperature rising with reactor heat, from just below room temperature for a 10-kilowatt reactor to red hot for RAPID-L](images/reactor-heat.svg)

- **10 kilowatts of electricity** makes about 40 kilowatts of heat. The hull stays at room temperature. It just fits.
- **50 kilowatts of electricity** makes about 200 kilowatts of heat. The hull settles at about 160 °C. A ceramic hull could survive that, but it would shine brightly on an infrared camera.
- **RAPID-L** would heat it to about 690 °C, which glows red.

**Moving air helps a lot.** Flying at 100 metres a second, air could carry away roughly 800 kilowatts from a hull 50 °C warmer than its surroundings. So in our atmosphere a 50-kilowatt reactor is realistic. In space, or phased out where no air touches the hull, it isn't, unless the hull runs hot. Note 19 looks at a hull built to do that.

## What it could and couldn't do

These use the energies from note 17, for a 5-tonne craft, with nothing lost along the way:

| Job | 10 kW | 50 kW |
|---|---|---|
| Run the cabin, sensors and computers | Yes | Yes |
| Save up for pushing the air aside (8 million joules) | 13 minutes | Under 3 minutes |
| Climb 1 kilometre | 82 minutes | 16 minutes |
| Save up for one real 0.78-second dash | 3.8 years | 9 months |
| Make the thinnest massless skin | Never | About 100 million times the age of the universe |

A reactor is a marathon runner. It gives modest power for years. A dash needs a sprinter, and the store for it is the hard part. Today's batteries would have to weigh over 1,000 tonnes to hold that much energy.

## Where that leaves it

This is a real improvement to note 16's design. Batteries would run flat in hours or days, but a small reactor could keep the craft going for years without refuelling, and without an exhaust. That fits a sealed hull very well.

It doesn't bring the double bubble any closer. If phasing turned out to be nearly free, a 10-kilowatt reactor would be enough to jump every quarter of an hour. If it needs the massless skin, no reactor helps.

There is one more test here. A reactor gives off gamma rays and neutrons. If a real craft used one with a light shield, detectors nearby should notice.

## Open question

Could the crew's shield be the fuel, the water and the heat store, so that nothing on board is only there to stop radiation?

## Sources

- [Atomic Insights: Rod Adams on the 2007 Toshiba story, with Toshiba's reply](https://atomicinsights.com/the-rapid-l-reactor-designed-by-japans-criepi-for-jaeri-is-getting-a-lot-of-blog-attention/)
- [Toshiba 4S](https://en.wikipedia.org/wiki/Toshiba_4S), [RAPID-L](https://en.wikipedia.org/wiki/RAPID-L), [Kilopower](https://en.wikipedia.org/wiki/Kilopower) and [SNAP-10A](https://en.wikipedia.org/wiki/SNAP-10A)
- [International Atomic Energy Agency: MoveluX report](https://aris.iaea.org/PDF/MoveluX_2020.pdf)
- [NASA: the Kilopower design](https://ntrs.nasa.gov/citations/20170007986)
- [American Nuclear Society: MARVEL goes critical](https://www.ans.org/news/article-8677/marvel-microreactor-goes-critical/)

## Papers

- Kambe, M. (2009). "Startup of RAPID-L Lunar Base Reactor by Lithium Release Module." *Journal of Space Engineering 2, 25–40*. [doi:10.1299/spacee.2.25](https://doi.org/10.1299/spacee.2.25)
- Poston, D. I., Gibson, M. A., Sanchez, R. G. and McClure, P. R. (2020). "Results of the KRUSTY Nuclear System Test." *Nuclear Technology 206, supplement 1*. [doi:10.1080/00295450.2020.1730673](https://doi.org/10.1080/00295450.2020.1730673)
