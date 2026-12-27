# 10. Go faster, or build a heavier bubble?

## The starting idea

Note 9 found that a ship at 87% of light speed slows time as much as the nested bubble. What if the ship went at 90%? How does the extra energy compare with making the bubble's layer denser, or more massless?

Viewer scene 5 lets you try it, with a clock at home, one on the ship and one in the bubble.

![Three clocks: 3.50 years at home, 1.53 on the ship and 1.53 in the bubble, above the sliders and energy figures](images/machines.png)

## From 87% to 90%

This is for a 100-tonne ship, and a bubble 2 metres in radius set to match it:

| Ship speed | Time slowed by | Ship energy | Matching bubble energy | Layer thickness |
|---|---|---|---|---|
| 87% | 2.03 times | 9.2 × 10²¹ J | 9.2 × 10⁴³ J | 0.99 mm |
| 90% | 2.29 times | 1.16 × 10²² J | 9.8 × 10⁴³ J | 1.10 mm |
| 95% | 3.20 times | 1.98 × 10²² J | 1.09 × 10⁴⁴ J | 1.34 mm |
| 99% | 7.09 times | 5.5 × 10²² J | 1.19 × 10⁴⁴ J | 1.68 mm |

Going from 87% to 90% slows time 13% more. It costs the ship **26% more energy**, up from about 15 years of the world's energy use to 19. The bubble needs only **7% more**.

So the bubble improves more cheaply in percentage terms, but it starts so far behind that it doesn't matter. At 90%, it still needs about 8 thousand billion billion times the ship's energy.

## Why they behave differently

The ship's energy, for a mass m at speed v, grows without limit as v approaches c:

$$E_{\text{ship}} = mc^2\left(\frac{1}{k} - 1\right) \qquad k = \sqrt{1 - \frac{v^2}{c^2}}$$

Here k is how fast the traveller's clock runs compared with home. For a bubble of radius R to reach the same k:

$$E_{\text{bubble}} = \frac{Rc^4}{2G}\left(1 - k^2\right)$$

This one has a ceiling. Even as k falls to zero, it never passes Rc⁴/2G. But that ceiling is enormous, and the reason is the c⁴ on top.

## Denser, or more massless?

Neither saves energy. The bubble formula contains the radius and the clock rate, and nothing about the layer itself.

Switching the Higgs field further off packs more energy into each cubic metre, so the layer can be thinner. The total stays the same:

| Bubble matching a ship at 90% | Layer thickness | Energy |
|---|---|---|
| Field fully off, 2 m radius | 1.10 mm | 9.8 × 10⁴³ J |
| Field half off, 2 m radius | 1.96 mm | 9.8 × 10⁴³ J |
| Field fully off, 1 m radius | 2.20 mm | 4.9 × 10⁴³ J |

Only a **smaller bubble** is cheaper. Halving the radius halves the energy.

## A limit on the bubble

Make the layer too thick and it falls inside its own horizon:

![The bubble's clock replaced by a black hole when the layer is 2.5 mm thick](images/machines-collapsed.png)

There is an earlier limit too. To stand still, the layer has to push outwards against its own gravity. The push it needs, compared with its energy, is:

$$\frac{\text{push}}{\text{energy}} = \frac{1 - k}{4k}$$

No ordinary matter is expected to manage a ratio above 1, which is reached when k = 1/5. So a bubble held up by the strongest matter imaginable could slow time at most **5 times**. A ship has no such limit.

A massless layer is worse off, because switched-off space pulls inwards instead of pushing out. Something else would have to hold it up.

## How this was checked

- The ship's energy was also found by adding up 200,000 tiny pushes. It matches the formula.
- The bubble's mass was also found by building it from 200,000 thin dustings, allowing for time running slower as it grows. It matches too.
- The push was also found from how the shell's energy changes when it is squeezed slightly.
- The solar system test in note 9 was repeated for 400,000 years with a shorter time step. The greatest eccentricities agreed to within 0.005.

The check found one mistake. Note 8 had ignored the way the layer's own gravity cancels part of its energy. The layer needs to be about 0.98 mm thick for half speed, not 0.73 mm. Note 8 is now corrected. Its mass and energy figures were right.

The ship figures cover speeding up once, with perfect efficiency. Stopping, turning round, coming home and carrying fuel would all cost more.

## Open question

The ship's cost depends on how heavy the traveller is, and the bubble's depends on how much room they need. What is the smallest and lightest thing that would still count as a traveller?

## Papers

- Israel, W. (1966). "Singular hypersurfaces and thin shells in general relativity." *Il Nuovo Cimento B 44, 1–14*. [doi:10.1007/BF02710419](https://doi.org/10.1007/BF02710419)
