import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LaunchScreen from './pages/LaunchScreen';
import Home from './pages/Home';
import Projects from './pages/projects';
import Services from './pages/services';
import Faq from './pages/faq';
import Cv from './pages/cv';
import Contact from './pages/contact';

function Paths() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LaunchScreen />} />
                <Route path="/home" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/services" element={<Services />} />
                <Route path="/faq" element={<Faq />} />
                <Route path="/about" element={<Cv />} />
                <Route path="/contact" element={<Contact />} />


            </Routes>
        </BrowserRouter>
    );
}

export default Paths;