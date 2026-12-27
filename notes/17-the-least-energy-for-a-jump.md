# 17. The least energy for a jump

## The starting idea

Note 16 ended with a question. A sealed craft can only get rid of about 50 kilowatts of heat, so what is the least energy a jump could possibly use?

A **jump** here means what note 14 described: the craft stops being in one place and starts being in another, at rest both times. As in note 16, it weighs 5 tonnes and is 12 metres long.

The short answer:

- **Physics sets no useful minimum** for a jump between two places at the same height. It can be as close to zero as you like.
- **Arriving in air** costs about **8 million joules**, roughly the energy in a quarter of a litre of petrol.
- **Making the massless layer**, the only method we have for the bubble, costs at least **2 × 10³⁰ joules**. That is where the idea gets stuck.

![Seven energies on a scale where each step is ten times the last, from the quantum limit at the bottom to the double bubble at the top](images/jump-energy.svg)

## Why the minimum can be zero

Energy is never lost, only moved. If the craft starts at rest and ends at rest at the same height, it has the same energy before and after. Nothing has to be used up. Whatever was needed on the way could, in principle, be handed back.

Two very small limits remain.

**Changing at all.** In 1998 Margolus and Levitin showed that anything with average energy E, above its lowest possible energy, needs at least this long to become completely different:

$$t \geq \frac{h}{4E}$$

Here h is Planck's constant. For a jump of 0.78 seconds, E comes to about 2 × 10⁻³⁴ joules. That is far too small to matter, and it only has to be present, not spent.

**Choosing where to go.** Landauer showed in 1961 that erasing one bit of information must give off a little heat:

$$E = k_B T \ln 2$$

T is the temperature and k_B is a fixed constant. This was confirmed by experiment in 2012. Picking a spot to the nearest millimetre, in a box 100 kilometres across, takes about 80 bits. Clearing that address afterwards costs 2 × 10⁻¹⁹ joules, about the energy of one particle of light.

It matters whether the craft is *moved* or *copied*. Suppose the jump scanned every atom, rebuilt the craft elsewhere and erased the original. That is roughly 5 × 10²⁹ bits, and at least **1.6 billion joules**.

## The costs you can't talk your way out of

A jump skips the journey, but the two ends still have to add up.

**Height.** Gravity charges for going up and pays for coming down:

$$E = mgh$$

For 5 tonnes, that is 49,000 joules for each metre. The Nimitz drop of 28,000 feet would **release** 420 million joules. So that jump doesn't need fuel. Its problem is where to put the energy.

**The turning Earth.** The ground at your destination is moving in a slightly different direction. After a jump of 100 kilometres, the craft could arrive sliding at up to 7 metres a second. Stopping it takes about 130,000 joules. For 1,000 kilometres, it is up to 73 metres a second and 13 million joules.

**The air.** From note 14, pushing 78 cubic metres of air aside at sea level takes:

$$E = pV \approx 8 \text{ million joules}$$

A perfect jump could swap places with the air at the other end and avoid even this. Arriving in space costs nothing.

## What the heat limit really says

Note 16 originally said a cool craft could only *run* on 50 kilowatts. That was wrong, and is now corrected. The limit is on **waste heat**. Energy that is stored, or handed back, doesn't count.

The hull can also soak up heat for a while. Warming 5 tonnes by 50 °C takes about 250 million joules. Losing that again at 50 kilowatts takes about 83 minutes.

So there are two ways to do the 0.78-second drop:

| | Real motion | Phasing |
|---|---|---|
| Energy handled | 1.2 trillion joules to speed up, then the same again to stop | 8 million joules for the air |
| Most it can waste as heat in the hull | 1 part in 10,000 | All of it |
| Rest needed between jumps | 83 minutes | Under 3 minutes |

This ignores drag, and the height energy, which is the same for both. No machine we know recovers 99.99% of the energy it handles while moving that fast. Phasing would be easily cool enough, **if** getting out of our space were free.

## The price of the way out

It isn't free by any method we know. The bubble needs a layer where the Higgs field is switched off, and note 8's version costs 2.7 × 10⁴⁴ joules.

How thin could that layer be? The field can't drop to zero and return suddenly, because bending it sharply costs energy too. The best balance between the two gives a fixed price for each square metre:

$$\sigma = \frac{2}{3} \frac{m_H v^2}{(\hbar c)^2}$$

Here m_H is the mass of the Higgs boson and v is the normal strength of the field, both written as energies. ħ and c are fixed constants. This is the standard result for a wall in a field of this shape, and adding it up numerically gave the same answer.

It comes to 2 × 10²⁸ joules for each square metre. The layer would be a few billionths of a billionth of a metre thick. To cover the hull's 113 square metres:

$$E \approx 2.4 \times 10^{30} \text{ joules}$$

That is 100 trillion times cheaper than the full double bubble. It is still about **4 billion years** of the whole world's energy use, or everything the Sun gives out in 100 minutes. By E = mc², it weighs 26 billion tonnes, as much as a mountain. Someone 6 metres from the middle would be pulled towards it at about 5 g.

That skin does less, too. It is too light to slow time much, and nothing known says a massless skin would let a craft leave our space. It is only the cheapest version of the layer.

Could the energy be borrowed and handed back? In principle, yes. But to stay cool, the craft could waste no more than about 1 part in 10²² each time.

## Where that leaves it

The jump itself is cheap. Being somewhere else costs almost nothing. All the expense is in **the door**.

That gives a way to judge any future idea for phasing. If it needs less than about 250 million joules of waste heat a jump, a cool, sealed Tic Tac could use it. If it relies on switching off the Higgs field, it misses by at least 22 powers of ten, unless almost every joule is handed back.

Note 20 looks for a cheaper door.

## Open question

A downward jump releases energy. If the craft couldn't store it or lose it as heat, where would it go, and would we see it?

## Papers

- Landauer, R. (1961). "Irreversibility and Heat Generation in the Computing Process." *IBM Journal of Research and Development 5, 183–191*. [doi:10.1147/rd.53.0183](https://doi.org/10.1147/rd.53.0183)
- Margolus, N. and Levitin, L. B. (1998). "The maximum speed of dynamical evolution." *Physica D 120, 188–195*. [doi:10.1016/S0167-2789(98)00054-2](https://doi.org/10.1016/S0167-2789%2898%2900054-2), [arXiv:quant-ph/9710043](https://arxiv.org/abs/quant-ph/9710043)
- Bérut, A., Arakelyan, A., Petrosyan, A., Ciliberto, S., Dillenschneider, R. and Lutz, E. (2012). "Experimental verification of Landauer's principle linking information and thermodynamics." *Nature 483, 187–189*. [doi:10.1038/nature10872](https://doi.org/10.1038/nature10872)
