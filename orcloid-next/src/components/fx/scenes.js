/**
 * Scene presets. A scene = which shape the particles form + where the swarm sits.
 * x / y are world units (the viewport is roughly ±5 wide, ±3 tall on desktop).
 */

export const HOME_SCENES = {
    hero: { shape: 'symbol', x: 2.3, y: -0.1, scale: 0.8, ry: -0.3, rx: 0.05, spin: 0, opacity: 1, size: 46, anchor: '.o-orbit-shell', m: { x: 0, y: -3.25, scale: 0.66 } },
    about: { shape: 'globe', x: -4.3, y: -0.3, scale: 0.85, rx: 0.35, spin: 0.14, opacity: 0.45 },
    zoom: { shape: 'tunnel', x: 0, y: 0, scale: 1, spin: 0.04, opacity: 1, size: 38 },
    services: { shape: 'galaxy', x: 0.4, y: -0.9, scale: 1.25, rx: 0.55, spin: 0.09, opacity: 0.75 },
    benefits: { shape: 'wave', x: 0, y: -2.1, scale: 1, rx: 0.32, spin: 0, opacity: 0.8, wave: 1 },
    industries: { shape: 'torusKnot', x: 3.7, y: 1.7, scale: 0.6, spin: 0.22, opacity: 0.65 },
    process: { shape: 'helix', x: -0.35, y: -0.2, scale: 0.95, spin: 0.45, opacity: 0.55, m: { x: -1.4, y: 0, scale: 0.8 } },
    solutions: { shape: 'cubes', x: 3.4, y: 2.1, scale: 0.6, rx: 0.3, ry: 0.4, spin: 0.12, opacity: 0.65 },
    models: { shape: 'neural', x: 3.6, y: 1.5, scale: 0.65, ry: -0.5, spin: 0.15, opacity: 0.7 },
    tech: { shape: 'lattice', x: -3.6, y: 0.6, scale: 0.65, rx: 0.5, spin: 0.2, opacity: 0.65 },
    why: { shape: 'sphere', x: 4.1, y: 1.8, scale: 0.62, spin: 0.15, opacity: 0.6 },
    faq: { shape: 'rings', x: -3.3, y: -1.2, scale: 0.9, rx: 1, spin: 0.25, opacity: 0.75 },
    cta: { shape: 'vortex', x: 2.7, y: 0, scale: 0.95, rx: 0.45, spin: 0.55, opacity: 1 },
    footer: { shape: 'stars', x: 0, y: 0, scale: 1, spin: 0.03, opacity: 0.8, size: 36 },
};

const hero = (shape, extra = {}) => ({ shape, x: 0, y: -0.2, scale: 1.08, spin: 0.12, opacity: 0.6, ...extra });
const side = (shape, extra = {}) => ({ shape, x: 3.4, y: 0.4, scale: 0.75, spin: 0.16, opacity: 0.28, ...extra });

// inner pages: [scene for the header, scene once the visitor scrolls on]
const PAGE_SCENES = [
    [/^\/about-us/, hero('globe', { rx: 0.35, x: 2.6, opacity: 0.55 }), side('galaxy', { rx: 0.6 })],
    [/^\/contact-us/, hero('rings', { rx: 1.05, y: -0.6, scale: 1.3, spin: 0.3 }), side('symbol', { spin: 0, ry: -0.3, opacity: 0.35 })],
    [/^\/careers/, hero('galaxy', { rx: 0.7, scale: 1.3 }), side('sphere')],
    [/^\/blog\/.+/, hero('wave', { y: -2, rx: 0.35, wave: 1, spin: 0 }), side('stars', { x: 0, scale: 1, opacity: 0.35 })],
    [/^\/blog/, hero('wave', { y: -1.8, rx: 0.3, wave: 1, spin: 0 }), side('neural')],
    [/llm-development/, hero('neural', { ry: 0.5, scale: 1.25 }), side('sphere')],
    [/rag-development/, hero('shell', { scale: 1.3, spin: 0.2 }), side('neural')],
    [/generative-ai/, hero('torusKnot', { scale: 1.2, spin: 0.25 }), side('galaxy')],
    [/ai-agent/, hero('neural', { scale: 1.3, rx: 0.2 }), side('torusKnot')],
    [/layer-1/, hero('planes1', { rx: 0.45, scale: 1.1, spin: 0.1 }), side('lattice')],
    [/layer-2/, hero('planes2', { rx: 0.45, scale: 1.2, spin: 0.1 }), side('cubes')],
    [/private-blockchain/, hero('shell', { scale: 1.35, spin: 0.15 }), side('cubes')],
    [/public-blockchain/, hero('globe', { scale: 1.1, rx: 0.3 }), side('cubes')],
    [/blockchain/, hero('cubes', { rx: 0.35, ry: 0.4, scale: 1.25 }), side('lattice')],
    [/dex-aggregator/, hero('vortex', { rx: 0.5, scale: 1.2, spin: 0.5 }), side('torus')],
    [/decentralized-exchange/, hero('torus', { rx: 1.1, scale: 1.3, spin: 0.25 }), side('bars')],
    [/exchange|otc|trading|perpetual|margin|derivative|binary/, hero('bars', { rx: 0.25, ry: 0.5, scale: 1.15, spin: 0.08 }), side('helix')],
    [/mpc-wallet/, hero('shell', { scale: 1.3 }), side('coin', { rx: 1.1 })],
    [/wallet/, hero('coin', { rx: 1.15, scale: 1.25, spin: 0.35 }), side('torus', { rx: 1 })],
    [/arbitrage|dca|bot/, hero('helix', { rz: 1.4, scale: 1.1, spin: 0.5 }), side('bars')],
    [/payment-gateway|neo-bank/, hero('torus', { rx: 0.4, scale: 1.25, spin: 0.3 }), side('coin', { rx: 1.1 })],
    [/defi-lending|staking|yield/, hero('rings', { rx: 1, scale: 1.25, spin: 0.35 }), side('vortex')],
    [/defi/, hero('torusKnot', { scale: 1.15 }), side('rings', { rx: 1 })],
    [/privacy|terms/, hero('stars', { scale: 1, opacity: 0.5, spin: 0.03 }), side('stars', { x: 0, scale: 1, opacity: 0.3 })],
    [/coming-soon/, hero('symbol', { spin: 0, scale: 1.15, opacity: 0.7 }), side('vortex')],
];

export function scenesForPath(path) {
    for (const [re, a, b] of PAGE_SCENES) if (re.test(path)) return [a, b];
    // anything else (including 404): the brand mark
    return [hero('symbol', { spin: 0, scale: 1.1, opacity: 0.6 }), side('sphere')];
}

/** Narrow screens: centre the swarm and keep it quieter behind text. */
export function responsive(opts) {
    if (typeof window === 'undefined') return opts;
    if (window.innerWidth >= 1024) return opts.anchor ? { ...opts, ...anchorTo(opts.anchor, opts.scale ?? 1) } : opts;
    const o = { ...opts, x: 0, y: (opts.y ?? 0) * 0.5, scale: (opts.scale ?? 1) * 0.85, opacity: (opts.opacity ?? 1) * 0.7 };
    if (!opts.m) return o;
    return { ...o, ...opts.m, ...anchorTo(opts.anchor, opts.scale ?? 1), opacity: opts.opacity };
}

/* Place the swarm over a DOM element (page-top coordinates, the canvas is fixed).
   Mirrors the camera in ParticleWorld: fov 38, z = 13 portrait / 9 landscape. */
function anchorTo(sel, baseScale) {
    const el = sel && document.querySelector(sel);
    if (!el) return {};
    const r = el.getBoundingClientRect();
    if (!r.width) return {};
    const W = window.innerWidth, H = window.innerHeight;
    const z = W / H < 0.8 ? 13 : 9;
    const halfH = Math.tan((38 / 2) * Math.PI / 180) * z;
    const unit = (2 * halfH) / H; // world units per css px
    const top = r.top + window.scrollY;
    const cy = top + r.height / 2;
    const size = Math.min(r.width, r.height) * unit; // world size of the frame
    return {
        x: (r.left + r.width / 2 - W / 2) * unit,
        y: (H / 2 - cy) * unit,
        scale: Math.min(baseScale, (size * 0.6) / 4.6),
    };
}
