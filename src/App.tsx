import "./App.css";
import Header from "./components/headers/Header";
import SecondHeader from "./components/headers/SecondHeader";
import AsideLayout from "./components/layouts/aside/AsideLayout";
import FooterLayout from "./components/layouts/FooterLayout";
import MainLayout from "./components/layouts/mainLayout/MainLayout";
import NavLayout from "./components/layouts/NavLayout";

function App() {
    return (
        <>
            <main className="main__container">
                <header className="header__container">
                    <Header />
                    <SecondHeader />
                </header>

                <section className="section__container">
                    <MainLayout />

                    <NavLayout />

                    <AsideLayout />
                </section>
                <FooterLayout />
            </main>
        </>
    );
}

export default App;
