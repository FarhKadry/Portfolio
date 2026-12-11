import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LaunchScreen from './pages/LaunchScreen';
import Home from './pages/Home';
import Projects from './pages/projects';
import Services from './pages/services';
import Faq from './pages/faq';
import Cv from './pages/cv';
import About from './pages/about';
import Contact from './pages/contact';
import Message from './pages/message';
import Thanks from './pages/thanks';
import ProjectDetails from './pages/projectDetails';
import Sitemap from './pages/sitemap';
import ErrorPage from './pages/error';
import SiteLoader from './preloader/SiteLoader';
import { Tracker } from './utils/track';

function Paths() {
    return (
        <BrowserRouter>
            <SiteLoader />
            <Tracker />
            <Routes>
                <Route path="/" element={<LaunchScreen />} />
                <Route path="/home" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:id" element={<ProjectDetails />} />
                <Route path="/services" element={<Services />} />
                <Route path="/faq" element={<Faq />} />
                <Route path="/about" element={<About />} />
                <Route path="/cv" element={<Cv />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/message" element={<Message />} />
                <Route path="/thanks" element={<Thanks />} />
                <Route path="/sitemap" element={<Sitemap />} />
                <Route path="/error" element={<ErrorPage />} />
                <Route path="*" element={<ErrorPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default Paths;
