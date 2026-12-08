import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../scss/Header.scss';
import { useTranslation } from 'react-i18next';

const Header = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    localStorage.setItem("language", language);
  };

  return (
    <Navbar expand="md" fixed="top" className="custom-navbar">
      <Container>
        <Navbar.Brand href="#about" className="navbar-logo">
          Lala Akhundova
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-menu" />
        <Navbar.Collapse id="navbar-menu">
          <Nav className="ms-auto navbar-links">
            <Nav.Link href="#hero">{t('Header.home')}</Nav.Link>
            <Nav.Link href="#about">{t('Header.about')}</Nav.Link>
            <Nav.Link href="#projects">{t('Header.projects')}</Nav.Link>
            <Nav.Link href="#education">{t('Header.education')}</Nav.Link>
            <Nav.Link href="#skills">{t('Header.skills')}</Nav.Link>
            <Nav.Link href="#contact">{t('Header.contact')}</Nav.Link>
          </Nav>
        </Navbar.Collapse>

        <div>
          <button onClick={() => changeLanguage('az')} className="lang-switcher">
            AZ
          </button>
          <button onClick={() => changeLanguage('en')} className="lang-switcher">
            EN
          </button>
        </div>

      </Container>
    </Navbar>
  );
};

export default Header;