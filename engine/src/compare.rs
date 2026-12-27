//! Scene 5: a fast ship against the nested bubble, with clocks and sliders.

use crate::machine::{layer_energy, ship_energy, ship_rate, Bubble, C, EARTH, WORLD_YEAR};
use crate::{centred, BACKGROUND, COOL, DIM, FAINT, WARM};
use macroquad::prelude::*;
use std::f32::consts::TAU;

/// Years at home for each second of viewing.
const YEARS_PER_SECOND: f64 = 0.5;

struct Slider {
    name: &'static str,
    min: f64,
    max: f64,
}

const SLIDERS: [Slider; 4] = [
    Slider { name: "Ship speed", min: 0.50, max: 0.99 },
    Slider { name: "Layer thickness", min: 0.0, max: 0.008 },
    Slider { name: "Masslessness of layer", min: 0.2, max: 1.0 },
    Slider { name: "Bubble radius", min: 1.0, max: 10.0 },
];

impl Slider {
    fn value_at(&self, fraction: f64) -> f64 {
        self.min + (self.max - self.min) * fraction.clamp(0.0, 1.0)
    }

    fn fraction(&self, value: f64) -> f64 {
        ((value - self.min) / (self.max - self.min)).clamp(0.0, 1.0)
    }
}

pub struct Compare {
    /// In the order of SLIDERS.
    values: [f64; 4],
    home: f64,
    ship: f64,
    inside: f64,
    held: Option<usize>,
}

impl Compare {
    pub fn new() -> Self {
        let mut c = Compare { values: [0.87, 0.0, 1.0, 2.0], home: 0.0, ship: 0.0, inside: 0.0, held: None };
        c.match_ship();
        c
    }

    pub fn set_speed(&mut self, speed: f64) {
        self.values[0] = speed;
    }

    pub fn set_thickness(&mut self, metres: f64) {
        self.values[1] = metres;
    }

    pub fn restart_clocks(&mut self) {
        (self.home, self.ship, self.inside) = (0.0, 0.0, 0.0);
    }

    fn bubble(&self) -> Bubble {
        Bubble { thickness: self.values[1], switched_off: self.values[2], radius: self.values[3] }
    }

    /// Sets the layer so the bubble slows time as much as the ship does, or as
    /// near as the slider allows.
    pub fn match_ship(&mut self) {
        let needed = self.bubble().thickness_for(ship_rate(self.values[0]));
        self.values[1] = needed.min(SLIDERS[1].max);
    }

    /// `seconds` can be negative, when scrubbing backwards.
    pub fn advance(&mut self, seconds: f64) {
        let years = seconds * YEARS_PER_SECOND;
        self.home += years;
        self.ship += years * ship_rate(self.values[0]);
        self.inside += years * self.bubble().rate().unwrap_or(0.0);
    }

    fn track(i: usize) -> Rect {
        let (w, h) = (screen_width(), screen_height());
        Rect::new(w * 0.04, h * (0.62 + 0.085 * i as f32), w * 0.36, 6.0)
    }

    pub fn mouse(&mut self) {
        let (x, y) = mouse_position();
        if is_mouse_button_pressed(MouseButton::Left) {
            self.held = (0..SLIDERS.len()).find(|&i| {
                let t = Self::track(i);
                x > t.x - 14.0 && x < t.x + t.w + 14.0 && (y - t.y - 3.0).abs() < 18.0
            });
        }
        if !is_mouse_button_down(MouseButton::Left) {
            self.held = None;
        }
        if let Some(i) = self.held {
            let t = Self::track(i);
            self.values[i] = SLIDERS[i].value_at(((x - t.x) / t.w) as f64);
        }
    }

    pub fn draw(&self) {
        let (w, h) = (screen_width(), screen_height());
        let rate = self.bubble().rate();
        let radius = (h * 0.10).min(w * 0.07);
        let y = h * 0.27;

        clock(w * 0.18, y, radius, self.home, WHITE);
        under_clock(w * 0.18, y + radius, "Home", &format!("{:.2} years", self.home), "", WHITE);

        let x = w * 0.5;
        let nose = radius * 1.75;
        draw_triangle(vec2(x + nose, y), vec2(x + radius * 0.6, y - radius * 0.94), vec2(x + radius * 0.6, y + radius * 0.94), COOL);
        disc(x, y, radius * 1.12, COOL);
        clock(x, y, radius, self.ship, COOL);
        let k = ship_rate(self.values[0]);
        let per = format!("1 year aboard = {:.2} at home", 1.0 / k);
        under_clock(x, y + radius, "On the ship", &format!("{:.2} years", self.ship), &per, COOL);

        let x = w * 0.82;
        let layer = 4.0 + 22.0 * SLIDERS[1].fraction(self.values[1]) as f32;
        disc(x, y, radius + layer, WARM);
        match rate {
            Some(k) => {
                clock(x, y, radius, self.inside, WARM);
                let per = format!("1 year inside = {:.2} at home", 1.0 / k);
                under_clock(x, y + radius, "In the bubble", &format!("{:.2} years", self.inside), &per, WARM);
            }
            None => {
                disc(x, y, radius + layer - 3.0, BLACK);
                under_clock(x, y + radius, "Black hole", "Too heavy: it fell inside", "its own horizon", WARM);
            }
        }

        for (i, s) in SLIDERS.iter().enumerate() {
            let t = Self::track(i);
            let v = self.values[i];
            let color = if i == 0 { COOL } else { WARM };
            let shown = match i {
                0 => format!("{:.1}% of light speed", v * 100.0),
                1 => format!("{:.2} mm", v * 1000.0),
                2 => format!("{:.0}% off", v * 100.0),
                _ => format!("{v:.1} m"),
            };
            draw_text(s.name, t.x, t.y - 12.0, 21.0, WHITE);
            let width = measure_text(&shown, None, 21, 1.0).width;
            draw_text(&shown, t.x + t.w - width, t.y - 12.0, 21.0, color);
            draw_rectangle(t.x, t.y, t.w, t.h, FAINT);
            let knob = t.x + t.w * s.fraction(v) as f32;
            draw_rectangle(t.x, t.y, knob - t.x, t.h, color);
            disc(knob, t.y + 3.0, 9.0, color);
        }

        let (left, a, b) = (w * 0.47, w * 0.65, w * 0.83);
        let row = |i: usize| h * (0.625 + 0.047 * i as f32);
        draw_text("Ship, 100 t", a, row(0), 22.0, COOL);
        draw_text("Bubble", b, row(0), 22.0, WARM);
        let ship = ship_energy(self.values[0]);
        let mass = self.bubble().mass();
        let energy = mass.map(|m| m * C * C);
        let or_dash = |v: Option<String>| v.unwrap_or_else(|| "-".to_string());
        let rows = [
            ("Time slowed by", format!("{:.2} times", 1.0 / k), or_dash(rate.map(|k| format!("{:.2} times", 1.0 / k)))),
            ("Energy (joules)", power(ship), or_dash(energy.map(power))),
            ("Years of world use", format!("{:.1}", ship / WORLD_YEAR), or_dash(energy.map(|e| power(e / WORLD_YEAR)))),
            ("Mass (Earths)", "tiny".to_string(), or_dash(mass.map(|m| format!("{:.0}", m / EARTH)))),
            ("Layer (J per m^3)", "none".to_string(), power(layer_energy(self.values[2]))),
        ];
        for (i, (name, ship, bubble)) in rows.iter().enumerate() {
            draw_text(name, left, row(i + 1), 20.0, DIM);
            draw_text(ship, a, row(i + 1), 20.0, WHITE);
            draw_text(bubble, b, row(i + 1), 20.0, WHITE);
        }
        if let Some(e) = energy.filter(|&e| e > 0.0) {
            let text = format!("The bubble takes {} times the ship's energy", power(e / ship));
            draw_text(&text, left, row(6) + 8.0, 21.0, WHITE);
        }
    }
}

fn power(v: f64) -> String {
    if v <= 0.0 {
        return "0".to_string();
    }
    let text = format!("{v:.2e}");
    let (digits, exponent) = text.split_once('e').unwrap();
    format!("{digits} x 10^{exponent}")
}

/// A smooth filled circle; the built-in one has visible corners at this size.
fn disc(x: f32, y: f32, radius: f32, color: Color) {
    draw_poly(x, y, 96, radius, 0.0, color);
}

/// One turn of the hand is one year.
fn clock(x: f32, y: f32, radius: f32, years: f64, color: Color) {
    disc(x, y, radius, BACKGROUND);
    draw_poly_lines(x, y, 96, radius, 0.0, 3.0, color);
    for i in 0..12 {
        let (s, c) = (TAU * i as f32 / 12.0).sin_cos();
        draw_line(x + s * radius * 0.84, y - c * radius * 0.84, x + s * radius * 0.94, y - c * radius * 0.94, 2.0, DIM);
    }
    let (s, c) = ((years.rem_euclid(1.0)) as f32 * TAU).sin_cos();
    draw_line(x, y, x + s * radius * 0.76, y - c * radius * 0.76, 4.0, color);
    disc(x, y, 5.0, color);
}

fn under_clock(x: f32, bottom: f32, name: &str, years: &str, per: &str, color: Color) {
    centred(name, x, bottom + 52.0, 25.0, color);
    centred(years, x, bottom + 80.0, 24.0, WHITE);
    centred(per, x, bottom + 105.0, 19.0, DIM);
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn sliders_convert_both_ways_and_stop_at_the_ends() {
        for s in &SLIDERS {
            assert_eq!(s.value_at(-3.0), s.min);
            assert!((s.value_at(7.0) - s.max).abs() < 1e-12);
            assert!((s.fraction(s.value_at(0.37)) - 0.37).abs() < 1e-12);
        }
    }

    #[test]
    fn matched_clocks_agree_and_rewind() {
        for speed in [0.6, 0.87, 0.90] {
            let mut c = Compare::new();
            c.set_speed(speed);
            c.match_ship();
            c.advance(10.0);
            assert!((c.home - 5.0).abs() < 1e-12);
            assert!((c.ship - 5.0 * ship_rate(speed)).abs() < 1e-9);
            assert!((c.ship - c.inside).abs() < 1e-9);
            c.advance(-10.0);
            assert!(c.inside.abs() < 1e-12);
        }
    }

    #[test]
    fn powers_read_properly() {
        assert_eq!(power(9.1e43), "9.10 x 10^43");
        assert_eq!(power(0.0), "0");
    }
}
