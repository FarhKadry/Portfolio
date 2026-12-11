import { useEffect, useState } from 'react';
import { supabase } from '../../utils/supabase';
import { playSound } from '../../utils/sounds';
import RetroWindow from './RetroWindow';
import ProjectSlider from './projectSlider';
import Button from './button';
import arrow from '../../assets/arrow.svg';
import './projectPopup.css';

const SHOW_AFTER = 4500;
const EXIT_MS = 500;

export default function ProjectPopup() {
    const [popup, setPopup] = useState(null);
    const [state, setState] = useState('hidden');

    useEffect(() => {
        let alive = true;
        let timer;
        supabase
            .from('popUp')
            .select('popUpID, project(projectID, title, slider)')
            .not('projectID', 'is', null)
            .order('createdAt', { ascending: false })
            .limit(1)
            .maybeSingle()
            .then(({ data, error }) => {
                if (error) return console.error('popUp:', error.message);
                if (!alive || !data?.project || sessionStorage.getItem(`popupSeen-${data.popUpID}`)) return;
                setPopup(data);
                timer = setTimeout(() => {
                    setState('in');
                    playSound('swoosh', { volume: 0.6 });
                }, SHOW_AFTER);
            });
        return () => {
            alive = false;
            clearTimeout(timer);
        };
    }, []);

    const close = () => {
        sessionStorage.setItem(`popupSeen-${popup.popUpID}`, '1');
        setState('out');
        setTimeout(() => setState('hidden'), EXIT_MS);
    };

    if (!popup || state === 'hidden') return null;

    const { project } = popup;
    const images = (project.slider || []).filter(Boolean);

    return (
        <aside className={`ppopup ${state === 'out' ? 'isLeaving' : ''}`} role="dialog" aria-labelledby="ppopup-title">
            <RetroWindow className="ppopup__window">
                <div className="ppopup__body">
                    <p className="ppopup__kicker accent font_pink2">New project</p>
                    <h2 id="ppopup-title" className="ppopup__title font_mediumBlack text_extraBold">{project.title}</h2>
                    {images.length > 0 && <ProjectSlider images={images} title={project.title} />}
                    <div className="ppopup__actions">
                        <Button
                            container="ppopup__go"
                            style1="btn1 btn_pink btn_size2"
                            cta="Go to project"
                            link={`/projects/${project.projectID}`}
                            icon={arrow}
                            onClick={close}
                        />
                        <button type="button" className="btn1 btn_size2 ppopup__later" onClick={close}>
                            <span className="btn1__label">View later</span>
                        </button>
                    </div>
                </div>
            </RetroWindow>
        </aside>
    );
}
