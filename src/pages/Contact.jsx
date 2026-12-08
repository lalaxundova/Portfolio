import { useEffect, useRef } from 'react';
import '../scss/Contact.scss';
import { FiPhoneCall, FiMail, FiMapPin } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import Swal from 'sweetalert2';
import Aos from 'aos';
import { useTranslation } from 'react-i18next';

const Contact = () => {
    useEffect(() => {
        Aos.init({
            duration: 2000
        })
    }, []);
    const formRef = useRef();
    const handleSubmit = (e) => {
        e.preventDefault();

        emailjs
            .sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, formRef.current, {
                publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
            }
            )
            .then(
                () => {
                    Swal.fire({
                        title: "Uğurludur!",
                        text: "Mesajınız uğurla göndərildi!",
                        icon: "success",
                        confirmButtonText: "Əla"
                    });
                    formRef.current.reset();
                }

            );
    };

    const { t } = useTranslation();
    return (
        <section id="contact" className="contact-section">
            <div className="contact-container">
                <div data-aos="fade-right">
                    <div className="contact-card">
                        <h2>{t('Contact.title')}</h2>
                        <p className="subtitle">
                            {t('Contact.subtitle')}
                        </p>

                        <form ref={formRef} onSubmit={handleSubmit}>
                            <div className="form-row">
                                <input type="text" name="first_name" placeholder={t('Contact.firstName')}
                                    required />
                                <input type="text" name="last_name" placeholder={t('Contact.lastName')} required />
                            </div>

                            <div className="form-row">
                                <input type="email" name="user_email" placeholder={t('Contact.email')} required />
                                <input type="tel" name="user_phone" placeholder={t('Contact.phone')} />
                            </div>

                            <div className="form-group">
                                <textarea name="message" placeholder={t('Contact.message')} required>
                                </textarea>
                            </div>

                            <button type="submit" className="submit-btn">
                                {t('Contact.sendBtn')}
                            </button>
                        </form>
                    </div>
                </div>
                <div className="contact-info">
                    <div data-aos="fade-left" data-aos-duration="2000">
                        <div className="info-item">
                            <div className="icon">
                                <FiPhoneCall size={20} />
                            </div>
                            <div>
                                <span>{t('Contact.phoneLabel')}</span>
                                <p>+994 050 977 87 12</p>
                            </div>
                        </div>
                    </div>

                    <div data-aos="fade-left" data-aos-duration="2400">
                        <div className="info-item">
                            <div className="icon">
                                <FiMail size={20} />
                            </div>
                            <div>
                                <span>{t('Contact.emailLabel')}</span>
                                <p>akhundovalale13@gmail.com</p>
                            </div>
                        </div>
                    </div>

                    <div data-aos="fade-left" data-aos-duration="2800">
                        <div className="info-item">
                            <div className="icon">
                                <FiMapPin size={20} />
                            </div>
                            <div>
                                <span>{t('Contact.addressLabel')}</span>
                                <p>{t('Contact.addressValue')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;