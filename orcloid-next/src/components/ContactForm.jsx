'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function ContactForm() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        message: '',
        website: '', // honeypot — never shown to real users
    });
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMessage('');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Something went wrong');
            }

            toast.success('Message sent successfully!');
            setStatus('success');
            setFormData({ firstName: '', lastName: '', email: '', message: '', website: '' });
        } catch (err) {
            console.error('Submission error:', err);
            toast.error(err.message || 'Failed to send message');
            setStatus('error');
            setErrorMessage(err.message);
        }
    };

    if (status === 'success') {
        return (
            <div className="cf-success">
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. Our team will get back to you shortly.</p>
                <button type="button" onClick={() => setStatus('idle')} className="cf-submit cf-submit-alt">
                    Send Another Message
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="cf" noValidate={false}>
            {/* Honeypot field: hidden from real users, bots will fill it */}
            <input
                type="text"
                name="website"
                value={formData.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden', opacity: 0, pointerEvents: 'none' }}
            />
            <div className="cf-row">
                <div className="cf-field">
                    <label htmlFor="cf-first">First Name</label>
                    <input
                        id="cf-first"
                        type="text"
                        name="firstName"
                        placeholder="John"
                        autoComplete="given-name"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="cf-field">
                    <label htmlFor="cf-last">Last Name</label>
                    <input
                        id="cf-last"
                        type="text"
                        name="lastName"
                        placeholder="Doe"
                        autoComplete="family-name"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            <div className="cf-field">
                <label htmlFor="cf-email">Email Address</label>
                <input
                    id="cf-email"
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="cf-field">
                <label htmlFor="cf-message">Your Message</label>
                <textarea
                    id="cf-message"
                    name="message"
                    placeholder="Tell us about your project"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                ></textarea>
            </div>

            {status === 'error' && (
                <p className="cf-error" role="alert">{errorMessage}</p>
            )}

            <button type="submit" disabled={status === 'loading'} className="cf-submit">
                <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
            </button>
        </form>
    );
}
