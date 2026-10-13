'use client';
import { useEffect, useRef, useState } from 'react';

export default function MouseGlow() {
    const dotRef = useRef(null);
    const ringRef = useRef(null);
    // Use refs for animation values to avoid re-renders impacting tracking
    const pos = useRef({ mx: 0, my: 0, rx: 0, ry: 0 });
    const isHovered = useRef(false);
    const [hidden, setHidden] = useState(false);
    // CSS-driven visual state
    const [hoverState, setHoverState] = useState(false);
    // true while the pointer is over a dark or burgundy background
    const [onDark, setOnDark] = useState(false);
    const onDarkRef = useRef(false);
    const lastCheck = useRef(0);

    useEffect(() => {
        if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) return;

        // relative luminance of an rgb()/rgba() colour string, or null if transparent
        const luminanceOf = (css) => {
            const m = css.match(/rgba?(([^)]+))/);
            if (!m) return null;
            const parts = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
            const [r, g, b] = parts;
            const a = parts.length > 3 ? parts[3] : 1;
            if (a < 0.5) return null;
            const lin = (v) => {
                const c = v / 255;
                return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
            };
            return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
        };

        // average luminance of the colours in a gradient string
        const gradientLuminance = (css) => {
            const colors = css.match(/rgba?([^)]+)/g);
            if (!colors) return null;
            const values = colors.map(luminanceOf).filter((v) => v !== null);
            if (!values.length) return null;
            return values.reduce((sum, v) => sum + v, 0) / values.length;
        };

        // walk up from the element under the pointer to the first real background
        const isDarkAt = (x, y) => {
            let el = document.elementFromPoint(x, y);
            while (el && el !== document.documentElement) {
                const cs = getComputedStyle(el);
                if (cs.backgroundImage && cs.backgroundImage.includes('gradient')) {
                    const g = gradientLuminance(cs.backgroundImage);
                    if (g !== null) return g < 0.2;
                }
                const lum = luminanceOf(cs.backgroundColor);
                if (lum !== null) return lum < 0.2;
                el = el.parentElement;
            }
            const bodyLum = luminanceOf(getComputedStyle(document.body).backgroundColor);
            return bodyLum !== null ? bodyLum < 0.2 : false;
        };

        const updateTone = (x, y) => {
            const now = performance.now();
            if (now - lastCheck.current < 60) return; // throttle
            lastCheck.current = now;
            const dark = isDarkAt(x, y);
            if (dark !== onDarkRef.current) {
                onDarkRef.current = dark;
                setOnDark(dark);
            }
        };

        const onMouseMove = (e) => {
            pos.current.mx = e.clientX;
            pos.current.my = e.clientY;
            setHidden(false);
            updateTone(e.clientX, e.clientY);

            // Instant Dot Update
            if (dotRef.current) {
                dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
            }
        };

        const onMouseEnterLink = () => {
            isHovered.current = true;
            setHoverState(true);
        };

        const onMouseLeaveLink = () => {
            isHovered.current = false;
            setHoverState(false);
        };

        const onWindowLeave = () => setHidden(true);
        const onWindowEnter = () => setHidden(false);

        // Attach listeners
        const attachHover = () => {
            const targets = document.querySelectorAll('a, button, input, textarea, label, [role="button"], .card');
            targets.forEach(el => {
                el.addEventListener('mouseenter', onMouseEnterLink);
                el.addEventListener('mouseleave', onMouseLeaveLink);
            });
        };

        attachHover();
        const observer = new MutationObserver(attachHover);
        observer.observe(document.body, { childList: true, subtree: true });

        const onScroll = () => updateTone(pos.current.mx, pos.current.my);

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('scroll', onScroll, { passive: true });
        document.addEventListener('mouseleave', onWindowLeave);
        document.addEventListener('mouseenter', onWindowEnter);

        // Animation Loop
        let frameId;
        const loop = () => {
            // Lerp ring towards mouse
            pos.current.rx += (pos.current.mx - pos.current.rx) * 0.15;
            pos.current.ry += (pos.current.my - pos.current.ry) * 0.15;

            if (ringRef.current) {
                const scale = isHovered.current ? 1.5 : 1;
                ringRef.current.style.transform = `translate3d(${pos.current.rx}px, ${pos.current.ry}px, 0) translate(-50%, -50%) scale(${scale})`;
            }
            frameId = requestAnimationFrame(loop);
        };
        loop();

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('scroll', onScroll);
            document.removeEventListener('mouseleave', onWindowLeave);
            document.removeEventListener('mouseenter', onWindowEnter);
            cancelAnimationFrame(frameId);
            observer.disconnect();
        };
    }, []);

    return (
        <>
            <style jsx global>{`
                @media (hover: hover) and (pointer: fine) {
                    body, a, button, input, select, textarea {
                        cursor: none !important;
                    }
                }
                
                .cursor-dot, .cursor-ring {
                    position: fixed;
                    top: 0;
                    left: 0;
                    pointer-events: none;
                    z-index: 9999;
                    will-change: transform;
                }

                .cursor-dot {
                    width: 8px;
                    height: 8px;
                    background: #6d001a;
                    border-radius: 50%;
                    box-shadow: 0 0 10px #6d001a;
                    opacity: 1;
                }

                .cursor-ring {
                    width: 32px;
                    height: 32px;
                    border: 1px solid rgba(109, 0, 26, 0.4);
                    border-radius: 50%;
                    transition: border-color 0.2s, background 0.2s; 
                    box-sizing: border-box;
                }

                /* Visual change on hover */
                .ring-active {
                    border-color: transparent;
                    background: rgba(109, 0, 26, 0.15);
                    box-shadow: 0 0 20px rgba(109, 0, 26, 0.1);
                }

                /* White cursor over black / burgundy backgrounds */
                .cursor-dot.on-dark {
                    background: #ffffff;
                    box-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
                }

                .cursor-ring.on-dark {
                    border-color: rgba(255, 255, 255, 0.6);
                }

                .cursor-ring.on-dark.ring-active {
                    border-color: transparent;
                    background: rgba(255, 255, 255, 0.18);
                    box-shadow: 0 0 20px rgba(255, 255, 255, 0.15);
                }

                .cursor-dot, .cursor-ring {
                    transition: background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
                }

                /* Hidden State */
                .hidden { opacity: 0; }

                @media (max-width: 768px) {
                    .cursor-dot, .cursor-ring { display: none !important; }
                    body { cursor: auto !important; }
                }
            `}</style>

            <div
                ref={dotRef}
                className={`cursor-dot ${hidden ? 'hidden' : ''} ${onDark ? 'on-dark' : ''}`}
            />
            <div
                ref={ringRef}
                className={`cursor-ring ${hidden ? 'hidden' : ''} ${hoverState ? 'ring-active' : ''} ${onDark ? 'on-dark' : ''}`}
            />
        </>
    );
}
