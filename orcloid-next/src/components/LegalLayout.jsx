'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Shared layout for long legal text (Privacy Policy, Terms & Conditions).
 * Shows a black header, a sticky "On this page" list built from the page's <h2>
 * headings, and the content with numbered sections. The wording itself is untouched.
 */
export default function LegalLayout({ eyebrow, title, subtitle, children }) {
    const articleRef = useRef(null);
    const [toc, setToc] = useState([]);
    const [activeId, setActiveId] = useState('');

    // build the contents list from the headings that are already in the page
    useEffect(() => {
        const article = articleRef.current;
        if (!article) return;

        const headings = Array.from(article.querySelectorAll('h2'));
        const items = headings.map((h, i) => {
            const id = `section-${i + 1}`;
            h.id = id;
            return { id, text: h.textContent.trim() };
        });
        setToc(items);
        if (items.length) setActiveId(items[0].id);

        // highlight the section that is currently being read
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible.length) setActiveId(visible[0].target.id);
            },
            { rootMargin: '-110px 0px -65% 0px', threshold: 0 }
        );
        headings.forEach((h) => observer.observe(h));
        return () => observer.disconnect();
    }, []);

    const goTo = (e, id) => {
        e.preventDefault();
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.pageYOffset - 100;
        window.scrollTo({ top, behavior: 'smooth' });
        setActiveId(id);
    };

    return (
        <>
            <header className="lg-hero">
                <div className="container">
                    <span className="lg-eyebrow">{eyebrow}</span>
                    <h1 className="lg-title">{title}</h1>
                    {subtitle ? <p className="lg-subtitle">{subtitle}</p> : null}
                </div>
            </header>

            <main className="lg-main">
                <div className="container lg-grid">
                    <aside className="lg-toc" aria-label="On this page">
                        <span className="lg-toc-label">On this page</span>
                        <ol className="lg-toc-list">
                            {toc.map((item, i) => (
                                <li key={item.id}>
                                    <a
                                        href={`#${item.id}`}
                                        className={item.id === activeId ? 'is-active' : ''}
                                        onClick={(e) => goTo(e, item.id)}
                                    >
                                        <span className="lg-toc-num">{String(i + 1).padStart(2, '0')}</span>
                                        <span>{item.text}</span>
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </aside>

                    <article className="lg-content" ref={articleRef}>
                        {children}
                    </article>
                </div>
            </main>
        </>
    );
}
