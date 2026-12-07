import React, { useEffect, useRef, useState } from 'react';
import Header from '../components/layout/header';
import Footer from '../components/layout/footer';
import Sidebar from '../components/layout/Sidebar';
import Heading from '../components/common/heading';
import Subheading from '../components/common/subheading';
import FaqItem from '../components/common/faqItem';
import FaqKeyboard from '../components/sections/faqKeyboard';
import { supabase } from '../utils/supabase';
import star from '../assets/sticker-star.svg';
import './faq.css';

const Faq = () => {
    const [faqs, setFaqs] = useState([]);
    const [openId, setOpenId] = useState(null);
    const [status, setStatus] = useState('loading');
    const listRef = useRef(null);

    useEffect(() => {
        supabase
            .from('faq')
            .select('questionID, question, answer')
            .order('questionID')
            .then(({ data, error }) => {
                if (error) return setStatus('error');
                setFaqs(data);
                setStatus('ready');
            });
    }, []);

    const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));

    // smiley key: open a random question (never the one already open)
    // and scroll the questions box (not the page) so it sits at the top
    const openRandom = () => {
        const pool = faqs.filter((f) => f.questionID !== openId);
        if (!pool.length) return;
        const pick = pool[Math.floor(Math.random() * pool.length)].questionID;
        setOpenId(pick);

        const list = listRef.current;
        const row = document.getElementById(`faq-${pick}`);
        if (list && row) list.scrollTo({ top: row.offsetTop - 6, behavior: 'smooth' });
    };

    return ( <>
    <Header />
    <main className="page faqPage">
        <Sidebar />

        {/* left: titles, text and questions · right: keyboard */}
        <div className="faqTop">
            <div className="faqCol">
                <div className="faqIntro">
                    <div className="faqTitles">
                        <Subheading as="p" className="faqSub springIn">
                            <img className="faqSubStar springIn" src={star} alt="" />
                            <span className="accent font_pink2">F</span>requen<span className="accent font_pink2">tly </span>As
                            <span className="accent font_pink2">k</span>ed
                        </Subheading>
                        <Heading as="h1" className="faqHeading springIn">
                            All you need
                            <br />
                            to know.
                        </Heading>
                    </div>
                    <p className="faqLead springIn p1 font_bricolage text_regular font_mediumBlack">
                        A brand with personality? A digital experience with a twist? Tell me what you’re
                        dreaming up. I’d love to help bring it to life.
                    </p>
                </div>

                <section ref={listRef} className="faqList" aria-label="Frequently asked questions">
                    {status === 'loading' && <p className="p2 font_bricolage font_lightBlack">Loading questions…</p>}
                    {status === 'error' && (
                        <p className="p2 font_bricolage font_lightBlack">Couldn’t load the questions. Try refreshing.</p>
                    )}
                    {faqs.map((f) => (
                        <FaqItem
                            key={f.questionID}
                            id={f.questionID}
                            question={f.question}
                            answer={f.answer}
                            open={openId === f.questionID}
                            onToggle={() => toggle(f.questionID)}
                        />
                    ))}
                </section>
            </div>

            <div className="faqKbWrap springIn">
                <FaqKeyboard onPress={openRandom} />
            </div>
        </div>
    </main>
    <Footer />
    </> );
}

export default Faq;
