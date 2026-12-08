import { useEffect } from 'react';
import '../scss/Education.scss';
import Aos from 'aos';
import { useTranslation } from 'react-i18next';
import { educationData } from '../data/portfolioData';

const Education = () => {
    const { t } = useTranslation();

    useEffect(() => {
        Aos.init({
            duration: 1000,
            once: true
        });
    }, []);

    return (
        <section id="education" className="education-section">
            <div data-aos="fade-down">
                <div className="education-header">
                    <span className="subtitle">{t('Education.subtitle')}</span>
                    <h2>{t('Education.title')}</h2>
                    <p>{t('Education.description')}</p>
                </div>
            </div>

            <div data-aos="fade-up" data-aos-duration="2000">
                <div className="education-grid">
                    {educationData.map((item) => (
                        <div key={item.id} className="education-card">
                            <span className="badge">{item.badge}</span>
                            <h3>{item.title}</h3>
                            <p className="desc">{item.desc}</p>
                            <span className="date">{item.date}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;