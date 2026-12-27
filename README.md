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

Drag to orbit, space to pause, left and right arrows to scrub through time, R to restart, Esc to quit.

To redraw the pictures in the notes, run `cargo run --release -- --screenshots ../notes/images` from `engine`.

To run the million-year solar system test from note 9, use `cargo run --release --example solar_system -- 1000000`. It takes about a minute.

The 4D geometry is in [engine/src/space.rs](engine/src/space.rs).
