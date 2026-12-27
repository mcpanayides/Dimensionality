# 9. Testing it in our solar system

## The starting idea

Put the bubble from note 8 about halfway between Earth and Jupiter. Would it work there, and would it end up tidally locked to the Sun? We are also already moving: Earth around the Sun, the Sun around the galaxy, and the galaxy through the universe. Does adding up all that speed reduce the energy the bubble needs?

The bubble here is 2 metres in radius, weighs about 170 Earths, and makes time inside run at half speed.

## Would the planets survive?

Halfway is about 3.1 AU, where 1 AU is the distance from Earth to the Sun. We simulated the planets for a million years, once without the bubble and four times with it, starting it at different points on its orbit.

![The bubble's orbit between Mars and Jupiter, inside the asteroid belt](images/bubble-orbit.svg)

| | Today's solar system | With the bubble |
|---|---|---|
| Planets lost | None | None |
| Change in the size of Earth's orbit | Almost none | Under 0.1% |
| Greatest stretch of Earth's orbit (eccentricity) | 0.05 | 0.18 to 0.22 |
| Greatest stretch of Venus's orbit | 0.06 | 0.10 to 0.11 |

So nothing is thrown out, which is far better than L1. The danger is slower. Eccentricity, e, measures how far an orbit is from a circle, and it sets how much sunlight changes over a year:

$$\frac{\text{sunlight at closest}}{\text{sunlight at farthest}} = \left(\frac{1 + e}{1 - e}\right)^2$$

Today that ratio is about 1.07. At e = 0.2 it is 2.25, so Earth would get more than twice as much sunlight at one end of its orbit as at the other.

That takes hundreds of thousands of years to build up. In the first 50,000 years, e stayed below 0.05. A journey of a few years, with the bubble then removed, would barely disturb the planets.

The asteroid belt is another matter. The bubble would sit inside it, and a standard estimate says it would clear most asteroids between about 2.6 and 3.6 AU. Some of those would head our way.

## Would it be tidally locked?

No. Locking happens because the Sun pulls slightly harder on the near side of an object than on the far side. That difference shrinks very quickly with distance. The time to lock grows with the sixth power of distance, a, and in proportion to the object's average density, ρ:

$$t_{\text{lock}} \propto \rho a^6$$

Small, stiff objects take longer still, because they barely flex. For a spacecraft 10 metres in radius at 3.1 AU, it comes to trillions of years, far longer than the age of the universe. For the bubble it is longer still. Even Jupiter isn't locked to the Sun. A spacecraft could still choose to keep one side facing the Sun by turning slowly.

The spacecraft has a nearer problem: the bubble itself. It would need to stay about 83,000 kilometres away for the bubble's pull to be as weak as gravity on Earth's surface.

## Does our motion save energy?

Moving clocks do run slow, so this is worth checking:

| Motion | Speed | Time lost per year |
|---|---|---|
| Earth around the Sun | 30 km/s | 0.16 seconds |
| Sun around the galaxy | 230 km/s | 9 seconds |
| Sun compared with the afterglow of the Big Bang | 370 km/s | 24 seconds |
| All of our motions simply added up | 880 km/s | 136 seconds |

The last row is deliberately too generous, because these motions point in different directions and partly cancel.

There are two reasons it doesn't help:

1. **It is too slow.** To run at half speed, a clock needs 87% of the speed of light. We move at about 0.1%. Even counted in full, 370 km/s would trim the bubble's mass by about one part in two million.
2. **Everyone shares it.** Earth, its clocks and the people waiting at home are all moving the same way. Time travel depends on the **difference** between the traveller's clock and the clocks at home, and shared motion adds nothing to that. There is also no absolute speed through the universe to borrow from, only speed compared with something else.

## What the question uncovers

Speed we already share doesn't help. Speed we **add** helps enormously. The energy to give a ship of mass m a speed v is:

$$E = mc^2\left(\frac{1}{\sqrt{1 - v^2/c^2}} - 1\right)$$

At 87% of light speed the bracket is exactly 1, so the energy is just mc². Compare two ways to make 1 year for the traveller equal 2 years at home:

| Method | Energy |
|---|---|
| Nested bubble, 2 metres in radius | 9 × 10⁴³ joules |
| Flying a 100-tonne ship at 87% of light speed | 9 × 10²¹ joules |

The ship is ten thousand billion billion times cheaper. It is still about 15 years of the whole world's energy use, before counting fuel, slowing down or coming home.

This answers the question at the end of note 8. Slowing time doesn't have to cost a planet's worth of energy. For a trip forwards, moving is far cheaper than sitting inside something heavy.

Neither method goes backwards. For that, the wormhole from note 4 is still needed.

## How far to trust this

- The simulation leaves out Mercury, moons and relativity's small effect on the planets' orbits. Today's solar system behaves as expected in it.
- It treats the bubble as a simple heavy point that already exists. That mass would really have to be brought from somewhere, and moving it into place would disturb things too.
- The bubble's mass is the rough estimate from note 8.

To run it again: `cargo run --release --example solar_system -- 1000000` from the `engine` folder. It takes about a minute.

## Open question

If the only thing that matters is the difference between two clocks, is there any such thing as time on its own, or only time compared with something else?

## Papers

- Wisdom, J. (1980). "The resonance overlap criterion and the onset of stochastic behavior in the restricted three-body problem." *The Astronomical Journal 85, 1122–1133*. [doi:10.1086/112778](https://doi.org/10.1086/112778)
- Wisdom, J. and Holman, M. (1991). "Symplectic maps for the n-body problem." *The Astronomical Journal 102, 1528–1538*. [doi:10.1086/115978](https://doi.org/10.1086/115978)
- Duncan, M. J., Levison, H. F. and Lee, M. H. (1998). "A Multiple Time Step Symplectic Algorithm for Integrating Close Encounters." *The Astronomical Journal 116, 2067–2077*. [doi:10.1086/300541](https://doi.org/10.1086/300541)

Planet orbits come from NASA JPL: [Approximate Positions of the Planets](https://ssd.jpl.nasa.gov/planets/approx_pos.html).
