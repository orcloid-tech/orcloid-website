'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// tilted like the ring in the logo
const TILT = -34;
const C = 300;

const RINGS = [
    { rx: 268, ry: 150, dur: 22, dash: null, width: 1.4, nodes: [0, 0.52] },
    { rx: 208, ry: 116, dur: 15, dash: '2 7', width: 1.2, nodes: [0.25], reverse: true },
    { rx: 148, ry: 82, dur: 10, dash: null, width: 1, nodes: [0.7] },
];

const CHIPS = [
    { label: 'AI Agents', x: '2%', y: '20%', d: 1.4, tone: 'a' },
    { label: 'LLM · RAG', x: '70%', y: '8%', d: 0.9, tone: 'b' },
    { label: 'Smart Contracts', x: '74%', y: '70%', d: 1.6, tone: 'a' },
    { label: 'Crypto Exchange', x: '-2%', y: '72%', d: 1.1, tone: 'b' },
    { label: 'Computer Vision', x: '32%', y: '92%', d: 0.7, tone: 'c' },
];

const ellipsePath = (rx, ry) =>
    `M ${C - rx},${C} a ${rx},${ry} 0 1,0 ${rx * 2},0 a ${rx},${ry} 0 1,0 ${-rx * 2},0`;

export default function HeroOrbit() {
    const rootRef = useRef(null);

    // live pointer readout in the HUD corner
    useEffect(() => {
        const out = rootRef.current?.querySelector('[data-readout]');
        if (!out) return;
        const move = (e) => {
            const x = (e.clientX / window.innerWidth) * 2 - 1;
            const y = -(e.clientY / window.innerHeight) * 2 + 1;
            out.textContent = `X ${x >= 0 ? '+' : '−'}${Math.abs(x).toFixed(3)}  Y ${y >= 0 ? '+' : '−'}${Math.abs(y).toFixed(3)}`;
        };
        window.addEventListener('pointermove', move, { passive: true });
        return () => window.removeEventListener('pointermove', move);
    }, []);

    // pointer parallax: each layer drifts by its depth
    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (window.matchMedia('(pointer: coarse)').matches) return;

        const layers = [...root.querySelectorAll('[data-depth]')].map((el) => ({
            depth: parseFloat(el.dataset.depth),
            x: gsap.quickTo(el, 'x', { duration: 1.4, ease: 'power3.out' }),
            y: gsap.quickTo(el, 'y', { duration: 1.4, ease: 'power3.out' }),
        }));

        const onMove = (e) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            layers.forEach((l) => {
                l.x(nx * l.depth * 34);
                l.y(ny * l.depth * 34);
            });
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        return () => window.removeEventListener('pointermove', onMove);
    }, []);

    return (
        <div className="o-orbit-shell" data-hero-scroll aria-hidden="true">
        <div className="o-orbit" ref={rootRef} data-hero-visual>
            <div className="o-orbit-glow" data-depth="0.3"></div>

            <svg className="o-orbit-svg" viewBox="0 0 600 600" data-depth="0.5">
                <defs>
                    <linearGradient id="o-ring-grad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#12a8f7" />
                        <stop offset=".5" stopColor="#1d6bf3" />
                        <stop offset="1" stopColor="#3b35c8" />
                    </linearGradient>
                    <linearGradient id="o-ring-fade" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stopColor="#1d6bf3" stopOpacity="0" />
                        <stop offset=".5" stopColor="#1d6bf3" stopOpacity=".9" />
                        <stop offset="1" stopColor="#12a8f7" stopOpacity="0" />
                    </linearGradient>
                    <radialGradient id="o-node-glow">
                        <stop offset="0" stopColor="#5fb6ff" stopOpacity=".9" />
                        <stop offset="1" stopColor="#1d6bf3" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* slow outer dial */}
                <g className="o-dial">
                    <circle cx={C} cy={C} r="292" fill="none" stroke="currentColor" strokeOpacity=".22" strokeWidth="1" strokeDasharray="1 9" />
                    <circle cx={C} cy={C} r="292" fill="none" stroke="url(#o-ring-fade)" strokeWidth="1.5" strokeDasharray="160 1675" strokeLinecap="round" />
                </g>

                <g className="o-orbit-rings" transform={`rotate(${TILT} ${C} ${C})`}>
                    {RINGS.map((r, i) => {
                        const d = ellipsePath(r.rx, r.ry);
                        return (
                            <g key={i} className="o-ring">
                                <path
                                    d={d}
                                    fill="none"
                                    stroke="url(#o-ring-grad)"
                                    strokeWidth={r.width}
                                    strokeOpacity={r.dash ? 0.55 : 0.85}
                                    strokeDasharray={r.dash || undefined}
                                    pathLength={r.dash ? undefined : 1}
                                    className={r.dash ? '' : 'o-ring-draw'}
                                />
                                {r.nodes.map((start, n) => (
                                    <g key={n}>
                                        <circle r="14" fill="url(#o-node-glow)">
                                            <animateMotion dur={`${r.dur}s`} repeatCount="indefinite" path={d} begin={`-${start * r.dur}s`} keyPoints={r.reverse ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear" />
                                        </circle>
                                        <circle r="3.4" fill="#fff" stroke="#1d6bf3" strokeWidth="1.6">
                                            <animateMotion dur={`${r.dur}s`} repeatCount="indefinite" path={d} begin={`-${start * r.dur}s`} keyPoints={r.reverse ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear" />
                                        </circle>
                                    </g>
                                ))}
                            </g>
                        );
                    })}
                </g>

                {/* crosshair ticks */}
                <g stroke="currentColor" strokeOpacity=".28" strokeWidth="1">
                    <path d="M300 0v14M300 586v14M0 300h14M586 300h14" />
                </g>
            </svg>

            <div className="o-orbit-frame" aria-hidden="true">
                <i></i><i></i><i></i><i></i>
                <span className="o-orbit-tag">ORC—01 / LIVE</span>
                <span className="o-orbit-read" data-readout>X +0.000  Y +0.000</span>
            </div>

            <div className="o-orbit-core" data-depth="1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/orcloid-symbol.png" alt="" width="1000" height="1005" />
            </div>

            {CHIPS.map((c, i) => (
                <div className={`o-chip-pos o-chip-pos--${i}`} key={c.label} style={{ left: c.x, top: c.y }} data-depth={c.d}>
                    <span className={`o-chip o-chip--${c.tone}`} style={{ animationDelay: `${i * -1.3}s` }} data-hero-chip>
                        <i></i>{c.label}
                    </span>
                </div>
            ))}
        </div>
        </div>
    );
}
