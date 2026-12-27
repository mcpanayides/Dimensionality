mod compare;
mod machine;
mod space;

use compare::Compare;
use macroquad::prelude::*;
use space::{ball_slice, flatten, rotate, sweep, V4, W, X, Y, Z};
use std::f32::consts::{PI, TAU};

const BACKGROUND: Color = Color::new(0.05, 0.06, 0.09, 1.0);
const COOL: Color = Color::new(0.30, 0.75, 0.95, 1.0);
const WARM: Color = Color::new(1.00, 0.62, 0.25, 1.0);
const DIM: Color = Color::new(0.55, 0.60, 0.68, 1.0);
const FAINT: Color = Color::new(0.55, 0.60, 0.68, 0.35);

/// How far the viewer sits along w and along z when flattening.
const EYE_W: f32 = 3.5;
const EYE_Z: f32 = 7.0;

#[derive(Clone, Copy, PartialEq)]
enum Scene {
    Sweep,
    Tesseract,
    Ball,
    Worldline,
    Machines,
}

const SCENES: [(Scene, KeyCode, &str, &str); 5] = [
    (Scene::Sweep, KeyCode::Key1, "sweep", "Each dimension is the last one, swept in a new direction"),
    (Scene::Tesseract, KeyCode::Key2, "tesseract", "Nothing is collapsing: both shapes are rigid, only their shadows change"),
    (Scene::Ball, KeyCode::Key3, "ball", "A 4D ball passing through our space"),
    (Scene::Worldline, KeyCode::Key4, "worldline", "Points have no size, but their histories have length"),
    (Scene::Machines, KeyCode::Key5, "machines", "Two ways to the future: move fast, or sit inside something heavy"),
];

/// Places flattened points on part of the screen, seen from an orbiting angle.
struct View {
    centre: Vec2,
    scale: f32,
    yaw: f32,
    pitch: f32,
}

impl View {
    fn point(&self, p: V4) -> Vec2 {
        let p = flatten(p, W, EYE_W);
        let p = rotate(p, X, Z, self.yaw);
        let p = rotate(p, Y, Z, self.pitch);
        let p = flatten(p, Z, EYE_Z);
        self.centre + vec2(p[X], -p[Y]) * self.scale
    }

    fn line(&self, a: V4, b: V4, thickness: f32, color: Color) {
        let (a, b) = (self.point(a), self.point(b));
        draw_line(a.x, a.y, b.x, b.y, thickness, color);
    }

    fn dot(&self, p: V4, radius: f32, color: Color) {
        let p = self.point(p);
        draw_circle(p.x, p.y, radius, color);
    }

    /// Colour shows position along w: blue at one end, orange at the other.
    fn wireframe(&self, corners: &[V4], edges: &[(usize, usize)]) {
        for &(a, b) in edges {
            let w = (corners[a][W] + corners[b][W]) / 2.0;
            self.line(corners[a], corners[b], 2.5, w_color(w));
        }
        for &p in corners {
            self.dot(p, 5.0, w_color(p[W]));
        }
    }

    fn sphere(&self, radius: f32, color: Color) {
        const STEPS: usize = 40;
        let at = |lat: f32, lon: f32| {
            [radius * lat.cos() * lon.cos(), radius * lat.sin(), radius * lat.cos() * lon.sin(), 0.0]
        };
        for i in 0..STEPS {
            let (a, b) = (i as f32 / STEPS as f32, (i + 1) as f32 / STEPS as f32);
            for ring in 1..8 {
                let lat = PI * (ring as f32 / 8.0 - 0.5);
                self.line(at(lat, a * TAU), at(lat, b * TAU), 1.5, color);
            }
            for ring in 0..8 {
                let lon = PI * ring as f32 / 8.0;
                self.line(at(a * TAU, lon), at(b * TAU, lon), 1.5, color);
            }
        }
    }
}

fn w_color(w: f32) -> Color {
    let t = ((w + 1.0) / 2.0).clamp(0.0, 1.0);
    Color::new(
        COOL.r + (WARM.r - COOL.r) * t,
        COOL.g + (WARM.g - COOL.g) * t,
        COOL.b + (WARM.b - COOL.b) * t,
        1.0,
    )
}

fn centred(text: &str, x: f32, y: f32, size: f32, color: Color) {
    let width = measure_text(text, None, size as u16, 1.0).width;
    draw_text(text, x - width / 2.0, y, size, color);
}

fn draw_scene(scene: Scene, time: f32, yaw: f32, pitch: f32, machines: &Compare) {
    let (w, h) = (screen_width(), screen_height());
    let unit = w.min(h * 1.5);
    let view = |x: f32, scale: f32| View {
        centre: vec2(w * x, h * 0.47),
        scale: unit * scale,
        yaw,
        pitch,
    };
    let label_y = h * 0.87;

    match scene {
        Scene::Machines => machines.draw(),
        Scene::Sweep => {
            // One second as a point, two seconds per sweep, then hold the result.
            let t = ((time % 12.0) - 1.0).max(0.0) / 2.0;
            let mut extent = [0.0; 4];
            for (axis, e) in extent.iter_mut().enumerate() {
                *e = ((t - axis as f32) / 0.6).clamp(0.0, 1.0);
            }
            let (corners, edges) = sweep(extent);
            view(0.5, 0.10).wireframe(&corners, &edges);
            let label = match corners.len() {
                1 => "0D: a point. It exists, but has no extent",
                2 => "1D: a line. Length",
                4 => "2D: a square. Length and breadth",
                8 => "3D: a cube. Length, breadth and height",
                _ => "4D: a tesseract. Swept along w (blue to orange)",
            };
            centred(label, w / 2.0, label_y, 28.0, WHITE);
        }
        Scene::Tesseract => {
            let (corners, edges) = sweep([1.0, 1.0, 1.0, 0.0]);
            // Put the cube at w = 0, then turn it in the x-z plane.
            let cube: Vec<V4> = corners
                .iter()
                .map(|p| rotate([p[X], p[Y], p[Z], 0.0], X, Z, time * 0.6))
                .collect();
            let front = View { yaw: 0.0, pitch: 0.0, ..view(0.25, 0.085) };
            for &(a, b) in &edges {
                front.line(cube[a], cube[b], 2.5, COOL);
            }
            for &p in &cube {
                front.dot(p, 5.0, COOL);
            }

            let (corners, edges) = sweep([1.0; 4]);
            let turned: Vec<V4> = corners.iter().map(|&p| rotate(p, X, W, time * 0.6)).collect();
            view(0.72, 0.085).wireframe(&turned, &edges);

            centred("3D cube turning, flattened to 2D", w * 0.25, label_y, 24.0, WHITE);
            centred("4D tesseract turning, flattened to 3D", w * 0.72, label_y, 24.0, WHITE);
        }
        Scene::Ball => {
            const RADIUS: f32 = 1.2;
            const TRAVEL: f32 = 1.6;
            let offset = -TRAVEL + 2.0 * TRAVEL * (time % 8.0) / 8.0;
            let slice = ball_slice(RADIUS, offset);

            let ours = view(0.28, 0.13);
            if let Some(r) = slice {
                ours.sphere(r, COOL);
                ours.dot([0.0; 4], 3.0, COOL);
            }

            // Side-on view with w drawn upwards; our space is the horizontal line.
            let (cx, cy, s) = (w * 0.74, h * 0.5, unit * 0.09);
            draw_poly_lines(cx, cy - offset * s, 96, RADIUS * s, 0.0, 2.5, WARM);
            draw_line(cx - 2.0 * s, cy, cx + 2.0 * s, cy, 2.0, DIM);
            if let Some(r) = slice {
                draw_line(cx - r * s, cy, cx + r * s, cy, 5.0, COOL);
            }

            let size = match slice {
                Some(r) => format!("What we see: a sphere, radius {r:.2}"),
                None => "What we see: nothing".to_string(),
            };
            centred(&size, w * 0.28, label_y, 24.0, WHITE);
            centred("Side-on: the ball never changes size", w * 0.74, label_y, 24.0, WHITE);
        }
        Scene::Worldline => {
            // Height is time here. This is the one scene where time gets an axis.
            let now = (time % 8.0) / 8.0;
            let v = view(0.5, 0.16);
            let still = |t: f32| [-0.7, 2.4 * t - 1.2, 0.0, 0.0];
            let moving = |t: f32| {
                let angle = t * TAU * 2.0;
                [0.6 + 0.35 * angle.cos(), 2.4 * t - 1.2, 0.35 * angle.sin(), 0.0]
            };
            let y = still(now)[Y];
            let plane = [[-1.3, y, -0.8, 0.0], [1.3, y, -0.8, 0.0], [1.3, y, 0.8, 0.0], [-1.3, y, 0.8, 0.0]];
            for i in 0..4 {
                v.line(plane[i], plane[(i + 1) % 4], 1.5, FAINT);
            }
            const STEPS: usize = 160;
            for i in 0..STEPS {
                let (a, b) = (now * i as f32 / STEPS as f32, now * (i + 1) as f32 / STEPS as f32);
                v.line(still(a), still(b), 2.5, COOL);
                v.line(moving(a), moving(b), 2.5, WARM);
            }
            v.dot(still(now), 6.0, COOL);
            v.dot(moving(now), 6.0, WARM);
            centred(
                "Up is time, the outline is now. Blue stays put, orange circles",
                w / 2.0,
                label_y,
                24.0,
                WHITE,
            );
        }
    }
}

fn draw_frame(index: usize, time: f32, yaw: f32, pitch: f32, machines: &Compare) {
    clear_background(BACKGROUND);
    draw_scene(SCENES[index].0, time, yaw, pitch, machines);
    draw_text(SCENES[index].3, 24.0, 42.0, 30.0, WHITE);
    let keys = if SCENES[index].0 == Scene::Machines {
        "1-5 scene   drag the sliders   M match bubble to ship   space pause   left/right scrub   R restart   Esc quit"
    } else {
        "1-5 scene   drag to orbit   space pause   left/right scrub   R restart   Esc quit"
    };
    draw_text(
        keys,
        24.0,
        screen_height() - 22.0,
        20.0,
        DIM,
    );
}

fn window() -> Conf {
    Conf {
        window_title: "Dimensionality".to_string(),
        window_width: 1200,
        window_height: 760,
        sample_count: 4,
        ..Default::default()
    }
}

#[macroquad::main(window)]
async fn main() {
    const START_YAW: f32 = 0.5;
    const START_PITCH: f32 = 0.35;

    // `--screenshots <folder>` saves one picture per scene, then exits.
    let args: Vec<String> = std::env::args().collect();
    if args.get(1).map(String::as_str) == Some("--screenshots") {
        let Some(folder) = args.get(2) else {
            eprintln!("usage: dimensionality --screenshots <folder>");
            std::process::exit(2);
        };
        next_frame().await;
        let mut fast = Compare::new();
        fast.set_speed(0.90);
        fast.match_ship();
        fast.advance(7.0);
        let mut collapsed = Compare::new();
        collapsed.set_thickness(0.0025);
        collapsed.advance(7.0);
        let shots = [
            (0, 11.0, "sweep", &fast),
            (1, 1.1, "tesseract", &fast),
            (2, 2.9, "ball", &fast),
            (3, 7.0, "worldline", &fast),
            (4, 0.0, "machines", &fast),
            (4, 0.0, "machines-collapsed", &collapsed),
        ];
        for (scene, time, name, machines) in shots {
            draw_frame(scene, time, START_YAW, START_PITCH, machines);
            set_default_camera(); // flushes the drawing so it can be read back
            get_screen_data().export_png(&format!("{folder}/{name}.png"));
            next_frame().await;
        }
        return;
    }

    let (mut index, mut time, mut paused) = (0, 0.0_f32, false);
    let (mut yaw, mut pitch) = (START_YAW, START_PITCH);
    let mut last_mouse = mouse_position();
    let mut machines = Compare::new();

    while !is_key_pressed(KeyCode::Escape) {
        for (i, scene) in SCENES.iter().enumerate() {
            if is_key_pressed(scene.1) {
                (index, time) = (i, 0.0);
                machines.restart_clocks();
            }
        }
        if is_key_pressed(KeyCode::Space) {
            paused = !paused;
        }
        if is_key_pressed(KeyCode::R) {
            (time, yaw, pitch) = (0.0, START_YAW, START_PITCH);
            machines.restart_clocks();
        }
        if is_key_pressed(KeyCode::M) {
            machines.match_ship();
        }

        let dt = get_frame_time();
        let before = time;
        if is_key_down(KeyCode::Right) {
            time += dt * 2.0;
        } else if is_key_down(KeyCode::Left) {
            time = (time - dt * 2.0).max(0.0);
        } else if !paused {
            time += dt;
        }

        let mouse = mouse_position();
        if SCENES[index].0 == Scene::Machines {
            machines.mouse();
            machines.advance((time - before) as f64);
        } else if is_mouse_button_down(MouseButton::Left) {
            yaw += (mouse.0 - last_mouse.0) * 0.008;
            pitch = (pitch + (mouse.1 - last_mouse.1) * 0.008).clamp(-1.5, 1.5);
        }
        last_mouse = mouse;

        draw_frame(index, time, yaw, pitch, &machines);
        next_frame().await;
    }
}
