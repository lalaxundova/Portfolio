import '../scss/Projects.scss';
import JewerlySite from "../assets/Photo/JewerlySite.png"
import GitHubFinder from "../assets/Photo/GitHubFinder.png"
import CarSite from "../assets/Photo/CarSite.png"
import MusicFlow from "../assets/Photo/MusicFlow.png"
import Clock from "../assets/Photo/Clock.png"
import Savoy from "../assets/Photo/Savoy.png"
import { useEffect } from 'react';
import Aos from 'aos';
import { useTranslation } from 'react-i18next';

const Projects = () => {
    useEffect(() => {
        Aos.init({
            duration: 800
        });
    }, []);
    const { t } = useTranslation();

    return (
        <section id="projects" className="projects-section">
            <div className="projects-header">
                <div data-aos="fade-up">
                    <h2>{t('Projects.title')}</h2>
                    <p>{t('Projects.description')}</p>
                </div>
            </div>



            <div className="projects-grid">
                <div data-aos="fade-up">
                    <div className="project-card">
                        <div className="img-placeholder">
                            <img src={JewerlySite} alt="Project 1" />
                        </div>
                        <p className='projects-name'>ReactJS Lessons - Other Hook</p>
                    </div>

                </div>



                <div data-aos="fade-up">
                    <div className="project-card">
                        <div className="img-placeholder">
                            <img src={GitHubFinder} alt="Project 2" />
                        </div>
                        <p className='projects-name'>ReactJS Lessons - Git Hub Finder</p>
                    </div>

                </div>


                <div data-aos="fade-up">
                    <div className="project-card">
                        <div className="img-placeholder">
                            <img src={CarSite} alt="Project 3" />
                        </div>
                        <p className='projects-name'>Position-Transition-Transition</p>
                    </div>

                </div>



                <div data-aos="fade-up">
                    <div className="project-card">
                        <div className="img-placeholder">
                            <img src={MusicFlow} alt="Project 4" />
                        </div>
                        <p className='projects-name'>DOM</p>
                    </div>

                </div>



                <div data-aos="fade-up">
                    <div className="project-card">
                        <div className="img-placeholder">
                            <img src={Clock} alt="Project 5" />
                        </div>
                        <p className='projects-name'>DOM</p>
                    </div>

                </div>



                <div data-aos="fade-up">
                    <div className="project-card">
                        <div className="img-placeholder">
                            <img src={Savoy} alt="Project 6" />
                        </div>
                        <p className='projects-name'>BOOTSTRAP</p>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Projects;