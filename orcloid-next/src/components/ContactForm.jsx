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
            <div className="reveal-up" style={{ textAlign: 'center', padding: '40px', background: 'var(--bg-deep)', borderRadius: '16px', border: '1px solid var(--teal)' }}>
                <h3 style={{ color: 'var(--teal)', marginBottom: '10px' }}>Message Sent!</h3>
                <p style={{ color: 'var(--white)' }}>Thank you for reaching out. Our team will get back to you shortly.</p>
                <button
                    onClick={() => setStatus('idle')}
                    className="btn-secondary"
                    style={{ marginTop: '20px' }}
                >
                    Send Another Message
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="reveal-up" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Honeypot field — hidden from real users, bots will fill it */}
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
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '16px', borderRadius: '8px', background: 'var(--bg-deep)', border: '1px solid var(--glass-border)', color: 'var(--white)' }}
                />
                <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '16px', borderRadius: '8px', background: 'var(--bg-deep)', border: '1px solid var(--glass-border)', color: 'var(--white)' }}
                />
            </div>
            <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '16px', borderRadius: '8px', background: 'var(--bg-deep)', border: '1px solid var(--glass-border)', color: 'var(--white)' }}
            />
            <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '16px', borderRadius: '8px', background: 'var(--bg-deep)', border: '1px solid var(--glass-border)', color: 'var(--white)', resize: 'vertical' }}
            ></textarea>

            {status === 'error' && (
                <p style={{ color: '#ef4444', fontSize: '0.9rem' }}>{errorMessage}</p>
            )}

            <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary btn-large"
                style={{ width: '100%', border: 'none', cursor: status === 'loading' ? 'not-allowed' : 'pointer', justifySelf: 'center', margin: '20px auto 0', opacity: status === 'loading' ? 0.7 : 1 }}
            >
                {status === 'loading' ? 'Sending...' : 'Send Message'}
            </button>
        </form>
    );
}
