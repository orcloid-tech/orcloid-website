'use client';
import { useEffect, useRef, useState } from 'react';

const TYPE_DELAY = 70;   // ms per character
const LINE_PAUSE = 250;  // ms pause between lines

/**
 * Typewriter headline.
 * lines:       [{ text, className }]
 * startDelay:  ms before typing begins
 * center:      center each line (for centered headlines)
 * startInView: wait until the headline scrolls into view before typing
 */
export default function TypedHeadline({ lines, startDelay = 400, center = false, startInView = false }) {
    const rootRef = useRef(null);
    const [typed, setTyped] = useState(() => lines.map(() => ''));
    const [activeLine, setActiveLine] = useState(0);
    const [started, setStarted] = useState(!startInView);

    // wait for the headline to be visible (used for the section below the image)
    useEffect(() => {
        if (started) return;
        const el = rootRef.current;
        if (!el || typeof IntersectionObserver === 'undefined') {
            setStarted(true);
            return;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setStarted(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.6 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [started]);

    useEffect(() => {
        if (!started) return;

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
            setTyped(lines.map((l) => l.text));
            setActiveLine(lines.length - 1);
            return;
        }

        let cancelled = false;
        const timers = [];
        const wait = (ms) => new Promise((resolve) => timers.push(setTimeout(resolve, ms)));

        (async () => {
            await wait(startDelay);
            for (let line = 0; line < lines.length; line++) {
                if (cancelled) return;
                setActiveLine(line);
                const { text } = lines[line];
                for (let i = 1; i <= text.length; i++) {
                    if (cancelled) return;
                    setTyped((prev) => {
                        const next = [...prev];
                        next[line] = text.slice(0, i);
                        return next;
                    });
                    await wait(TYPE_DELAY);
                }
                await wait(LINE_PAUSE);
            }
        })();

        return () => {
            cancelled = true;
            timers.forEach(clearTimeout);
        };
    }, [started, lines, startDelay]);

    return (
        <span ref={rootRef} aria-hidden="true">
            {lines.map((line, index) => (
                <span
                    key={index}
                    className={`hero-new-line hero-typed-line ${center ? 'hero-typed-center' : ''} ${line.className || ''}`}
                >
                    {/* invisible full text reserves the width so the layout never jumps */}
                    <span className="hero-typed-spacer">{line.text}</span>
                    <span className="hero-typed-live">
                        {typed[index]}
                        {started && index === activeLine && <span className="hero-caret"></span>}
                    </span>
                </span>
            ))}
        </span>
    );
}
