import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/layout/header';
import Footer from '../components/layout/footer';
import Sidebar from '../components/layout/Sidebar';
import Avatar from '../components/common/Avatar';
import RetroWindow from '../components/common/RetroWindow';
import { supabase } from '../utils/supabase';
import smiley from '../assets/icon09.svg';
import './contact.css';

const budgets = ['Under EGP 10,000', 'EGP 10,000 – 25,000', 'EGP 25,000 – 50,000', 'EGP 50,000+', 'Not sure yet'];
const timelines = ['ASAP (under 2 weeks)', '2 – 4 weeks', '1 – 2 months', '2+ months', 'Flexible'];

const empty = { name: '', email: '', company: '', budget: '', timeline: '', description: '', moodboard: '' };

const Contact = () => {
    const [params] = useSearchParams();
    const [services, setServices] = useState([]);
    // a service card links here as /contact?service=3 → that chip starts selected
    const [picked, setPicked] = useState(() => {
        const id = Number(params.get('service'));
        return id ? [id] : [];
    });
    const [form, setForm] = useState(empty);
    const [showBrief, setShowBrief] = useState(false);
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error
    const [error, setError] = useState('');

    useEffect(() => {
        supabase
            .from('service')
            .select('serviceID, name')
            .order('serviceID')
            .then(({ data }) => setServices(data || []));
    }, []);

    const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const toggleService = (id) =>
        setPicked((cur) => (cur.includes(id) ? cur.filter((s) => s !== id) : [...cur, id]));

    const submit = async (e) => {
        e.preventDefault();
        if (!picked.length) {
            setError('Pick at least one thing I can help you with.');
            return;
        }
        setError('');
        setStatus('sending');

        // one call writes the request + its services (requests & requestService tables)
        const { error: err } = await supabase.rpc('submit_request', {
            p_name: form.name,
            p_email: form.email,
            p_company: form.company,
            p_budget: form.budget,
            p_timeline: form.timeline,
            p_description: form.description,
            p_moodboard: form.moodboard,
            p_services: picked,
        });

        if (err) {
            setStatus('error');
            setError('Something went wrong sending that. Try again in a moment.');
            return;
        }
        setStatus('sent');
        setForm(empty);
        setPicked([]);
        setShowBrief(false);
    };

    return ( <>
    <Header />
    <main className="page contactPage">
        <Sidebar />

        {/* ---------- Intro ---------- */}
        <section className="contactIntro">
            <Avatar size={223} className="contactAvatar" />
            <div className="contactIntro__text">
                <h1 className="contactTitle font_thirdBg text_extraBold text_strokeEm text_shadowEm">Got an idea?</h1>
                <p className="contactAccent accent font_pink2 text_strokeEm text_shadowEm">Let’s talk!</p>
                <p className="contactLead p2 font_mediumBlack text_regular">
                    A brand with personality? A digital experience with a twist? Tell me what you’re
                    dreaming up. I’d love to help bring it to life.
                </p>
            </div>
        </section>

        {/* ---------- Form ---------- */}
        <div className="contactWindowWrap">
            <RetroWindow className="contactWindow">
                <form className="contactForm" onSubmit={submit}>
                    <div>
                        <h2 className="contactForm__title font_mediumBlack text_extraBold">Tell me a little about it.</h2>
                        <p className="contactHint">The good stuff starts here. * Required fields</p>
                    </div>

                    <div className="contactRow">
                        <label className="field">
                            <span className="field__label">Your name *</span>
                            <input name="name" value={form.name} onChange={update} required
                                placeholder="What should I call you?" autoComplete="name" />
                        </label>
                        <label className="field">
                            <span className="field__label">Email address *</span>
                            <input type="email" name="email" value={form.email} onChange={update} required
                                placeholder="you@company.com" autoComplete="email" />
                        </label>
                    </div>

                    <label className="field">
                        <span className="field__label">Company / brand</span>
                        <input name="company" value={form.company} onChange={update}
                            placeholder="Your company, studio, or just you" autoComplete="organization" />
                    </label>

                    <fieldset className="field">
                        <legend className="field__label">What can I help you with? *</legend>
                        <div className="chips">
                            {services.map((s) => {
                                const on = picked.includes(s.serviceID);
                                return (
                                    <button key={s.serviceID} type="button" aria-pressed={on}
                                        className={`chip ${on ? 'chip--on' : ''}`}
                                        onClick={() => toggleService(s.serviceID)}>
                                        {s.name}
                                        <span className="chip__plus" aria-hidden="true">+</span>
                                    </button>
                                );
                            })}
                        </div>
                        <p className="contactHint contactHint--small">Pick one or a few. A little mix is always welcome.</p>
                    </fieldset>

                    <div className="contactRow">
                        <label className="field">
                            <span className="field__label">Estimated budget</span>
                            <select name="budget" value={form.budget} onChange={update}
                                className={form.budget ? '' : 'is-empty'}>
                                <option value="">Select a range</option>
                                {budgets.map((b) => <option key={b}>{b}</option>)}
                            </select>
                        </label>
                        <label className="field">
                            <span className="field__label">Ideal timeline</span>
                            <select name="timeline" value={form.timeline} onChange={update}
                                className={form.timeline ? '' : 'is-empty'}>
                                <option value="">When are you thinking?</option>
                                {timelines.map((t) => <option key={t}>{t}</option>)}
                            </select>
                        </label>
                    </div>

                    <label className="field">
                        <span className="field__label">Your big idea *</span>
                        <textarea name="description" value={form.description} onChange={update} required
                            placeholder="Tell me about your project, what you need, and what you’d love to achieve…" />
                    </label>

                    {/* optional link to a brief / moodboard → requests.moodboard */}
                    <div className="brief">
                        <button type="button" className="brief__toggle" aria-expanded={showBrief}
                            onClick={() => setShowBrief(!showBrief)}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                            </svg>
                            <span className="brief__link">Add a brief or inspiration</span>
                            <span className="contactHint">(optional)</span>
                        </button>
                        {showBrief && (
                            <input type="url" name="moodboard" value={form.moodboard} onChange={update}
                                className="brief__input" placeholder="Paste a link (Drive, Pinterest, Figma…)" />
                        )}
                    </div>

                    <div className="contactSubmit">
                        <p className="contactHint contactHint--small" role="status">
                            {status === 'sent' && 'Got it! I’ll get back to you soon.'}
                            {error}
                            {status !== 'sent' && !error && 'Just a conversation to start. No pressure, no spam.'}
                        </p>
                        <button type="submit" className="btn1 btn_size1" disabled={status === 'sending'}>
                            <span className="btn1__label">{status === 'sending' ? 'Sending…' : 'Send message'}</span>
                        </button>
                    </div>
                </form>
            </RetroWindow>
            <img className="contactSmiley" src={smiley} alt="" />
        </div>
    </main>
    <Footer />
    </> );
}

export default Contact;
