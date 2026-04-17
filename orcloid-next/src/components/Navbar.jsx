'use client';
import { useEffect, useState, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import ThemeToggle from './ThemeToggle';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';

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
                    { label: 'Computer Vision Development', href: '/services/computer-vision-development' },
                    { label: 'AI Chatbot & Assistants', href: '/services/ai-assistants-chatbot-development' },
                    { label: 'Enterprise AI Development', href: '/services/enterprise-ai-development' },
                    { label: 'AI Integration Services', href: '/services/ai-integration' },
                    { label: 'Adaptive AI Development', href: '/services/adaptive-ai-development' },
                    { label: 'AI Consulting', href: '/services/ai-consulting' },
                    { label: 'AI App Development', href: '/services/ai-app-development' },
                    { label: 'AI/ML Strategy Consulting', href: '/services/ai-ml-strategy-consulting' },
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

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');
    const [mobileDropdown, setMobileDropdown] = useState(null);
    const [mobileSubDropdown, setMobileSubDropdown] = useState(null);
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

    const handleNavClick = useCallback((e, targetId, href) => {
        if (targetId && targetId.startsWith('#')) {
            if (pathname === '/') {
                const el = document.querySelector(targetId);
                if (el) {
                    e.preventDefault();
                    setMenuOpen(false);
                    const offsetTop = el.getBoundingClientRect().top + window.pageYOffset - 80;
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                }
            } else {
                // If on another page, just let the link handle it (which goes to /#id)
                setMenuOpen(false);
            }
        } else {
            setMenuOpen(false);
        }
    }, [pathname]);

    const toggleMobileDropdown = (index) => {
        setMobileDropdown(mobileDropdown === index ? null : index);
        setMobileSubDropdown(null);
    };

    const toggleMobileSubDropdown = (index) => {
        setMobileSubDropdown(mobileSubDropdown === index ? null : index);
    };

    return (
        <nav id="navbar" className={`navbar${scrolled ? ' scrolled' : ''}`}>
            <div className="nav-inner">
                <Link href="/#hero" className="nav-logo" id="nav-logo" onClick={(e) => handleNavClick(e, '#hero')}>
                    <Image src="/orcloid-logo-light.jpg" alt="ORCLOID" className="nav-logo-img light-theme-logo" width={42} height={42} />
                    <Image src="/orcloid-logo-dark.jpg" alt="ORCLOID" className="nav-logo-img dark-theme-logo" width={42} height={42} />
                    <span className="logo-text">ORCLOID</span>
                </Link>

                <div className="nav-right">
                    <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
                        {navData.map((item, idx) => (
                            <li key={idx} className={item.submenu || item.items ? 'has-dropdown' : ''}>
                                {item.submenu || item.items ? (
                                    <>
                                        <div className="nav-link-wrapper" onClick={() => toggleMobileDropdown(idx)}>
                                            <Link
                                                href={item.href}
                                                className={pathname === item.href ? 'active' : ''}
                                                onClick={(e) => item.href === '#' && e.preventDefault()}
                                            >
                                                {item.label}
                                            </Link>
                                            <ChevronDown className="dropdown-icon" size={14} />
                                        </div>

                                        {/* Desktop Dropdown */}
                                        <div className={`dropdown-menu ${item.submenu ? 'mega-menu' : ''}`}>
                                            {item.submenu ? (
                                                <div className="mega-menu-grid">
                                                    {item.submenu.map((sub, sIdx) => (
                                                        <div key={sIdx} className="mega-menu-column">
                                                            <h4 className="mega-menu-title">{sub.label}</h4>
                                                            <ul className="mega-menu-list">
                                                                {sub.items.map((subItem, siIdx) => (
                                                                    <li key={siIdx}>
                                                                        <Link href={subItem.href} onClick={() => setMenuOpen(false)}>
                                                                            {subItem.label}
                                                                        </Link>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <ul className="dropdown-list">
                                                    {item.items.map((subItem, siIdx) => (
                                                        <li key={siIdx}>
                                                            <Link href={subItem.href} onClick={() => setMenuOpen(false)}>
                                                                {subItem.label}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>

                                        {/* Mobile Dropdown */}
                                        <div className={`mobile-dropdown ${mobileDropdown === idx ? 'open' : ''}`}>
                                            {item.submenu ? (
                                                <div className="mobile-submenu-wrapper">
                                                    {item.submenu.map((sub, sIdx) => (
                                                        <div key={sIdx} className="mobile-submenu-group">
                                                            <div className="mobile-submenu-title" onClick={() => toggleMobileSubDropdown(sIdx)}>
                                                                <span>{sub.label}</span>
                                                                <ChevronRight className={`sub-dropdown-icon ${mobileSubDropdown === sIdx ? 'rotate' : ''}`} size={14} />
                                                            </div>
                                                            <ul className={`mobile-submenu-list ${mobileSubDropdown === sIdx ? 'open' : ''}`}>
                                                                {sub.items.map((subItem, siIdx) => (
                                                                    <li key={siIdx}>
                                                                        <Link href={subItem.href} onClick={() => setMenuOpen(false)}>
                                                                            {subItem.label}
                                                                        </Link>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <ul className="mobile-dropdown-list">
                                                    {item.items.map((subItem, siIdx) => (
                                                        <li key={siIdx}>
                                                            <Link href={subItem.href} onClick={() => setMenuOpen(false)}>
                                                                {subItem.label}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </>
                                ) : (
                                    <Link
                                        href={item.href}
                                        className={activeSection === item.id?.slice(1) ? 'active' : ''}
                                        onClick={(e) => handleNavClick(e, item.id, item.href)}
                                    >
                                        {item.label}
                                    </Link>
                                )}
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
