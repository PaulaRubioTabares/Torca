const NavHeader = () => {
    return (
        <nav className="menu__nav__container">
            <a href="#" className="nav__item">
                <i className="bi bi-house-door-fill"></i>
                <span className="menu__nav_span">inicio</span>
            </a>
            <a href="#" className="nav__item">
                <i className="bi bi-person-fill"></i>
                <span className="menu__nav_span">nosotros</span>
            </a>
            <a href="#" className="nav__item">
                <i className="bi bi-wechat"></i>
                <span className="menu__nav_span">servicios</span>
            </a>
            <a href="#" className="nav__item">
                <i className="bi bi-file-earmark-text-fill"></i>
                <span className="menu__nav_span"> noticias</span>
            </a>
            <a href="#" className="nav__item">
                <i className="bi bi-envelope-fill"></i>
                <span className="menu__nav_span">contacto</span>
            </a>
        </nav>
    );
};

export default NavHeader;
