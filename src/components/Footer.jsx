import { useTranslation } from 'react-i18next';
import '../scss/Footer.scss';

const Footer = () => {
  const { t } = useTranslation();
  
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <h3>Lala Akhundova</h3>
          <p>{t('Footer.role')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;