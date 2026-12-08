import { useEffect } from 'react';
import '../scss/About.scss';
import Aos from 'aos';
import { useTranslation } from 'react-i18next';

const About = () => {
    useEffect(() => {
        Aos.init({
            duration: 1000
        });
    }, []);
    
    const { t } = useTranslation();


    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <div className="about-timeline">
                    <div className="timeline-item">
                        <div className="circle"></div>
                        <div data-aos="fade-up">
                            <h3>{t('About.whoAmITitle')}</h3>
                            <p>{t('About.whoAmIDesc')}</p>
                        </div>
                    </div>

                    <div className="timeline-item">
                        <div className="circle"></div>
                        <div data-aos="fade-up">
                            <h3>{t('About.whatIDoTitle')}</h3>
                            <p>{t('About.whatIDoDesc')}</p>
                        </div>
                    </div>

                    <div className="timeline-item">
                        <div className="circle"></div>
                        <div data-aos="fade-up">
                            <h3>{t('About.whatToExpectTitle')}</h3>
                            <p>{t('About.whatToExpectDesc')}</p>
                        </div>
                    </div>
                </div>

                <div data-aos="fade-up">
                    <div className="about-code-card">
                        <div className="code-header">
                            <span className="dot red"></span>
                            <span className="dot yellow"></span>
                            <span className="dot green"></span>
                            <span className="filename">developer.json</span>
                        </div>
                        <div className="code-body">
                            <div>
                                {`{
  "name": "Lala Akhundova",
  "university": "Khazar University",
  "major": "Math & CS Education",
  "skills": ["React", "JavaScript", "HTML/CSS"],
}`}
                            </div>
                        </div>
                    </div>

                </div>
                <div data-aos="fade-left">
                    <div className="about-title-vertical">
                        {t('About.verticalTitle')}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

