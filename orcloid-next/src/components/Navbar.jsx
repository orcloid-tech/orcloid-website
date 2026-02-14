'use client';
import { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 50);

            const sections = document.querySelectorAll('section[id]');
            const scrollPos = window.scrollY + 200;
            sections.forEach((section) => {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                const id = section.getAttribute('id');
                if (scrollPos >= top && scrollPos < top + height) {
                    setActiveSection(id);
                }
            });
        };

        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleNavClick = useCallback((e, targetId) => {
        e.preventDefault();
        setMenuOpen(false);
        if (targetId === '#') return;
        const el = document.querySelector(targetId);
        if (el) {
            const offsetTop = el.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
    }, []);

    const links = [
        { href: '#hero', label: 'Home' },
        { href: '#trusted', label: 'About' },
        { href: '#pro-services', label: 'Services' },
        { href: '#industries', label: 'Industries' },
        { href: '#process', label: 'Process' },
        { href: '#faq', label: 'FAQ' },
    ];

    return (
        <nav id="navbar" className={`navbar${scrolled ? ' scrolled' : ''}`}>
            <div className="nav-inner">
                <a href="#" className="nav-logo" id="nav-logo" onClick={(e) => handleNavClick(e, '#hero')}>
                    <Image src="/orcloid-logo.png" alt="ORCLOID" className="nav-logo-img" width={42} height={42} />
                    <span className="logo-text">ORCLOID</span>
                </a>
                <div className="nav-right">
                    <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
                        {links.map(({ href, label }) => (
                            <li key={href}>
                                <a
                                    href={href}
                                    className={activeSection === href.slice(1) ? 'active' : ''}
                                    onClick={(e) => handleNavClick(e, href)}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <ThemeToggle />
                    <a href="#cta-banner" className="nav-cta" id="nav-cta" onClick={(e) => handleNavClick(e, '#cta-banner')}>
                        Get Started
                    </a>
                    <button
                        className={`hamburger${menuOpen ? ' active' : ''}`}
                        id="hamburger"
                        aria-label="Toggle menu"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <span></span><span></span><span></span>
                    </button>
                </div>
            </div>
        </nav>
    );
}
