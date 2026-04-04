'use client';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

const ROLES = [
    'AI / Machine Learning Engineer',
    'Blockchain Developer',
    'Smart Contract Developer',
    'Full Stack Developer (Web3)',
    'Backend Engineer',
    'Frontend Engineer',
    'DeFi Protocol Developer',
    'Mobile Developer (React Native)',
    'DevOps / Cloud Engineer',
    'Product Manager',
    'UI / UX Designer',
    'Business Development',
    'Other (specify in cover note)',
];

export default function CVForm() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', linkedin: '', role: '', message: '', website: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch('/api/careers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Submission failed');
            toast.success('Application received! Please also email your CV to hello@orcloid.com');
            setForm({ name: '', email: '', phone: '', linkedin: '', role: '', message: '', website: '' });
        } catch (err) {
            toast.error(err.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = {
        width: '100%', padding: '14px 16px', background: 'var(--bg-surface)',
        border: '1px solid var(--glass-border)', borderRadius: '8px',
        color: 'var(--white)', fontSize: '1rem', outline: 'none',
        boxSizing: 'border-box', fontFamily: 'var(--font-body)',
    };
    const labelStyle = { display: 'block', marginBottom: '8px', color: 'var(--silver)', fontSize: '0.9rem', fontWeight: '500' };

    return (
        <form onSubmit={handleSubmit} noValidate>
            {/* Honeypot */}
            <input
                type="text"
                name="website"
                value={form.website}
                onChange={handleChange}
                style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
                tabIndex={-1}
                aria-hidden="true"
                autoComplete="off"
            />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: '20px', marginBottom: '20px' }}>
                <div>
                    <label htmlFor="cv-name" style={labelStyle}>Full Name <span style={{ color: 'var(--teal)' }}>*</span></label>
                    <input id="cv-name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Jane Smith" style={inputStyle} />
                </div>
                <div>
                    <label htmlFor="cv-email" style={labelStyle}>Email Address <span style={{ color: 'var(--teal)' }}>*</span></label>
                    <input id="cv-email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="jane@example.com" style={inputStyle} />
                </div>
                <div>
                    <label htmlFor="cv-phone" style={labelStyle}>Phone (optional)</label>
                    <input id="cv-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+44 7700 000000" style={inputStyle} />
                </div>
                <div>
                    <label htmlFor="cv-linkedin" style={labelStyle}>LinkedIn URL (optional)</label>
                    <input id="cv-linkedin" name="linkedin" type="url" value={form.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/..." style={inputStyle} />
                </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
                <label htmlFor="cv-role" style={labelStyle}>Role You&apos;re Interested In <span style={{ color: 'var(--teal)' }}>*</span></label>
                <select
                    id="cv-role"
                    name="role"
                    required
                    value={form.role}
                    onChange={handleChange}
                    style={{ ...inputStyle, cursor: 'pointer', appearance: 'auto' }}
                >
                    <option value="" disabled>Select a role...</option>
                    {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
            </div>

            <div style={{ marginBottom: '28px' }}>
                <label htmlFor="cv-message" style={labelStyle}>Cover Note (optional)</label>
                <textarea
                    id="cv-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us a bit about yourself, your experience, and why you want to work at ORCLOID..."
                    style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
                />
            </div>

            <div style={{ padding: '16px', background: 'var(--teal-dim)', borderRadius: '8px', marginBottom: '28px', fontSize: '0.9rem', color: 'var(--silver)', lineHeight: '1.6' }}>
                <strong style={{ color: 'var(--teal)' }}>Attach your CV:</strong> After submitting, please email your CV (PDF) to{' '}
                <a href="mailto:hello@orcloid.com?subject=CV Application" style={{ color: 'var(--teal)', textDecoration: 'underline' }}>hello@orcloid.com</a>{' '}
                with subject line <em>&quot;CV – [Your Name] – [Role]&quot;</em>.
            </div>

            <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}>
                {loading ? 'Submitting...' : 'Submit Application'}
            </button>
        </form>
    );
}
