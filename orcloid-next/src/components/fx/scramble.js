const GLYPHS = '01<>/\[]{}#*+=_-$%&ABCDEFXYZ';

/**
 * Decode-style text reveal: characters cycle through glyphs and lock in left to right.
 * Only touches elements whose content is plain text.
 */
export function scramble(el, { duration = 0.9, delay = 0, text: next } = {}) {
    if (!el || el.children.length) return;
    const text = next ?? el.dataset.scrambleText ?? el.textContent;
    el.dataset.scrambleText = text;
    const total = Math.max(12, Math.round(duration * 60));
    const len = text.length;
    const locks = Array.from({ length: len }, (_, i) => Math.round((i / len) * total * 0.7 + Math.random() * total * 0.3));
    let frame = -Math.round(delay * 60);
    if (el.__scr) cancelAnimationFrame(el.__scr);
    // keep width steady while letters change
    el.style.minWidth = `${el.offsetWidth}px`;
    const step = () => {
        frame++;
        if (frame < 0) { el.__scr = requestAnimationFrame(step); return; }
        let out = '';
        for (let i = 0; i < len; i++) {
            const ch = text[i];
            if (ch === ' ' || frame >= locks[i]) out += ch;
            else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        el.textContent = out;
        if (frame < total) el.__scr = requestAnimationFrame(step);
        else { el.textContent = text; el.style.minWidth = ''; }
    };
    el.__scr = requestAnimationFrame(step);
}
