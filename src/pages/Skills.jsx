import { useEffect } from 'react';
import '../scss/Skills.scss';
import Aos from 'aos';
import { useTranslation } from 'react-i18next';
import { skillsData } from '../data/portfolioData';

const Skills = () => {
    const { t } = useTranslation();

    useEffect(() => {
        Aos.init({
            duration: 1000,
            once: true
        });
    }, []);

    return (
        <section id="skills" className="skills-section">
            <div data-aos="fade-up">
                <div className="skills-header">
                    <h2>{t('Skills.title')}</h2>
                    <p>{t('Skills.description')}</p>
                </div>
            </div>
            <div data-aos="fade-up">
                <div className="skills-grid">
                    {skillsData.map((item) => (
                        <div key={item.id} className="skill-card">
                            {item.name}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;