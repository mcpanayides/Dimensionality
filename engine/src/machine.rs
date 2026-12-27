//! The physics of the two forward time machines in notes 8 to 10: a fast ship,
//! and a person inside a thin, heavy, massless layer. SI units throughout.
//!
//! "Rate" is how fast the traveller's clock runs compared with home: 0.5 means
//! half a year passes for them in each year at home.

use std::f64::consts::PI;

pub const C: f64 = 2.99792458e8;
pub const G: f64 = 6.6743e-11;
pub const EARTH: f64 = 5.972e24;
/// Energy the whole world uses in a year, roughly.
pub const WORLD_YEAR: f64 = 6.2e20;
pub const SHIP_MASS: f64 = 1.0e5;

/// Energy per cubic metre of space with the Higgs field fully off, in the
/// simplest version of the theory: (Higgs mass)^2 (field strength)^2 / 8.
pub fn field_off_energy() -> f64 {
    const GEV4: f64 = 2.0852e37; // one GeV^4 in J/m^3
    125.0_f64.powi(2) * 246.0_f64.powi(2) / 8.0 * GEV4
}

/// The same when the field is only partly off: 0 is normal space, 1 is off.
pub fn layer_energy(switched_off: f64) -> f64 {
    let field = 1.0 - switched_off;
    field_off_energy() * (1.0 - field * field).powi(2)
}

pub fn ship_rate(speed: f64) -> f64 {
    (1.0 - speed * speed).sqrt()
}

/// Energy to bring the ship up to speed (a fraction of light speed), once.
pub fn ship_energy(speed: f64) -> f64 {
    SHIP_MASS * C * C * (1.0 / ship_rate(speed) - 1.0)
}

#[derive(Clone, Copy)]
pub struct Bubble {
    /// Metres.
    pub radius: f64,
    /// Metres.
    pub thickness: f64,
    /// 0 is normal space, 1 is the Higgs field fully off.
    pub switched_off: f64,
}

impl Bubble {
    /// Clock rate inside, or None once the bubble is inside its own horizon.
    ///
    /// For a thin shell, Einstein's equations give rate = 1 - G m / (R c^2),
    /// where m is the layer's own energy (divided by c^2) added up on the spot.
    pub fn rate(&self) -> Option<f64> {
        let area = 4.0 * PI * self.radius * self.radius;
        let own_mass = area * self.thickness * layer_energy(self.switched_off) / (C * C);
        let rate = 1.0 - G * own_mass / (self.radius * C * C);
        (rate > 0.0).then_some(rate)
    }

    /// Mass as felt from far away. It is less than the layer's own mass,
    /// because the layer's gravity counts as negative energy.
    pub fn mass(&self) -> Option<f64> {
        self.rate().map(|k| mass_for_rate(self.radius, k))
    }

    /// How thick the layer must be to reach a given clock rate.
    pub fn thickness_for(&self, rate: f64) -> f64 {
        let own_mass = (1.0 - rate) * self.radius * C * C / G;
        own_mass * C * C / (4.0 * PI * self.radius.powi(2) * layer_energy(self.switched_off))
    }
}

/// From rate = sqrt(1 - 2 G M / (R c^2)), solved for M.
pub fn mass_for_rate(radius: f64, rate: f64) -> f64 {
    radius * C * C * (1.0 - rate * rate) / (2.0 * G)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn close(a: f64, b: f64, tolerance: f64) {
        assert!((a / b - 1.0).abs() < tolerance, "{a:e} is not close to {b:e}");
    }

    const NOTE_8: Bubble = Bubble { radius: 2.0, thickness: 0.0, switched_off: 1.0 };

    #[test]
    fn ship_matches_known_values() {
        close(ship_rate(0.6), 0.8, 1e-12); // the textbook 3-4-5 case
        close(ship_rate(0.75_f64.sqrt()), 0.5, 1e-12);
        close(ship_energy(0.75_f64.sqrt()), SHIP_MASS * C * C, 1e-12);
        // At everyday speeds it must agree with half m v squared.
        let v = 1e-4;
        close(ship_energy(v), 0.5 * SHIP_MASS * (v * C).powi(2), 1e-6);
    }

    /// Adds the energy up push by push instead of using the formula.
    #[test]
    fn ship_energy_agrees_with_adding_up_the_work() {
        for target in [0.87, 0.90] {
            let steps = 200_000;
            let dv = target / steps as f64;
            let work: f64 = (0..steps)
                .map(|i| {
                    let v = (i as f64 + 0.5) * dv;
                    SHIP_MASS * C * C * v / (1.0 - v * v).powf(1.5) * dv
                })
                .sum();
            close(work, ship_energy(target), 1e-6);
        }
    }

    /// Builds the bubble from thin dustings of energy. Each one, lowered to the
    /// surface, adds less to the outside mass because time runs slowly there.
    #[test]
    fn bubble_agrees_with_building_it_layer_by_layer() {
        let r = NOTE_8.radius;
        let own_total = 0.5 * r * C * C / G;
        let steps = 200_000;
        let dm = own_total / steps as f64;
        let mut outside = 0.0;
        for _ in 0..steps {
            outside += dm * (1.0 - 2.0 * G * outside / (r * C * C)).sqrt();
        }
        let bubble = Bubble { thickness: NOTE_8.thickness_for(0.5), ..NOTE_8 };
        close(bubble.rate().unwrap(), 0.5, 1e-9);
        close(outside, bubble.mass().unwrap(), 1e-4);
    }

    #[test]
    fn light_bubbles_agree_with_ordinary_gravity() {
        let b = Bubble { thickness: 1e-9, ..NOTE_8 };
        let own = 4.0 * PI * 4.0 * 1e-9 * field_off_energy() / (C * C);
        close(b.mass().unwrap(), own, 1e-5);
    }

    #[test]
    fn numbers_quoted_in_the_notes() {
        close(field_off_energy(), 2.46e45, 0.01);
        close(NOTE_8.thickness_for(0.5) * 1e3, 0.98, 0.01);
        close(NOTE_8.thickness_for(0.0) * 1e3, 1.96, 0.01);
        close(mass_for_rate(2.0, 0.5) / EARTH, 169.0, 0.01);
        close(mass_for_rate(2.0, 0.5) * C * C, 9.1e43, 0.01);
        close(ship_energy(0.75_f64.sqrt()), 9.0e21, 0.01);
    }

    #[test]
    fn too_thick_a_layer_is_a_black_hole() {
        let edge = NOTE_8.thickness_for(0.0);
        assert!(Bubble { thickness: edge * 0.999, ..NOTE_8 }.rate().is_some());
        assert!(Bubble { thickness: edge * 1.001, ..NOTE_8 }.rate().is_none());
    }

    #[test]
    fn a_denser_layer_is_thinner_but_costs_the_same() {
        let weak = Bubble { switched_off: 0.5, ..NOTE_8 };
        let (a, b) = (NOTE_8.thickness_for(0.4), weak.thickness_for(0.4));
        assert!(b > a * 1.5);
        let full = Bubble { thickness: a, ..NOTE_8 }.mass().unwrap();
        close(Bubble { thickness: b, ..weak }.mass().unwrap(), full, 1e-9);
        assert_eq!(layer_energy(0.0), 0.0);
    }
}
