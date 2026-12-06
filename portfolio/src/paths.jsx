import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LaunchScreen from './pages/LaunchScreen';
import Home from './pages/Home';
import Projects from './pages/projects';
import Services from './pages/services';
import Faq from './pages/faq';

function Paths() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LaunchScreen />} />
                <Route path="/home" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/services" element={<Services />} />
                <Route path="/faq" element={<Faq />} />


            </Routes>
        </BrowserRouter>
    );
}

export default Paths;