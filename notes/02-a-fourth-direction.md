# 2. A fourth direction that isn't time

## The starting idea

Most people assume the fourth dimension is time. What if it is another dimension of space instead: something like a tesseract endlessly falling in on itself, which we can't see or occupy because we are three-dimensional meshes?

## Is that allowed?

Yes. Time is the fourth coordinate of spacetime in relativity, but nothing in the maths rules out a fourth direction of space, at right angles to length, breadth and height. It is usually called w. Sweep a cube along w and the result is a tesseract.

![A tesseract drawn as a blue cube joined to a larger orange cube](images/sweep.png)

*Viewer scene 1. Colour shows position along w. The two cubes are the same size. The orange one is nearer to the viewer along w.*

## Is it really falling in on itself?

No. The familiar animation shows a tesseract rotating, with its shadow cast into 3D. Every edge keeps its length. The same thing happens when a wireframe cube turns in front of a wall: its shadow squashes and folds, but the cube doesn't change.

![A cube's shadow beside a tesseract's shadow](images/tesseract.png)

*Viewer scene 2. The churning is what a 4D object looks like with one direction missing.*

Turning in 4D mixes two coordinates and leaves the other two alone. Here x mixes with w:

$$x' = x\cos\theta - w\sin\theta$$

$$w' = x\sin\theta + w\cos\theta$$

The shadow then drops w, and scales the rest by how near the point is along w, where e is the distance to the viewer:

$$(x, y, z, w) \rightarrow \frac{e}{e - w} (x, y, z)$$

The first step keeps every length the same. All the apparent collapsing comes from the second.

## Could a 3D mesh exist there?

It could, in the way a flat plane can sit in a 3D scene: with zero thickness in the extra direction. Every vertex would share the same w. We would be in the space, but unable to look, move or point along w.

Some consequences:

- **Bodies would be open.** A 4D being could see our insides without going through skin, as we can see the inside of a square drawn on paper.
- **Walls wouldn't hold.** Something could leave a sealed room by moving along w, as in the diagram below.
- **We would only see slices.** A 4D ball passing through would appear as a dot, swell into a sphere, shrink and vanish.

![A path leaving a sealed room by going around the wall along w](images/sealed-room.svg)

The size of the slice comes from Pythagoras. For a ball of radius R whose centre is a distance w from our space:

$$r = \sqrt{R^2 - w^2}$$

When w is larger than R there is no slice, and we see nothing.

![A sphere, beside a side-on view of the ball crossing our space](images/ball.png)

*Viewer scene 3. The ball never changes size. Only our slice of it does.*

## Where time comes back in

The ball never changes, yet to us it seems to be born, grow and die. Perhaps time isn't the fourth dimension, but some of what we experience as change is a fixed higher-dimensional shape passing through our slice.

This is speculation. It also has a gap: "passing through" is itself a change, so it still needs some kind of time.

## What counts against it

If everything could spread into a large fourth direction of space, gravity would weaken with the cube of distance instead of the square, and planets wouldn't have stable orbits. Gravity spreads out over the surface around a mass, so with D directions of space:

$$F \propto \frac{1}{r^{D-1}}$$

We measure an inverse square, which means D = 3.

So an extra direction would have to be one of these:

- tiny and curled up
- something that matter and light are confined away from

Physicists have proposed both seriously. Neither has been detected.

## Open question

Are we stuck at one position along w, or moving through it without realising?

## Papers

- Tangherlini, F. R. (1963). "Schwarzschild field in n dimensions and the dimensionality of space problem." *Il Nuovo Cimento 27, 636–651*. [doi:10.1007/BF02784569](https://doi.org/10.1007/BF02784569)
