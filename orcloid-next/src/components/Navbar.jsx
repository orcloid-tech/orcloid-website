'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Plus, ArrowUpRight } from 'lucide-react';

const navData = [
    {
        label: 'Services',
        href: '#',
        submenu: [
            {
                label: 'AI',
                items: [
                    { label: 'AI Agent Development', href: '/services/ai-agent-development-company' },
                    { label: 'Generative AI Development', href: '/services/generative-ai-development' },
                    { label: 'LLM Development', href: '/services/llm-development' },
                    { label: 'RAG Development', href: '/services/rag-development' },
                ]
            },
            {
                label: 'Blockchain',
                items: [
                    { label: 'Blockchain Development', href: '/services/blockchain-development-company' },
                    { label: 'Private Blockchain Development', href: '/services/private-blockchain-development' },
                    { label: 'Public Blockchain Development', href: '/services/public-blockchain-development' },
                    { label: 'Layer 1 Blockchain Development', href: '/services/layer-1-blockchain-development' },
                    { label: 'Layer2 Blockchain Development', href: '/services/layer-2-blockchain-development' },
                ]
            },
            {
                label: 'Exchange',
                items: [
                    { label: 'Crypto Exchange Development', href: '/services/cryptocurrency-exchange-development-company' },
                    { label: 'P2P Exchange Development', href: '/services/p2p-exchange-development' },
                    { label: 'Centralized Exchange Development', href: '/services/centralized-exchange-development' },
                    { label: 'Decentralized Exchange Development', href: '/services/decentralized-exchange-development' },
                    { label: 'OTC Exchange Development', href: '/services/otc-exchange-development' },
                ]
            },
            {
                label: 'Wallet',
                items: [
                    { label: 'Crypto Wallet Development', href: '/services/crypto-wallet-development' },
                    { label: 'Centralized Wallet Development', href: '/services/centralized-wallet-development' },
                    { label: 'Multicurrency Wallet Development', href: '/services/multicurrency-wallet-development' },
                    { label: 'DeFi Wallet Development', href: '/services/defi-wallet-development' },
                    { label: 'MPC Wallet Development', href: '/services/mpc-wallet-development' },
                ]
            },
            {
                label: 'Bot',
                items: [
                    { label: 'Crypto Trading Bot Development', href: '/services/crypto-trading-bot-development' },
                    { label: 'Crypto Arbitrage Bot Development', href: '/services/crypto-arbitrage-bot-development' },
                ]
            },
            {
                label: 'Payment Gateway',
                items: [
                    { label: 'Crypto Payment Gateway Development', href: '/services/crypto-payment-gateway-development' },
                    { label: 'DCA Bot Development', href: '/services/dca-bot-development' },
                    { label: 'Arbitrage Bot Development', href: '/services/arbitrage-bot-development' },
                ]
            },
            {
                label: 'DeFi',
                items: [
                    { label: 'DeFi Development', href: '/services/defi-development' },
                    { label: 'DEX Aggregator Development', href: '/services/dex-aggregator-development' },
                    { label: 'DeFi Lending Platform Development', href: '/services/defi-lending-platform-development' },
                    { label: 'DeFi Staking Development', href: '/services/defi-staking-development' },
                    { label: 'DeFi Yield Farming Development', href: '/services/defi-yield-farming-development' },
                ]
            },
        ]
    },
    {
        label: 'Solutions',
        href: '#',
        items: [
            { label: 'White Label Crypto Exchange Software', href: '/solutions/white-label-crypto-exchange' },
            { label: 'Derivative Exchange Solution', href: '/solutions/derivative-exchange' },
            { label: 'Margin Exchange Solution', href: '/solutions/margin-exchange' },
            { label: 'Perpetual Exchange Solution', href: '/solutions/perpetual-exchange' },
            { label: 'Algo Trading Software', href: '/solutions/algo-trading' },
            { label: 'Binary Option Trading Software', href: '/solutions/binary-option-trading' },
            { label: 'Neo Bank App', href: '/solutions/neo-bank-app' },
        ]
    },
    { label: 'Blog', href: '/blog' },
    {
        label: 'Company',
        href: '#',
        items: [
            { label: 'About Us', href: '/about-us' },
            { label: 'Careers', href: '/careers' },
            { label: 'Terms Condition', href: '/terms-and-conditions' },
            { label: 'Privacy Policy', href: '/privacy-policy' },
            { label: 'Pitch Deck', href: '/coming-soon' },
        ]
    },
    { label: 'Contact Us', href: '/contact-us' },
];

function Arrow() {
    return (
        <span className="o-btn-icon" aria-hidden="true">
            <ArrowUpRight strokeWidth={2.2} />
            <ArrowUpRight strokeWidth={2.2} />
        </span>
    );
}

export function Logo({ className = '' }) {
    return (
        <Link href="/" className={`o-logo ${className}`} aria-label="Orcloid Technologies — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/orcloid-logo-light.png" alt="" className="o-logo-light" width="900" height="256" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/orcloid-logo-dark.png" alt="" className="o-logo-dark" width="900" height="256" />
        </Link>
    );
}

function ThemeButton() {
    const toggle = (e) => {
        const root = document.documentElement;
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        const apply = () => {
            root.setAttribute('data-theme', next);
            try { localStorage.setItem('orcloid-theme', next); } catch { }
        };
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // new theme spreads out from the switch as a growing circle
        if (document.startViewTransition && !calm) {
            const r = e.currentTarget.getBoundingClientRect();
            const x = r.left + r.width / 2;
            const y = r.top + r.height / 2;
            const end = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
            root.classList.add('o-theme-vt');
            const vt = document.startViewTransition(apply);
            vt.ready.then(() => {
                root.animate(
                    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
                    { duration: 750, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' }
                );
            }).catch(() => { });
            vt.finished.finally(() => root.classList.remove('o-theme-vt'));
            return;
        }
        root.classList.add('o-theme-fade');
        apply();
        window.setTimeout(() => root.classList.remove('o-theme-fade'), 500);
    };
    return (
        <button type="button" className="o-theme" onClick={toggle} aria-label="Switch between light and dark theme" title="Switch theme">
            <svg className="o-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
            </svg>
            <svg className="o-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7Z" />
            </svg>
        </button>
    );
}

export default function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [open, setOpen] = useState(false);
    const [openItem, setOpenItem] = useState(null);
    const lastY = useRef(0);

    // glassy bar once the page moves; slide away when scrolling down, back when scrolling up
    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 24);
            const delta = y - lastY.current;
            if (Math.abs(delta) > 6) {
                setHidden(delta > 0 && y > 320);
                lastY.current = y;
            }
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // close menus on navigation
    useEffect(() => {
        setOpen(false);
        setOpenItem(null);
    }, [pathname]);

    // freeze page scroll under the mobile sheet
    useEffect(() => {
        const lenis = window.__lenis;
        if (open) {
            lenis?.stop();
            document.body.style.overflow = 'hidden';
        } else {
            lenis?.start();
            document.body.style.overflow = '';
        }
    }, [open]);

    return (
        <header id="navbar" className={`o-nav${scrolled ? ' is-scrolled' : ''}${hidden && !open ? ' is-hidden' : ''}${open ? ' is-open' : ''}`}>
            <div className="o-nav-bar">
                <Logo />

                <ul className="o-menu">
                    {navData.map((item) => {
                        if (item.submenu) {
                            return (
                                <li key={item.label}>
                                    <button type="button" className="o-menu-link" aria-haspopup="true">
                                        {item.label} <ChevronDown size={14} strokeWidth={2} />
                                    </button>
                                    <div className="o-panel">
                                        <div className="o-mega">
                                            <div className="o-mega-intro">
                                                <div>
                                                    <h4>Engineering for AI &amp; Web3 products</h4>
                                                    <p>From a first model to an exchange handling real volume, we build, ship and look after it.</p>
                                                </div>
                                                <Link href="/contact-us">Talk to an engineer <ArrowUpRight size={14} /></Link>
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img src="/brand/orcloid-symbol.png" alt="" aria-hidden="true" />
                                            </div>
                                            <div className="o-mega-cols">
                                                {item.submenu.map((group, gi) => (
                                                    <div className="o-mega-col" key={group.label} style={{ '--i': gi }}>
                                                        <h5>{group.label}<span>{String(group.items.length).padStart(2, '0')}</span></h5>
                                                        <ul>
                                                            {group.items.map((l) => (
                                                                <li key={l.href}>
                                                                    <Link href={l.href}>
                                                                        <span>{l.label}</span>
                                                                        <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            );
                        }
                        if (item.items) {
                            return (
                                <li key={item.label} className="has-panel-sm">
                                    <button type="button" className="o-menu-link" aria-haspopup="true">
                                        {item.label} <ChevronDown size={14} strokeWidth={2} />
                                    </button>
                                    <div className="o-panel o-panel--sm">
                                        <ul>
                                            {item.items.map((l) => (
                                                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
                                            ))}
                                        </ul>
                                    </div>
                                </li>
                            );
                        }
                        if (item.href === '/contact-us') return null;
                        return (
                            <li key={item.label}>
                                <Link href={item.href} className={`o-menu-link${pathname === item.href ? ' is-active' : ''}`}>{item.label}</Link>
                            </li>
                        );
                    })}
                </ul>

                <div className="o-nav-actions">
                    <ThemeButton />
                    <Link href="/contact-us" className="o-btn o-btn--sm">
                        Contact us <Arrow />
                    </Link>
                    <button
                        type="button"
                        className="o-burger"
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        aria-expanded={open}
                        onClick={() => setOpen((o) => !o)}
                    >
                        <span></span><span></span>
                    </button>
                </div>
            </div>

            {/* mobile sheet */}
            <div className="o-sheet" aria-hidden={!open}>
                {navData.map((item) => {
                    const groups = item.submenu || (item.items ? [{ label: null, items: item.items }] : null);
                    if (!groups) {
                        return (
                            <div className="o-sheet-item" key={item.label}>
                                <Link href={item.href} className="o-sheet-row" onClick={() => setOpen(false)}>
                                    {item.label} <ArrowUpRight size={22} strokeWidth={1.6} />
                                </Link>
                            </div>
                        );
                    }
                    const isOpen = openItem === item.label;
                    return (
                        <div className={`o-sheet-item${isOpen ? ' is-open' : ''}`} key={item.label}>
                            <button type="button" className="o-sheet-row" aria-expanded={isOpen} onClick={() => setOpenItem(isOpen ? null : item.label)}>
                                {item.label} <Plus size={22} strokeWidth={1.6} />
                            </button>
                            <div className="o-sheet-sub">
                                <div>
                                    {groups.map((g) => (
                                        <div key={g.label || 'list'}>
                                            {g.label && <h5>{g.label}</h5>}
                                            {g.items.map((l) => (
                                                <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    );
                })}
                <div className="o-sheet-foot">
                    <Link href="/contact-us" className="o-btn" onClick={() => setOpen(false)}>
                        Start a project <Arrow />
                    </Link>
                </div>
            </div>
        </header>
    );
}
