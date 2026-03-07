'use client';
import { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 50);

            if (pathname === '/') {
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
            }
        };

        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, [pathname]);

    const handleNavClick = useCallback((e, targetId) => {
        setMenuOpen(false);
        if (targetId === '#') return;

        if (pathname !== '/') {
            // Not on home page, let the default Link behavior take over or push router
            // But we want to prevent default if we are doing smooth scroll on SAME page
            return;
        }

        const el = document.querySelector(targetId);
        if (el) {
            e.preventDefault();
            const offsetTop = el.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
    }, [pathname]);

    const links = [
        { href: '/#hero', label: 'Home', id: '#hero' },
        { href: '/#trusted', label: 'About', id: '#trusted' },
        { href: '/#pro-services', label: 'Services', id: '#pro-services' },
        { href: '/#industries', label: 'Industries', id: '#industries' },
        { href: '/#process', label: 'Process', id: '#process' },
        { href: '/#faq', label: 'FAQ', id: '#faq' },
    ];

    return (
        <nav id="navbar" className={`navbar${scrolled ? ' scrolled' : ''}`}>
            <div className="nav-inner">
                <Link href="/#hero" className="nav-logo" id="nav-logo" onClick={(e) => handleNavClick(e, '#hero')}>
                    <Image src="/orcloid-logo.png" alt="ORCLOID" className="nav-logo-img" width={42} height={42} />
                    <span className="logo-text">ORCLOID</span>
                </Link>
                <div className="nav-right">
                    <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
                        {links.map(({ href, label, id }) => (
                            <li key={href}>
                                <Link
                                    href={href}
                                    className={activeSection === id.slice(1) ? 'active' : ''}
                                    onClick={(e) => handleNavClick(e, id)}
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <ThemeToggle />
                    <Link href="/#cta-banner" className="nav-cta" id="nav-cta" onClick={(e) => handleNavClick(e, '#cta-banner')}>
                        Get Started
                    </Link>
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
