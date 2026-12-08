import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import myPhoto from '../assets/Photo/myPhoto.png';
import '../scss/Hero.scss';
import AOS from 'aos';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const Hero = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000
        });
    }, [])
    const { t } = useTranslation();

    
    return (
        <section id="hero" className="hero">
            <div className="hero-container">
                <div className="hero-content">
                    <div data-aos="fade-up">
                        <span className="greeting">{t('Hero.greeting')}</span>

                        <h1 className="title">
                            {t('Hero.roleLine1')}<br />{t('Hero.roleLine2')}
                        </h1>

                        <p className="description">
                            {t('Hero.description')}
                        </p>

                    </div>

                    <div className="hero-actions" data-aos="fade-up">
                        <a href="#projects" className="download-btn">
                            {t('Hero.viewProjects')}
                        </a>

                        <div className="social-links" data-aos="fade-up">
                            <a href="https://github.com">
                                <i className="fab fa-github"><FaGithub /></i>
                            </a>
                            <a href="https://linkedin.com" data-aos="fade-up">
                                <i className="fab fa-linkedin-in"><FaLinkedin /></i>
                            </a>
                            <a href="mailto:example@gmail.com" data-aos="fade-up">
                                <i className="fas fa-envelope"><FaEnvelope /></i>
                            </a>
                        </div>
                    </div>
                </div>

                <div data-aos="fade-up">
                    <div className="hero-image">
                        <img src={myPhoto} alt="Lala Akhundova" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;