//! The geometry: points in 4D space, and how to flatten them down to a screen.
//!
//! Axes are x, y, z and w. All four are directions in space; time is separate.

pub type V4 = [f32; 4];

pub const X: usize = 0;
pub const Y: usize = 1;
pub const Z: usize = 2;
pub const W: usize = 3;

/// Rotation in 4D happens in a plane (two axes), not around a line.
pub fn rotate(mut p: V4, a: usize, b: usize, angle: f32) -> V4 {
    let (s, c) = angle.sin_cos();
    let (pa, pb) = (p[a], p[b]);
    p[a] = pa * c - pb * s;
    p[b] = pa * s + pb * c;
    p
}

/// Casts a shadow along one axis: that coordinate is lost, and whatever was
/// nearer to the viewer along it comes out larger. The same rule takes 4D to
/// 3D (along w) and 3D to 2D (along z).
pub fn flatten(mut p: V4, axis: usize, eye: f32) -> V4 {
    let scale = eye / (eye - p[axis]);
    for v in p.iter_mut() {
        *v *= scale;
    }
    p[axis] = 0.0;
    p
}

/// A point swept along each axis in turn. `extent[i]` runs from 0 (not swept
/// along that axis) to 1 (fully swept). Returns the corners and the edges
/// between them, leaving out axes that have no extent yet.
pub fn sweep(extent: [f32; 4]) -> (Vec<V4>, Vec<(usize, usize)>) {
    let axes: Vec<usize> = (0..4).filter(|&i| extent[i] > 0.0).collect();
    let count = 1 << axes.len();
    let mut corners = Vec::with_capacity(count);
    let mut edges = Vec::new();
    for corner in 0..count {
        let mut p = [-1.0; 4];
        for (bit, &axis) in axes.iter().enumerate() {
            if corner & (1 << bit) != 0 {
                p[axis] += 2.0 * extent[axis];
            } else {
                edges.push((corner, corner | (1 << bit)));
            }
        }
        corners.push(p);
    }
    (corners, edges)
}

/// Radius of the 3D slice of a 4D ball whose centre is `offset` away along w,
/// or None when the ball isn't touching our space.
pub fn ball_slice(radius: f32, offset: f32) -> Option<f32> {
    let squared = radius * radius - offset * offset;
    (squared >= 0.0).then(|| squared.sqrt())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn length(a: V4, b: V4) -> f32 {
        (0..4).map(|i| (a[i] - b[i]).powi(2)).sum::<f32>().sqrt()
    }

    #[test]
    fn each_sweep_gives_the_right_shape() {
        // (corners, edges) for point, line, square, cube, tesseract
        let expected = [(1, 0), (2, 1), (4, 4), (8, 12), (16, 32)];
        for (n, want) in expected.iter().enumerate() {
            let mut extent = [0.0; 4];
            extent[..n].fill(1.0);
            let (corners, edges) = sweep(extent);
            assert_eq!((corners.len(), edges.len()), *want);
        }
    }

    #[test]
    fn rotating_tesseract_is_rigid_but_its_shadow_is_not() {
        let (corners, edges) = sweep([1.0; 4]);
        let turned: Vec<V4> = corners.iter().map(|&p| rotate(p, X, W, 0.7)).collect();
        let shadow: Vec<V4> = turned.iter().map(|&p| flatten(p, W, 3.5)).collect();
        for &(a, b) in &edges {
            assert!((length(turned[a], turned[b]) - 2.0).abs() < 1e-5);
        }
        let lengths: Vec<f32> = edges.iter().map(|&(a, b)| length(shadow[a], shadow[b])).collect();
        let min = lengths.iter().cloned().fold(f32::MAX, f32::min);
        let max = lengths.iter().cloned().fold(f32::MIN, f32::max);
        assert!(max - min > 0.5);
    }

    #[test]
    fn ball_appears_swells_and_vanishes() {
        assert_eq!(ball_slice(1.0, -1.5), None);
        assert_eq!(ball_slice(1.0, -1.0), Some(0.0));
        assert_eq!(ball_slice(1.0, 0.0), Some(1.0));
        assert!((ball_slice(1.0, 0.6).unwrap() - 0.8).abs() < 1e-6);
        assert_eq!(ball_slice(1.0, 1.5), None);
    }
}
