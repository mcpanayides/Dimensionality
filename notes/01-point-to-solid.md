# 1. From a point to a solid

## The starting idea

Picture an existence with no length, breadth or height: a single point. In a 3D engine this is a vertex. It can occupy a position, but it has no size or volume.

## How many dimensions is that?

Zero. The number of dimensions is how many independent directions there are to move in, or how many numbers it takes to say where you are.

| Dimensions | In a 3D engine | Numbers needed | What it has |
|---|---|---|---|
| 0 | Vertex | 0 | Existence, but no extent |
| 1 | Edge | 1 | Length |
| 2 | Face | 2 | Length and breadth |
| 3 | Solid mesh | 3 | Length, breadth and height |

Each row is the one above it, swept in a new direction. Drag a vertex to get an edge, drag an edge to get a face, and drag a face to get a solid.

Sweeping copies every corner and joins each one to its copy. So after n sweeps:

$$\text{corners} = 2^n \qquad \text{edges} = n \cdot 2^{n-1}$$

That gives 1 corner for a point, 2 for a line, 4 for a square and 8 for a cube. Nothing in the pattern stops at 3. A fourth sweep gives 16 corners and 32 edges.

## Being a point, and being somewhere

A vertex has x, y and z coordinates, which seems to give it three dimensions. Those numbers belong to the scene around it, not to the vertex. So there are two things to keep apart:

- **Intrinsic dimension:** what the thing itself has. For a vertex, 0.
- **Embedding dimension:** the space it is placed in. For a vertex in an engine, 3.

A point can only occupy a position if there is a bigger space around it. In a truly 0D existence, the point isn't in the universe. It is the universe.

## Adding time

If a point simply persists, its history is a line, called a worldline. A thing with no size still has a one-dimensional existence once time is counted.

![Two worldlines: a still point traces a straight line and a circling point traces a spiral](images/worldline.png)

*Viewer scene 4. Height is time.*

## Open question

In a 0D universe where nothing can move or change, does time mean anything? Or does time need at least one thing that can differ from one moment to the next?
