//! What happens to the planets if the nested bubble from note 8 is parked
//! between Earth and Jupiter? Run from `engine`:
//!
//!     cargo run --release --example solar_system -- 200000
//!
//! The number is how many years to simulate. A second number sets the step in
//! days (8 if left out); a smaller one checks that the answer doesn't depend on it. Method: Wisdom-Holman splitting
//! in democratic heliocentric coordinates (each planet's orbit round the Sun is
//! solved exactly, and the pulls between planets are added as small kicks).
//! Left out: Mercury, moons, and relativity's tiny effect on the orbits.
//! Units: AU, days, solar masses.

use std::f64::consts::TAU;

type V3 = [f64; 3];

const G: f64 = 0.01720209895 * 0.01720209895;
const YEAR: f64 = 365.25;
const BUBBLE_MASS: f64 = 1.0099e27 / 1.989e30;
const BUBBLE_ORBIT: f64 = 3.1;

/// Name, Sun's mass / its mass, then orbit at the year 2000: size (AU),
/// eccentricity, and in degrees tilt, mean longitude, perihelion, node.
const PLANETS: [(&str, f64, [f64; 6]); 7] = [
    ("Venus", 408523.71, [0.72333566, 0.00677672, 3.39467605, 181.97909950, 131.60246718, 76.67984255]),
    ("Earth", 328900.56, [1.00000261, 0.01671123, 0.0, 100.46457166, 102.93768193, 0.0]),
    ("Mars", 3098708.0, [1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891]),
    ("Jupiter", 1047.3486, [5.20288700, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909]),
    ("Saturn", 3497.898, [9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448]),
    ("Uranus", 22902.98, [19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.95427630, 74.01692503]),
    ("Neptune", 19412.24, [30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574]),
];

#[derive(Clone)]
struct Body {
    name: &'static str,
    mass: f64,
    pos: V3, // from the Sun
    vel: V3, // from the centre of mass of everything
}

fn dot(a: V3, b: V3) -> f64 {
    a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
}

fn from_orbit(mu: f64, [a, e, tilt, long, peri, node]: [f64; 6]) -> (V3, V3) {
    let (i, node_r, w) = (tilt.to_radians(), node.to_radians(), (peri - node).to_radians());
    let m = (long - peri).to_radians().rem_euclid(TAU);
    let mut ecc = m;
    for _ in 0..50 {
        ecc -= (ecc - e * ecc.sin() - m) / (1.0 - e * ecc.cos());
    }
    let n = (mu / a.powi(3)).sqrt();
    let b = a * (1.0 - e * e).sqrt();
    let rate = n / (1.0 - e * ecc.cos());
    let turn = |x: f64, y: f64| {
        let (u, v) = (x * w.cos() - y * w.sin(), x * w.sin() + y * w.cos());
        let (v, z) = (v * i.cos(), v * i.sin());
        [u * node_r.cos() - v * node_r.sin(), u * node_r.sin() + v * node_r.cos(), z]
    };
    (
        turn(a * (ecc.cos() - e), b * ecc.sin()),
        turn(-a * rate * ecc.sin(), b * rate * ecc.cos()),
    )
}

/// Moves a body along its exact orbit round the Sun. False if it is escaping.
fn kepler(pos: &mut V3, vel: &mut V3, mu: f64, dt: f64) -> bool {
    let r0 = dot(*pos, *pos).sqrt();
    let a = 1.0 / (2.0 / r0 - dot(*vel, *vel) / mu);
    if a <= 0.0 || !a.is_finite() {
        return false;
    }
    let n = (mu / a.powi(3)).sqrt();
    let (ec, es) = (1.0 - r0 / a, dot(*pos, *vel) / (n * a * a));
    let mut x = n * dt;
    for _ in 0..30 {
        let (s, c) = x.sin_cos();
        let change = (x - ec * s + es * (1.0 - c) - n * dt) / (1.0 - ec * c + es * s);
        x -= change;
        if change.abs() < 1e-14 {
            break;
        }
    }
    let (s, c) = x.sin_cos();
    let r = a * (1.0 - ec * c + es * s);
    let f = a / r0 * (c - 1.0) + 1.0;
    let g = dt + (s - x) / n;
    let fd = -a * a / (r * r0) * n * s;
    let gd = a / r * (c - 1.0) + 1.0;
    let (p, v) = (*pos, *vel);
    for k in 0..3 {
        pos[k] = f * p[k] + g * v[k];
        vel[k] = fd * p[k] + gd * v[k];
    }
    true
}

fn kick(bodies: &mut [Body], dt: f64) {
    for i in 0..bodies.len() {
        for j in i + 1..bodies.len() {
            let mut d = [0.0; 3];
            for k in 0..3 {
                d[k] = bodies[j].pos[k] - bodies[i].pos[k];
            }
            let r2 = dot(d, d);
            let pull = G * dt / (r2 * r2.sqrt());
            let (mi, mj) = (bodies[i].mass, bodies[j].mass);
            for k in 0..3 {
                bodies[i].vel[k] += pull * mj * d[k];
                bodies[j].vel[k] -= pull * mi * d[k];
            }
        }
    }
}

fn momentum(bodies: &[Body]) -> V3 {
    let mut p = [0.0; 3];
    for b in bodies {
        for k in 0..3 {
            p[k] += b.mass * b.vel[k];
        }
    }
    p
}

/// Accounts for the Sun's own wobble.
fn shift(bodies: &mut [Body], dt: f64) {
    let p = momentum(bodies);
    for b in bodies.iter_mut() {
        for k in 0..3 {
            b.pos[k] += dt * p[k];
        }
    }
}

fn energy(bodies: &[Body]) -> f64 {
    let p = momentum(bodies);
    let mut e = dot(p, p) / 2.0;
    for (i, b) in bodies.iter().enumerate() {
        e += b.mass * dot(b.vel, b.vel) / 2.0 - G * b.mass / dot(b.pos, b.pos).sqrt();
        for o in &bodies[i + 1..] {
            let d = [b.pos[0] - o.pos[0], b.pos[1] - o.pos[1], b.pos[2] - o.pos[2]];
            e -= G * b.mass * o.mass / dot(d, d).sqrt();
        }
    }
    e
}

/// Orbit size and eccentricity, as seen from the Sun.
fn shape(b: &Body, p: V3) -> (f64, f64) {
    let mu = G * (1.0 + b.mass);
    let v = [b.vel[0] + p[0], b.vel[1] + p[1], b.vel[2] + p[2]];
    let r = dot(b.pos, b.pos).sqrt();
    let (v2, rv) = (dot(v, v), dot(b.pos, v));
    let a = 1.0 / (2.0 / r - v2 / mu);
    let e2 = (1.0 - r / a).powi(2) + rv * rv / (mu * a);
    (a, e2.max(0.0).sqrt())
}

fn simulate(label: String, bubble_angle: Option<f64>, years: f64, step_days: f64) -> String {
    let mut bodies: Vec<Body> = PLANETS
        .iter()
        .map(|&(name, ratio, orbit)| {
            let mass = 1.0 / ratio;
            let (pos, vel) = from_orbit(G * (1.0 + mass), orbit);
            Body { name, mass, pos, vel }
        })
        .collect();
    if let Some(angle) = bubble_angle {
        let orbit = [BUBBLE_ORBIT, 0.0, 1.30439695, angle, 0.0, 100.47390909];
        let (pos, vel) = from_orbit(G * (1.0 + BUBBLE_MASS), orbit);
        bodies.push(Body { name: "Bubble", mass: BUBBLE_MASS, pos, vel });
    }
    // Switch velocities from "relative to the Sun" to "relative to the centre of mass".
    let total: f64 = 1.0 + bodies.iter().map(|b| b.mass).sum::<f64>();
    let p = momentum(&bodies);
    for b in bodies.iter_mut() {
        for k in 0..3 {
            b.vel[k] -= p[k] / total;
        }
    }

    let start_energy = energy(&bodies);
    let mut range = vec![(f64::MAX, f64::MIN, 0.0_f64); bodies.len()];
    let steps = (years * YEAR / step_days) as u64;
    let mut outcome = format!("all bound after {years:.0} years");
    'run: for step in 0..steps {
        kick(&mut bodies, step_days / 2.0);
        shift(&mut bodies, step_days / 2.0);
        for b in bodies.iter_mut() {
            if !kepler(&mut b.pos, &mut b.vel, G, step_days) {
                outcome = format!("{} thrown out after {:.0} years", b.name, step as f64 * step_days / YEAR);
                break 'run;
            }
        }
        shift(&mut bodies, step_days / 2.0);
        kick(&mut bodies, step_days / 2.0);
        if step % 500 == 0 {
            let p = momentum(&bodies);
            for (b, r) in bodies.iter().zip(range.iter_mut()) {
                let (a, e) = shape(b, p);
                *r = (r.0.min(a), r.1.max(a), r.2.max(e));
            }
        }
    }

    let drift = ((energy(&bodies) - start_energy) / start_energy).abs();
    let mut out = format!("{label}: {outcome} (energy error {drift:.0e})\n");
    for (b, r) in bodies.iter().zip(&range) {
        out += &format!("  {:8} orbit {:7.4} to {:7.4} AU   greatest eccentricity {:.3}\n", b.name, r.0, r.1, r.2);
    }
    out
}

fn main() {
    let years: f64 = std::env::args().nth(1).and_then(|a| a.parse().ok()).unwrap_or(20000.0);
    let step_days: f64 = std::env::args().nth(2).and_then(|a| a.parse().ok()).unwrap_or(8.0);
    let mut runs = vec![("Today's solar system".to_string(), None)];
    for angle in [0.0, 90.0, 180.0, 270.0] {
        runs.push((format!("Bubble at {BUBBLE_ORBIT} AU, starting angle {angle}"), Some(angle)));
    }
    let threads: Vec<_> = runs
        .into_iter()
        .map(|(label, angle)| std::thread::spawn(move || simulate(label, angle, years, step_days)))
        .collect();
    for t in threads {
        println!("{}", t.join().unwrap());
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn every_planet_comes_back_after_one_orbit() {
        for (name, _, orbit) in PLANETS {
            let (start_pos, start_vel) = from_orbit(G, orbit);
            let (mut pos, mut vel) = (start_pos, start_vel);
            let period = TAU * (orbit[0].powi(3) / G).sqrt();
            for _ in 0..40 {
                assert!(kepler(&mut pos, &mut vel, G, period / 40.0));
            }
            for k in 0..3 {
                assert!((pos[k] - start_pos[k]).abs() < 1e-9 * orbit[0], "{name}");
                assert!((vel[k] - start_vel[k]).abs() < 1e-9, "{name}");
            }
        }
    }
}
