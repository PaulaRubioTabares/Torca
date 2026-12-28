import "bootstrap-icons/font/bootstrap-icons.css";
import NavHeader from "./NavHeader";

const Header = () => {
    return (
        <section className="menu">
            <div className="logo__container">
                <p className="logo">Torca</p>
            </div>
            <NavHeader />
            <div className="nav__container">
                <a
                    href="www.linkedin.com/in/paula-rubio-14a195370"
                    className="nav__item red__social"
                    target="_blank"
                >
                    <i className="nav__item bi bi-linkedin"></i>
                </a>
                <a
                    href="https://github.com/PaulaRubioTabares?tab=repositories"
                    className="nav__item red__social"
                    target="_blank"
                >
                    <i className="nav__item bi bi-github"></i>
                </a>
            </div>
        </section>
    );
};

export default Header;
