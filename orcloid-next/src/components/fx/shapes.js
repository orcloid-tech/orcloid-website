/**
 * Particle shape library. Every generator fills exactly `n` points (x, y, z)
 * in a space roughly 5 units across, centred on the origin.
 * Seeded randomness keeps shapes identical between visits.
 */

function rng(seed = 1) {
    let s = seed >>> 0;
    return () => {
        s = (s + 0x6d2b79f5) >>> 0;
        let t = s;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const TAU = Math.PI * 2;

function make(n, seed, fn) {
    const out = new Float32Array(n * 3);
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
        const [x, y, z] = fn(i, r, n);
        out[i * 3] = x;
        out[i * 3 + 1] = y;
        out[i * 3 + 2] = z;
    }
    return out;
}

const gauss = (r) => (r() + r() + r() - 1.5) / 1.5;

/* ---------------------------------------------------------------- */

export const sphere = (n, radius = 2.1) =>
    make(n, 11, (i, r) => {
        // fibonacci shell with a soft inner core
        const shell = i % 5 !== 0;
        const k = shell ? i : r() * n;
        const phi = Math.acos(1 - (2 * (k + 0.5)) / n);
        const th = Math.PI * (1 + Math.sqrt(5)) * k;
        const rad = shell ? radius : radius * Math.cbrt(r()) * 0.85;
        return [rad * Math.sin(phi) * Math.cos(th), rad * Math.cos(phi), rad * Math.sin(phi) * Math.sin(th)];
    });

export const globe = (n, radius = 2.2) =>
    make(n, 12, (i, r) => {
        const t = r();
        if (t < 0.18) {
            // orbit ring
            const a = r() * TAU;
            const rr = radius * 1.45 + gauss(r) * 0.04;
            const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
            const tilt = 0.42;
            return [x, z * Math.sin(tilt), z * Math.cos(tilt)];
        }
        if (t < 0.55) {
            // latitude rings
            const lat = (Math.floor(r() * 13) / 12 - 0.5) * Math.PI * 0.94;
            const a = r() * TAU;
            return [Math.cos(lat) * Math.cos(a) * radius, Math.sin(lat) * radius, Math.cos(lat) * Math.sin(a) * radius];
        }
        if (t < 0.85) {
            // longitude meridians
            const lon = (Math.floor(r() * 16) / 16) * TAU;
            const lat = (r() - 0.5) * Math.PI;
            return [Math.cos(lat) * Math.cos(lon) * radius, Math.sin(lat) * radius, Math.cos(lat) * Math.sin(lon) * radius];
        }
        // random surface dust
        const u = r() * 2 - 1, a = r() * TAU, s = Math.sqrt(1 - u * u);
        return [s * Math.cos(a) * radius, u * radius, s * Math.sin(a) * radius];
    });

export const galaxy = (n) =>
    make(n, 13, (i, r) => {
        const arms = 3;
        const arm = i % arms;
        const d = Math.pow(r(), 0.7) * 3.4;
        const a = (arm / arms) * TAU + d * 1.25 + gauss(r) * (0.5 / (d + 0.6));
        const spread = 0.12 + d * 0.05;
        return [Math.cos(a) * d + gauss(r) * spread, gauss(r) * (0.18 - d * 0.03), Math.sin(a) * d + gauss(r) * spread];
    });

export const torus = (n, R = 1.9, rad = 0.38) =>
    make(n, 14, (i, r) => {
        const u = r() * TAU, v = r() * TAU;
        const rr = rad * (0.75 + r() * 0.25);
        return [(R + rr * Math.cos(v)) * Math.cos(u), rr * Math.sin(v), (R + rr * Math.cos(v)) * Math.sin(u)];
    });

export const torusKnot = (n, p = 2, q = 3) =>
    make(n, 15, (i, r) => {
        const t = r() * TAU;
        const R = 1.35, tube = 0.3 * (0.6 + r() * 0.4);
        const cx = (R + 0.55 * Math.cos(q * t)) * Math.cos(p * t);
        const cy = (R + 0.55 * Math.cos(q * t)) * Math.sin(p * t);
        const cz = 0.55 * Math.sin(q * t);
        const a = r() * TAU;
        return [cx + Math.cos(a) * tube * 0.7, cy + Math.sin(a) * tube * 0.7, cz + Math.cos(a + 1.3) * tube];
    });

export const helix = (n) =>
    make(n, 16, (i, r) => {
        const len = 6.4;
        const t = r();
        const y = (t - 0.5) * len;
        const a = t * TAU * 2.6;
        const kind = r();
        if (kind < 0.2) {
            // base-pair rungs
            const s = r() * 2 - 1;
            const step = Math.round(t * 46) / 46;
            const ya = (step - 0.5) * len, aa = step * TAU * 2.6;
            return [Math.cos(aa) * s, ya, Math.sin(aa) * s];
        }
        const off = kind < 0.6 ? 0 : Math.PI;
        const rad = 1 + gauss(r) * 0.05;
        return [Math.cos(a + off) * rad + gauss(r) * 0.03, y, Math.sin(a + off) * rad + gauss(r) * 0.03];
    });

export const wave = (n) =>
    make(n, 17, (i) => {
        const cols = Math.ceil(Math.sqrt(n * 2.2));
        const rows = Math.ceil(n / cols);
        const cx = i % cols, cz = Math.floor(i / cols);
        const x = (cx / cols - 0.5) * 11;
        const z = (cz / rows - 0.5) * 5;
        const y = Math.sin(x * 0.7) * 0.35 + Math.cos(z * 1.2 + x * 0.3) * 0.25;
        return [x, y - 0.4, z];
    });

function boxPoint(r, cx, cy, cz, s) {
    // point on the edges (70%) or faces of a cube
    const h = s / 2;
    if (r() < 0.7) {
        const axis = Math.floor(r() * 3);
        const a = (r() < 0.5 ? -h : h), b = (r() < 0.5 ? -h : h);
        const t = (r() - 0.5) * s;
        if (axis === 0) return [cx + t, cy + a, cz + b];
        if (axis === 1) return [cx + a, cy + t, cz + b];
        return [cx + a, cy + b, cz + t];
    }
    const face = Math.floor(r() * 6);
    const u = (r() - 0.5) * s, v = (r() - 0.5) * s;
    const sign = face % 2 ? h : -h;
    if (face < 2) return [cx + sign, cy + u, cz + v];
    if (face < 4) return [cx + u, cy + sign, cz + v];
    return [cx + u, cy + v, cz + sign];
}

export const cubes = (n) =>
    make(n, 18, (i, r) => {
        // a chain of blocks with links between them
        const count = 5;
        const k = i % (count + 1);
        if (k === count) {
            const seg = Math.floor(r() * (count - 1));
            const t = r();
            const p0 = blockPos(seg), p1 = blockPos(seg + 1);
            return [p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t, p0[2] + (p1[2] - p0[2]) * t];
        }
        const [x, y, z] = blockPos(k);
        return boxPoint(r, x, y, z, 0.95);
    });

function blockPos(k) {
    const t = k - 2;
    return [t * 1.35, Math.sin(t * 0.9) * 0.6, Math.cos(t * 0.9) * 0.5];
}

export const lattice = (n) =>
    make(n, 19, (i, r) => {
        const g = 6;
        const step = 4 / (g - 1);
        const axis = Math.floor(r() * 3);
        const a = Math.floor(r() * g) * step - 2, b = Math.floor(r() * g) * step - 2;
        const t = r() * 4 - 2;
        if (axis === 0) return [t, a, b];
        if (axis === 1) return [a, t, b];
        return [a, b, t];
    });

export const neural = (n) => {
    const r = rng(20);
    const layers = [5, 8, 8, 5];
    const nodes = [];
    layers.forEach((c, li) => {
        for (let j = 0; j < c; j++) {
            nodes.push({ li, p: [(li - 1.5) * 1.6, (j - (c - 1) / 2) * 0.62, gauss(r) * 0.6] });
        }
    });
    const edges = [];
    nodes.forEach((a) => nodes.forEach((b) => { if (b.li === a.li + 1) edges.push([a.p, b.p]); }));
    return make(n, 21, (i, rr) => {
        if (rr() < 0.45) {
            const nd = nodes[Math.floor(rr() * nodes.length)].p;
            const u = rr() * 2 - 1, a = rr() * TAU, s = Math.sqrt(1 - u * u), rad = 0.13 * Math.cbrt(rr());
            return [nd[0] + s * Math.cos(a) * rad, nd[1] + u * rad, nd[2] + s * Math.sin(a) * rad];
        }
        const [p, q] = edges[Math.floor(rr() * edges.length)];
        const t = rr();
        return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
    });
};

export const bars = (n) => {
    const r0 = rng(22);
    const cols = 14, rows = 5;
    const heights = Array.from({ length: cols * rows }, (_, k) => {
        const c = k % cols;
        return 0.5 + Math.abs(Math.sin(c * 0.55) * 1.6 + Math.cos(c * 1.7) * 0.5) + r0() * 0.9;
    });
    return make(n, 23, (i, r) => {
        const k = Math.floor(r() * cols * rows);
        const c = k % cols, w = Math.floor(k / cols);
        const x = (c - (cols - 1) / 2) * 0.48, z = (w - (rows - 1) / 2) * 0.62;
        const h = heights[k];
        if (r() < 0.12) {
            // wick
            return [x, -1.3 + r() * (h + 0.6), z];
        }
        const [px, py, pz] = boxPoint(r, x, -1.3 + h / 2 + 0.3, z, 0.28);
        return [px, (py - (-1.3 + h / 2 + 0.3)) * (h / 0.28) + (-1.3 + h / 2 + 0.3), pz];
    });
};

export const coin = (n) =>
    make(n, 24, (i, r) => {
        const R = 2, th = 0.32;
        const t = r();
        const a = r() * TAU;
        if (t < 0.35) return [Math.cos(a) * R, (r() - 0.5) * th, Math.sin(a) * R]; // rim
        if (t < 0.55) { // inner ring emboss
            const rr = R * 0.66 + gauss(r) * 0.03;
            return [Math.cos(a) * rr, (r() < 0.5 ? 1 : -1) * th * 0.6, Math.sin(a) * rr];
        }
        const rr = Math.sqrt(r()) * R;
        return [Math.cos(a) * rr, (r() < 0.5 ? 1 : -1) * th / 2, Math.sin(a) * rr];
    });

export const rings = (n) =>
    make(n, 25, (i, r) => {
        const k = Math.floor(r() * 7);
        const rad = 0.4 + k * 0.42;
        const a = r() * TAU;
        return [Math.cos(a) * rad, gauss(r) * 0.03, Math.sin(a) * rad];
    });

export const vortex = (n) =>
    make(n, 26, (i, r) => {
        // streams spiralling into a central core
        const t = Math.pow(r(), 1.4);
        const stream = Math.floor(r() * 8);
        const a = (stream / 8) * TAU + t * 5;
        const rad = 0.15 + t * 2.8;
        return [Math.cos(a) * rad + gauss(r) * 0.05, (t - 0.3) * 2.2 + gauss(r) * 0.05, Math.sin(a) * rad + gauss(r) * 0.05];
    });

export const shell = (n) =>
    make(n, 27, (i, r) => {
        // icosahedral cage — closed network
        const phi = (1 + Math.sqrt(5)) / 2;
        const V = [[-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0], [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi], [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]];
        const E = [];
        for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++) {
            const d = Math.hypot(V[a][0] - V[b][0], V[a][1] - V[b][1], V[a][2] - V[b][2]);
            if (Math.abs(d - 2) < 0.01) E.push([V[a], V[b]]);
        }
        const s = 1.15;
        if (r() < 0.25) {
            const v = V[Math.floor(r() * 12)], u = r() * 2 - 1, a = r() * TAU, q = Math.sqrt(1 - u * u), rr = 0.12;
            return [v[0] * s + q * Math.cos(a) * rr, v[1] * s + u * rr, v[2] * s + q * Math.sin(a) * rr];
        }
        const [p, q] = E[Math.floor(r() * E.length)];
        const t = r();
        return [(p[0] + (q[0] - p[0]) * t) * s, (p[1] + (q[1] - p[1]) * t) * s, (p[2] + (q[2] - p[2]) * t) * s];
    });

export const planes = (n, layers = 2) =>
    make(n, 28 + layers, (i, r) => {
        const L = Math.floor(r() * layers);
        const y = (L - (layers - 1) / 2) * 1.3;
        const g = 14;
        const onGrid = r() < 0.65;
        let x = (r() - 0.5) * 4.4, z = (r() - 0.5) * 4.4;
        if (onGrid) {
            if (r() < 0.5) x = (Math.round((x / 4.4 + 0.5) * g) / g - 0.5) * 4.4;
            else z = (Math.round((z / 4.4 + 0.5) * g) / g - 0.5) * 4.4;
        }
        if (r() < 0.06 && L < layers - 1) {
            // vertical links between layers
            const px = (Math.floor(r() * 4) - 1.5) * 1.3, pz = (Math.floor(r() * 4) - 1.5) * 1.3;
            return [px, y + r() * 1.3, pz];
        }
        return [x, y, z];
    });

export const stars = (n) =>
    make(n, 31, (i, r) => {
        const u = r() * 2 - 1, a = r() * TAU, s = Math.sqrt(1 - u * u), rad = 3 + r() * 6;
        return [s * Math.cos(a) * rad, u * rad * 0.6, s * Math.sin(a) * rad - 2];
    });

export const tunnel = (n) =>
    make(n, 32, (i, r) => {
        const a = r() * TAU;
        const z = (r() - 0.85) * 14;
        const rad = 2.4 + gauss(r) * 0.08;
        const ring = r() < 0.5;
        const zz = ring ? Math.round(z * 1.4) / 1.4 : z;
        return [Math.cos(a) * rad, Math.sin(a) * rad, zz];
    });

/** Points sampled from an image's opaque pixels (the Orcloid symbol). */
export async function fromImage(n, src, width = 4.6) {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    await img.decode();
    const S = 220;
    const c = document.createElement('canvas');
    c.width = S;
    c.height = Math.round((S * img.height) / img.width);
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, c.width, c.height);
    const { data } = ctx.getImageData(0, 0, c.width, c.height);
    const pts = [];
    for (let y = 0; y < c.height; y++) {
        for (let x = 0; x < c.width; x++) {
            if (data[(y * c.width + x) * 4 + 3] > 110) pts.push([x, y]);
        }
    }
    const r = rng(40);
    const scale = width / c.width;
    return make(n, 41, () => {
        const [px, py] = pts[Math.floor(r() * pts.length)];
        const x = (px + r() - 0.5 - c.width / 2) * scale;
        const y = -(py + r() - 0.5 - c.height / 2) * scale;
        // gentle bow so the flat mark has depth when it turns
        const z = gauss(r) * 0.07 - (x * x + y * y) * 0.05;
        return [x, y, z];
    });
}

export const SHAPES = {
    sphere, globe, galaxy, torus, torusKnot, helix, wave, cubes, lattice, neural, bars, coin, rings, vortex, shell, stars, tunnel,
    planes1: (n) => planes(n, 3),
    planes2: (n) => planes(n, 2),
};
