# Dimensionality

Thought analysis on how different dimensions work on different axial planes, as well as time.

## Notes

1. [From a point to a solid](notes/01-point-to-solid.md)
2. [A fourth direction that isn't time](notes/02-a-fourth-direction.md)
3. [Could ghosts be fourth-dimensional visitors?](notes/03-ghosts-as-visitors.md)
4. [Snapshots, and a portal through time](notes/04-snapshots-and-time-portals.md)
5. [Are black holes breaches in time?](notes/05-black-holes-as-breaches.md)
6. [Offset lives, and a pocket to travel in](notes/06-offset-lives-and-pockets.md)
7. [A bubble with no mass](notes/07-a-bubble-with-no-mass.md)
8. [A bubble inside a bubble](notes/08-a-bubble-inside-a-bubble.md)
9. [Testing it in our solar system](notes/09-testing-it-in-our-solar-system.md)
10. [Go faster, or build a heavier bubble?](notes/10-faster-or-heavier.md)
11. [Who else has worked on this?](notes/11-who-else-has-tried-this.md)
12. [Tic Tacs and controlling mass](notes/12-tic-tacs-and-mass-control.md)
13. [What the released files say](notes/13-what-the-released-files-say.md)
14. [Seen, but not touched](notes/14-seen-but-not-touched.md)
15. [Light leaks](notes/15-light-leaks.md)
16. [How would you build one?](notes/16-how-to-build-one.md)
17. [The least energy for a jump](notes/17-the-least-energy-for-a-jump.md)
18. [A reactor in the hull](notes/18-a-reactor-in-the-hull.md)
19. [A layered hull](notes/19-a-layered-hull.md)
20. [A cheaper door](notes/20-a-cheaper-door.md)
21. [Liquid mercury](notes/21-liquid-mercury.md)
22. [Antimatter and mercury](notes/22-antimatter-and-mercury.md)
23. [Antimercury](notes/23-antimercury.md)
24. [Crossing in free fall](notes/24-crossing-in-free-fall.md)
25. [Filling the gaps](notes/25-filling-the-gaps.md)

Every paper used is listed in [REFERENCES.md](REFERENCES.md).

## Paper

[From a point to a door](paper/dimensionality.pdf) brings the notes together in one illustrated paper: what has been worked out, what it would cost, and where the idea stands now.

Its text is in [paper/source/paper.md](paper/source/paper.md), and the figures are calculated by the scripts beside it. To rebuild the PDF, with [Node.js](https://nodejs.org) and Edge or Chrome installed:

```
cd paper/source
npm install
npm run build
```

## Viewer

A small Rust program that shows the ideas in the notes. With [Rust](https://rustup.rs) installed:

```
cd engine
cargo run --release
```

| Key | Scene |
|---|---|
| 1 | A point swept into a line, a square, a cube and a tesseract |
| 2 | A turning cube and a turning tesseract, as shadows |
| 3 | A 4D ball passing through 3D space |
| 4 | Points tracing worldlines through time |
| 5 | A fast ship against the nested bubble, with clocks, sliders and energy costs |

Drag to orbit, or in scene 5 drag the sliders and press M to match the bubble to the ship. Space to pause, left and right arrows to scrub through time, R to restart, Esc to quit.

To redraw the pictures in the notes, run `cargo run --release -- --screenshots ../notes/images` from `engine`.

To run the million-year solar system test from note 9, use `cargo run --release --example solar_system -- 1000000`. It takes about a minute.

The 4D geometry is in [engine/src/space.rs](engine/src/space.rs), and the time machine physics is in [engine/src/machine.rs](engine/src/machine.rs). Run `cargo test --all-targets` to check the calculations.
