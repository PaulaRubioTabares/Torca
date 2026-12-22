import "./App.css";

function App() {
    return (
        <>
            <main className="main__container">
                {/* <!-- Heder --> */}
                <header className="header__container">
                    {/* <!-- header 1 --> */}
                    <section className="menu">
                        <div className="logo__container">
                            <a href="#" className="logo">
                                Torca
                            </a>
                        </div>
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
                                <span className="menu__nav_span">
                                    servicios
                                </span>
                            </a>
                            <a href="#" className="nav__item">
                                <i className="bi bi-file-earmark-text-fill"></i>
                                <span className="menu__nav_span">
                                    {" "}
                                    noticias
                                </span>
                            </a>
                            <a href="#" className="nav__item">
                                <i className="bi bi-envelope-fill"></i>
                                <span className="menu__nav_span">contacto</span>
                            </a>
                        </nav>
                        <div className="nav__container">
                            <a
                                href="www.linkedin.com/in/paula-rubio-14a195370"
                                className="nav__item red__social"
                                target="_blank"
                            >
                                <i className="bi bi-linkedin"></i>
                            </a>
                            <a
                                href="https://github.com/PaulaRubioTabares?tab=repositories"
                                className="nav__item red__social"
                                target="_blank"
                            >
                                <i className="bi bi-github"></i>
                            </a>
                        </div>
                    </section>
                    {/* <!-- header 2 --> */}
                    <div className="header__2">
                        <p className="header__item">
                            Torca un lugar para los amantes de la naturaleza
                        </p>
                    </div>
                </header>

                {/* <!-- full page --> */}
                <section className="section__container">
                    {/* <!-- Contenido principal --> */}
                    <div className="article__container">
                        <article className="item__article" id="article__1">
                            <figure className="figure__article">
                                {/* <img src="assets/img/Article 1.jpg" alt="imagen" className="img__article"> */}
                                <h3 className="h__article">24/02/2026</h3>
                                <h2 className="h__article h2__article">
                                    Pinus
                                </h2>
                            </figure>
                            <p>
                                Pinus ponderosa, comúnmente conocido como el
                                pino ponderosa o pino amarillo occidental
                            </p>
                            <a
                                href="https://en.wikipedia.org/wiki/Pinus_ponderosa"
                                className="button__article"
                                target="_blank"
                            >
                                Leer mas...
                            </a>
                        </article>

                        <article className="item__article" id="article__2">
                            <figure className="figure__article">
                                {/* <img src="assets/img/Article 4.jpg" alt="imagen" className="img__article"> */}
                                <h3 className="h__article">24/02/2026</h3>
                                <h2 className="h__article h2__article">
                                    Rosal arbustivo
                                </h2>
                            </figure>
                            <p>
                                Arbusto, arbustivo o rosal de parque, es un
                                grupo de cultivares de rosas modernas de jardín.
                            </p>
                            <a
                                href="https://es.wikipedia.org/wiki/Arbusto_(rosa)"
                                className="button__article"
                                target="_blank"
                            >
                                Leer mas...
                            </a>
                        </article>

                        <article className="item__article" id="article__3">
                            <figure className="figure__article">
                                {/* <img src="assets/img/Article 2.jpg" alt="imagen" className="img__article"> */}
                                <h3 className="h__article">24/02/2026</h3>
                                <h2 className="h__article h2__article">
                                    Agapanthus africanus
                                </h2>
                            </figure>
                            <p>
                                Se trata de una planta herbácea, perennifolia,
                                rizomatosa
                            </p>
                            <a
                                href="#"
                                className="button__article"
                                target="_blank"
                            >
                                Leer mas...
                            </a>
                        </article>

                        <article className="item__article" id="article__4">
                            <figure className="figure__article">
                                {/* <img src="assets/img/Article 3.jpg" alt="imagen" className="img__article"> */}
                                <h3 className="h__article">24/02/2026</h3>
                                <h2 className="h__article h2__article">
                                    Acca sellowiana
                                </h2>
                            </figure>
                            <p>La feijoa (como se le conoce en Colombia)</p>
                            <a
                                href="https://es.wikipedia.org/wiki/Acca_sellowiana"
                                className="button__article"
                                target="_blank"
                            >
                                Leer mas...
                            </a>
                        </article>

                        <article className="item__article" id="article__5">
                            <figure className="figure__article">
                                {/* <img src="assets/img/Article 5.jpg" alt="imagen" className="img__article"> */}
                                <h3 className="h__article">24/02/2026</h3>
                                <h2 className="h__article h2__article">
                                    Rosal arbustivo
                                </h2>
                            </figure>
                            <p>
                                Arbusto, arbustivo o rosal de parque, es un
                                grupo de cultivares de rosas modernas de jardín.
                            </p>
                            <a
                                href="https://es.wikipedia.org/wiki/Arbusto_(rosa)"
                                className="button__article"
                                target="_blank"
                            >
                                Leer mas...
                            </a>
                        </article>

                        <article className="item__article" id="article__6">
                            <figure className="figure__article">
                                {/* <img src="assets/img/Article 6.jpeg" alt="imagen" className="img__article"> */}
                                <h3 className="h__article">24/02/2026</h3>
                                <h2 className="h__article h2__article">
                                    Pinus
                                </h2>
                            </figure>
                            <p>
                                Pinus ponderosa, comúnmente conocido como el
                                pino ponderosa o pino amarillo occidental
                            </p>
                            <a
                                href="https://en.wikipedia.org/wiki/Pinus_ponderosa"
                                className="button__article"
                                target="_blank"
                            >
                                Leer mas...
                            </a>
                        </article>
                    </div>
                    {/* <!-- nav 1 2 3 ... --> */}
                    <nav className="article_nav">
                        <a
                            href="#"
                            className="a__article_nav"
                            id="article__nav"
                        >
                            Inicio
                        </a>
                        <a href="#article__1" className="a__article_nav">
                            1
                        </a>
                        <a href="#article__2" className="a__article_nav">
                            2
                        </a>
                        <a href="#article__3" className="a__article_nav">
                            3
                        </a>
                        <a href="#article__4" className="a__article_nav">
                            4
                        </a>
                        <a href="#article__5" className="a__article_nav">
                            5
                        </a>
                        <a href="#article__6" className="a__article_nav">
                            6
                        </a>
                        <a href="#final" className="a__article_nav">
                            Final
                        </a>
                    </nav>

                    {/* <!-- Barra lateral --> */}
                    <aside className="aside__container">
                        <article className="aside__sticky">
                            <div className="aside__item">
                                <h2 className="h2__aside">
                                    Cartucho, Alcatraz
                                </h2>
                                {/* <img src="assets/img/Aside 3.jpg " alt="imagen" className="img__aside"> */}
                            </div>
                            <div className="aside__item">
                                <h2 className="h2__aside">
                                    FOTÍNIA (Photinia)
                                </h2>
                                {/* <img src="assets/img/Aside 2.jpg" alt="imagen" className="img__aside"> */}
                            </div>
                            <div className="aside__item">
                                <h2 className="h2__aside">El ciprés</h2>
                                {/* <img src="assets/img/Aside 1.jpg" alt="imagen" className="img__aside"> */}
                            </div>
                        </article>
                    </aside>
                </section>

                {/* <!-- footer --> */}

                <footer className="footer">
                    <p className="p__footer" id="final">
                        Desarrollado por Paula Rubio 2026
                    </p>
                </footer>
            </main>
        </>
    );
}

export default App;
