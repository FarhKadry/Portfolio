import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../components/layout/header';
import Footer from '../components/layout/footer';
import Sidebar from '../components/layout/Sidebar';
import Avatar from '../components/common/Avatar';
import RetroWindow from '../components/common/RetroWindow';
import { supabase } from '../utils/supabase';
import arrow from '../assets/arrow.svg';
import pin from '../assets/pin01.svg';
import './contact.css';

const OTHER = { serviceID: 'other', name: 'Other' };
const STEPS = ['services', 'name', 'email', 'description'];

const TRACK = [
    { key: 'services', label: 'Pick a service' },
    { key: 'name', label: 'Your name' },
    { key: 'email', label: 'Your email' },
    { key: 'description', label: 'Your idea' },
    { key: 'details', label: 'Extra details' },
];

const DETAILS = {
    project: ['budget', 'timeline', 'company'],
    hiring: ['company', 'employment', 'workSetup', 'start'],
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MODES = {
    project: {
        tab: 'I’m working on a project',
        chipsLabel: 'What can I help you with? *',
        ideaLabel: 'Your big idea *',
        ideaHint: 'Tell me about your project, what you need, and what you’d love to achieve…',
        linkLabel: 'Add a brief or inspiration',
        linkHint: 'Paste a link (Drive, Pinterest, Figma…)',
        detailsTitle: 'A little more about the project',
    },
    hiring: {
        tab: 'I’m hiring',
        chipsLabel: 'What would I be working on? *',
        ideaLabel: 'About the role *',
        ideaHint: 'Tell me about the role, the team, and what you’d need from me…',
        linkLabel: 'Add the job post',
        linkHint: 'Paste the job post link',
        detailsTitle: 'A little more about the role',
    },
};

const OPTIONS = {
    budget: ['Under EGP 10,000', 'EGP 10,000 – 25,000', 'EGP 25,000 – 50,000', 'EGP 50,000+', 'Not sure yet'],
    timeline: ['ASAP (under 2 weeks)', '2 – 4 weeks', '1 – 2 months', '2+ months', 'Flexible'],
    employment: ['Full-time', 'Part-time', 'Contract', 'Internship'],
    workSetup: ['Remote', 'Hybrid', 'On-site'],
    start: ['ASAP', 'Within a month', 'In 1 – 3 months', 'Flexible'],
};

const empty = {
    name: '', email: '', company: '', description: '', moodboard: '',
    budget: '', timeline: '', employment: '', workSetup: '', start: '',
};

const errorsFor = (form, picked) => {
    const found = {};
    if (!picked.length) found.services = 'Pick at least one thing I can help with.';
    if (!form.name.trim()) found.name = 'Tell me what to call you.';
    if (!form.email.trim()) found.email = 'I need your email so I can reply to you.';
    else if (!EMAIL.test(form.email.trim())) found.email = 'That email doesn’t look right. Try something like name@company.com.';
    if (!form.description.trim()) found.description = 'Give me a few words about it.';
    return found;
};

const Choice = ({ label, name, value, onPick }) => (
    <fieldset className="field">
        <legend className="field__label">{label}</legend>
        <div className="chips">
            {OPTIONS[name].map((option) => {
                const on = value === option;
                return (
                    <button key={option} type="button" aria-pressed={on}
                        className={`chip ${on ? 'chip--on' : ''}`}
                        onClick={() => onPick(name, on ? '' : option)}>
                        {option}
                        <span className="chip__plus" aria-hidden="true">+</span>
                    </button>
                );
            })}
        </div>
    </fieldset>
);

const Contact = () => {
    const [params] = useSearchParams();
    const [services, setServices] = useState([]);
    const [picked, setPicked] = useState(() => {
        const id = Number(params.get('service'));
        return id ? [id] : [];
    });
    const [mode, setMode] = useState(params.get('mode') === 'hiring' ? 'hiring' : 'project');
    const scroller = useRef(null);
    const navigate = useNavigate();
    const [form, setForm] = useState(empty);
    const [showLink, setShowLink] = useState(false);
    const [touched, setTouched] = useState({});
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const [shake, setShake] = useState(false);
    const [availability, setAvailability] = useState('');
    const [scrolled, setScrolled] = useState(0);
    const [current, setCurrent] = useState('services');

    useEffect(() => {
        supabase
            .from('service')
            .select('serviceID, name')
            .order('serviceID')
            .then(({ data }) => setServices(data || []));
        supabase
            .from('genContent')
            .select('title')
            .eq('type', 'availabilityGen')
            .maybeSingle()
            .then(({ data }) => setAvailability(data?.title || ''));
    }, []);

    const copy = MODES[mode];
    const errors = errorsFor(form, picked);
    const ready = Object.keys(errors).length === 0;
    const done = STEPS.filter((k) => !errors[k]).length;
    const stepDone = (key) => (key === 'details' ? DETAILS[mode].some((k) => form[k].trim()) : !errors[key]);

    const anchor = (key) => scroller.current.querySelector(`[data-step="${key}"]`);

    const goTo = (key) => {
        const box = scroller.current;
        const el = anchor(key);
        box.scrollTo({ top: el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - 48, behavior: 'smooth' });
        if (el.matches('input, textarea')) el.focus({ preventScroll: true });
        setCurrent(key);
    };

    const track = () => {
        const box = scroller.current;
        const max = box.scrollHeight - box.clientHeight;
        setScrolled(max > 0 ? box.scrollTop / max : 0);
        if (box.contains(document.activeElement) && document.activeElement.dataset.step) return;
        const line = box.getBoundingClientRect().top + box.clientHeight * 0.4;
        const passed = TRACK.filter((t) => anchor(t.key).getBoundingClientRect().top <= line);
        setCurrent((passed[passed.length - 1] || TRACK[0]).key);
    };
    const shown = (key) => touched[key] && errors[key];

    const set = (name, value) => setForm((cur) => ({ ...cur, [name]: value }));
    const update = (e) => set(e.target.name, e.target.value);
    const touch = (e) => setTouched((cur) => ({ ...cur, [e.target.name]: true }));

    const toggleService = (id) => {
        setPicked((cur) => (cur.includes(id) ? cur.filter((s) => s !== id) : [...cur, id]));
        setTouched((cur) => ({ ...cur, services: true }));
    };

    const fieldProps = (name) => ({
        name,
        value: form[name],
        onChange: update,
        onBlur: touch,
        'aria-invalid': shown(name) ? true : undefined,
        'aria-describedby': shown(name) ? `${name}-error` : undefined,
    });

    const fieldError = (name) =>
        shown(name) && (
            <span id={`${name}-error`} className="field__error" role="alert">{errors[name]}</span>
        );

    const warn = () => {
        setShake(false);
        requestAnimationFrame(() => setShake(true));
    };

    const submit = async (e) => {
        e.preventDefault();
        if (status === 'sending') return;
        if (!ready) {
            setTouched({ services: true, name: true, email: true, description: true });
            const first = STEPS.find((k) => errors[k]);
            if (first === 'services') scroller.current.scrollTo({ top: 0, behavior: 'smooth' });
            else e.currentTarget.elements[first].focus();
            warn();
            return;
        }
        setError('');
        setStatus('sending');

        const hiring = mode === 'hiring';
        const { error: err } = await supabase.rpc('submit_request', {
            p_name: form.name,
            p_email: form.email,
            p_company: form.company,
            p_budget: hiring ? '' : form.budget,
            p_timeline: hiring ? form.start : form.timeline,
            p_description: form.description,
            p_moodboard: form.moodboard,
            p_services: picked.filter((id) => id !== OTHER.serviceID),
            p_is_hiring: hiring,
            p_employment: hiring ? form.employment : '',
            p_work_setup: hiring ? form.workSetup : '',
        });

        if (err) {
            setStatus('error');
            setError('Something went wrong sending that. Try again in a moment.');
            warn();
            return;
        }

        navigate('/thanks');
    };

    const progress = (
        <span className={`quest ${ready ? 'quest--ready' : ''}`} role="progressbar" aria-label="Form progress"
            aria-valuemin={0} aria-valuemax={STEPS.length} aria-valuenow={done}>
            {STEPS.map((k, i) => (
                <span key={k} className={`quest__step ${i < done ? 'isDone' : ''}`} />
            ))}
        </span>
    );

    const nextOnEnter = (e) => {
        if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
        const fields = [...e.currentTarget.querySelectorAll('input, textarea')];
        const at = fields.indexOf(e.target);
        if (at === -1) return;
        e.preventDefault();
        if (at < fields.length - 1) fields[at + 1].focus();
        else e.currentTarget.requestSubmit();
    };

    return ( <>
    <Header />
    <main className="page contactPage">
        <Sidebar />

        <div className={`contactWindowWrap ${shake ? 'isShaking' : ''}`} onAnimationEnd={(e) => e.target === e.currentTarget && setShake(false)}>
            <RetroWindow className="contactWindow" headSlot={progress}>
                <form className="contactForm" onSubmit={submit} onKeyDown={nextOnEnter} noValidate>
                    <div className="contactForm__body">
                    <div className="contactForm__scroll" ref={scroller} onScroll={track}
                        onFocus={(e) => e.target.dataset.step && setCurrent(e.target.dataset.step)}>
                        <div className="contactForm__part" key={`main-${mode}`}>
                            <div className="contactTop">
                                <div className="contactIntro">
                                    {availability && (
                                        <p className="contactStatus text_bold">
                                            <span className="contactStatus__dot" aria-hidden="true" />
                                            {availability}
                                        </p>
                                    )}
                                    <div className="contactIntro__row">
                                        <Avatar size={111} className="contactAvatar" />
                                        <div>
                                            <h1 className="contactTitle font_thirdBg text_extraBold text_strokeEm text_shadowEm">Got an idea?</h1>
                                            <p className="contactAccent accent font_pink2 text_strokeEm text_shadowEm">Let’s talk!</p>
                                        </div>
                                    </div>
                                </div>

                                <fieldset className="field contactServices" data-step="services">
                                    <legend className="field__label">{copy.chipsLabel}</legend>
                                    <div className="chips">
                                        {[...services, OTHER].map((s) => {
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
                                    {shown('services') && (
                                        <span className="field__error" role="alert">{errors.services}</span>
                                    )}
                                </fieldset>
                            </div>

                            <div className="contactRow">
                                <label className="field">
                                    <span className="field__label">Your name *</span>
                                    <input {...fieldProps('name')} data-step="name" placeholder="What should I call you?" autoComplete="name" />
                                    {fieldError('name')}
                                </label>
                                <label className="field">
                                    <span className="field__label">Email address *</span>
                                    <input type="email" {...fieldProps('email')} data-step="email" placeholder="you@company.com" autoComplete="email" />
                                    {fieldError('email')}
                                </label>
                            </div>

                            <label className="field">
                                <span className="field__label">{copy.ideaLabel}</span>
                                <textarea {...fieldProps('description')} data-step="description" placeholder={copy.ideaHint} />
                                {fieldError('description')}
                            </label>

                            <div className="brief">
                                <button type="button" className="brief__toggle" aria-expanded={showLink}
                                    onClick={() => setShowLink(!showLink)}>
                                    <img className="brief__pin" src={pin} alt="" />
                                    {copy.linkLabel}
                                </button>
                                {showLink && (
                                    <input type="url" name="moodboard" value={form.moodboard} onChange={update}
                                        className="brief__input" placeholder={copy.linkHint} />
                                )}
                            </div>
                        </div>

                        <div className="contactForm__part contactDetails" key={`details-${mode}`} data-step="details">
                            <div>
                                <h2 className="contactDetails__title text_extraBold font_mediumBlack">{copy.detailsTitle}</h2>
                                <p className="contactHint">All optional, but it helps me plan.</p>
                            </div>

                            <label className="field">
                                <span className="field__label">{mode === 'hiring' ? 'Company / organization' : 'Company / brand'}</span>
                                <input name="company" value={form.company} onChange={update}
                                    placeholder={mode === 'hiring' ? 'Who’s hiring?' : 'Your company, studio, or just you'}
                                    autoComplete="organization" />
                            </label>

                            {mode === 'hiring' ? (
                                <>
                                    <Choice label="Employment" name="employment" value={form.employment} onPick={set} />
                                    <Choice label="Work setup" name="workSetup" value={form.workSetup} onPick={set} />
                                    <Choice label="When would I start?" name="start" value={form.start} onPick={set} />
                                </>
                            ) : (
                                <>
                                    <Choice label="Estimated budget" name="budget" value={form.budget} onPick={set} />
                                    <Choice label="Ideal timeline" name="timeline" value={form.timeline} onPick={set} />
                                </>
                            )}
                        </div>
                    </div>

                    <nav className="tracker" aria-label="Form steps" style={{ '--p': scrolled }}>
                        <span className="tracker__rail" aria-hidden="true"><span className="tracker__fill" /></span>
                        {TRACK.map((t, i) => {
                            const ok = stepDone(t.key);
                            return (
                                <button key={t.key} type="button" onClick={() => goTo(t.key)}
                                    className={`tracker__step ${ok ? 'isDone' : ''} ${current === t.key ? 'isCurrent' : ''}`}
                                    aria-current={current === t.key ? 'step' : undefined}
                                    aria-label={`${t.label}${ok ? ', done' : ''}`}>
                                    <span className="tracker__dot" aria-hidden="true">{ok ? '✓' : i + 1}</span>
                                    <span className="tracker__label" aria-hidden="true">{t.label}</span>
                                </button>
                            );
                        })}
                    </nav>
                    </div>

                    <div className="contactFoot">
                        <div className="modeTabs" role="group" aria-label="What brings you here?">
                            {Object.entries(MODES).map(([key, m]) => (
                                <button key={key} type="button" aria-pressed={mode === key}
                                    className={`modeTab ${mode === key ? 'modeTab--on' : ''}`}
                                    onClick={() => setMode(key)}>
                                    <span className="modeTab__shape">{m.tab}</span>
                                </button>
                            ))}
                        </div>

                        <div className="contactFoot__actions">
                            <button type="submit" aria-disabled={!ready || status === 'sending'}
                                className={`btn1 btn_size1 contactSend ${ready ? '' : 'isLocked'}`}>
                                <span className="btn1__label">{status === 'sending' ? 'Sending…' : 'Send request'}</span>
                                <img className="btn1__icon" src={arrow} alt="" />
                            </button>
                        </div>

                        <p className="contactNote" role="status">
                            {status === 'error' && error}
                        </p>
                    </div>
                </form>
            </RetroWindow>
        </div>

        <p className="contactAlt text_bold">
            Just want a conversation starter?
            <Link to="/message" className="contactAlt__link">Send me a small message</Link>
        </p>
    </main>
    <Footer />
    </> );
}

export default Contact;
