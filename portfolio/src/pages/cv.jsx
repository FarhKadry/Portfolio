import React from 'react';
import Header from '../components/layout/header';
import Footer from '../components/layout/footer';
import Sidebar from '../components/layout/Sidebar';
import Button from '../components/common/button';
import CvSection from '../components/common/cvSection';
import './cv.css';

// Put the PDF at public/Farh-Kadry-CV.pdf
const CV_FILE = '/Farh-Kadry-CV.pdf';

const experience = [
    {
        title: 'National Telecommunication Institute (NTI)',
        meta: 'UI/UX Design Summer Trainee · Jul. – Aug. 2025',
        text: 'Designed the INK’d e-commerce mobile app from research to high-fidelity prototype and completed a research-driven GoBus website redesign.',
    },
    {
        title: 'Valu Egypt',
        meta: 'Marketing Intern — Graphic Design · Sept. 2025',
        text: 'Produced internal and social media visuals, including more than four published on official Valu platforms.',
    },
];

const education = [
    {
        title: 'Egypt University of Informatics',
        meta: 'Bachelor of Digital Arts and Design — UI/UX Program · 2023–2027',
        text: 'GPA 3.8. Coursework covers UI/UX, interaction design, research, usability testing, responsive design, web design and animation, graphic design, and motion design.',
    },
    {
        title: 'Do Lab Academy',
        meta: 'Graphic Design Course · Sept. 2024 · Grade: Excellent',
        text: 'Professional training in Photoshop, Illustrator, and InDesign with more than 20 completed graphic design projects.',
    },
];

const skills = ['Figma', 'User Research', 'Wireframing', 'Prototyping', 'Interaction Design', 'Design Systems',
    'HTML5', 'CSS3', 'JavaScript', 'ReactJS', 'After Effects', 'Premiere Pro', 'Photoshop', 'Illustrator', 'InDesign'];

const languages = ['Arabic — Native', 'English — C2 Fluent', 'French — B2'];

const Cv = () => {
    return ( <>
    <Header />
    <main className="page cvPage">
        <Sidebar />

        <div className="cvActions">
            {/* plain <a> so the browser downloads the file instead of routing */}
            <a className="btn1 btn_small" href={CV_FILE} download>
                <span className="btn1__label">Download original CV</span>
            </a>
            <Button style1="btn1 btn_pink btn_small" cta="Contact Farh" link="/contact" />
        </div>

        <article className="cvSheet">
            <CvSection label="Profile">
                <h1 className="cvSection__name font_mediumBlack text_bold">Farh Mohamed Kadry Ibrahim</h1>
                <p className="cvSection__lead font_mediumBlack text_light">
                    Junior User Experience Design Student based between Giza and Alexandria.
                </p>
            </CvSection>

            <CvSection label="Experience" entries={experience} />
            <CvSection label="Education" entries={education} />

            <CvSection label="Skills">
                <p className="cvSection__list font_mediumBlack text_light">{skills.join(' · ')}</p>
            </CvSection>

            <CvSection label="Languages">
                <p className="cvSection__list font_mediumBlack text_light">{languages.join(' · ')}</p>
            </CvSection>
        </article>
    </main>
    <Footer />
    </> );
}

export default Cv;
