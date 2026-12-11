import React, { useState } from 'react';
import Header from '../components/layout/header';
import Footer from '../components/layout/footer';
import Sidebar from '../components/layout/Sidebar';
import { supabase } from '../utils/supabase';
import { playSound } from '../utils/sounds';
import { EnvelopeFlap, EnvelopeFront, EnvelopeDashes } from '../components/common/envelopeArt';
import smiley from '../assets/icon09.svg';
import './contact.css';
import './message.css';

const empty = { name: '', message: '' };

const Message = () => {
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState(empty);
    const [status, setStatus] = useState('idle');

    const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const openLetter = () => {
        if (open) return;
        playSound('swoosh');
        setStatus('idle');
        setOpen(true);
    };

    const submit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        const { error } = await supabase
            .from('messages')
            .insert({ name: form.name.trim(), message: form.message.trim() });

        if (error) {
            setStatus('error');
            return;
        }
        setStatus('sent');
        setForm(empty);
        setOpen(false);
    };

    return ( <>
    <Header />
    <main className="page messagePage">
        <Sidebar />
        <h1 className="srOnly">Leave me a message</h1>

        <div className={`envelope ${open ? 'envelope--open' : ''}`}>
            <div className="envelope__stage" onClick={openLetter}>
                <EnvelopeFlap className="envelope__back" />

                <div className="envelope__slot" inert={!open}>
                    <div className="letter">
                        <form className="letter__form" onSubmit={submit}>
                            <div>
                                <h2 className="letter__title font_mediumBlack text_extraBold">Tell me something</h2>
                                <p className="contactHint">The good stuff starts here. * Required fields</p>
                            </div>

                            <label className="field">
                                <span className="field__label">Your name *</span>
                                <input name="name" value={form.name} onChange={update} required
                                    placeholder="What should I call you?" autoComplete="name" />
                            </label>

                            <label className="field">
                                <span className="field__label">Your Message *</span>
                                <textarea name="message" value={form.message} onChange={update} required
                                    placeholder="Tell me about your project, what you need, and what you’d love to achieve…" />
                            </label>

                            <div className="letter__submit">
                                <p className="contactHint contactHint--small" role="status">
                                    {status === 'error' && 'Something went wrong sending that. Try again in a moment.'}
                                </p>
                                <button type="submit" className="btn1 btn_size2" disabled={status === 'sending'}
                                    onClick={() => playSound('button')}>
                                    <span className="btn1__label">{status === 'sending' ? 'Sending…' : 'Send message'}</span>
                                </button>
                            </div>
                        </form>
                        <img className="letter__smiley" src={smiley} alt="" />
                    </div>
                </div>

                <EnvelopeFront className="envelope__front" />
                <EnvelopeDashes className="envelope__dashes" />

                <button type="button" className="envelope__flap"
                    aria-label={status === 'sent' ? 'Message sent. Open the envelope to write another' : 'Open the envelope to write me a message'}
                    aria-expanded={open} tabIndex={open ? -1 : 0}>
                    <EnvelopeFlap />
                    <span className="envelope__label accent font_pink2" aria-hidden="true">
                        {status === 'sent' ? 'Sent!' : 'Open Me!'}
                    </span>
                </button>
            </div>
        </div>
    </main>
    <Footer />
    </> );
}

export default Message;
