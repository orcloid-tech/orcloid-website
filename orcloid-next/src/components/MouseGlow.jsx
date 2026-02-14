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

    useEffect(() => {
        if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) return;

        const onMouseMove = (e) => {
            pos.current.mx = e.clientX;
            pos.current.my = e.clientY;
            setHidden(false);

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

        window.addEventListener('mousemove', onMouseMove);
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
                    background: #2DD4BF;
                    border-radius: 50%;
                    box-shadow: 0 0 10px #2DD4BF;
                    opacity: 1;
                }

                .cursor-ring {
                    width: 32px;
                    height: 32px;
                    border: 1px solid rgba(45, 212, 191, 0.4);
                    border-radius: 50%;
                    transition: border-color 0.2s, background 0.2s; 
                    box-sizing: border-box;
                }

                /* Visual change on hover */
                .ring-active {
                    border-color: transparent;
                    background: rgba(45, 212, 191, 0.15);
                    box-shadow: 0 0 20px rgba(45, 212, 191, 0.1);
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
                className={`cursor-dot ${hidden ? 'hidden' : ''}`}
            />
            <div
                ref={ringRef}
                className={`cursor-ring ${hidden ? 'hidden' : ''} ${hoverState ? 'ring-active' : ''}`}
            />
        </>
    );
}
