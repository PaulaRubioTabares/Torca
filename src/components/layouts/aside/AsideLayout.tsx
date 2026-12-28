import { dataAside, type typeDataAside } from "./dataAsideLayout";

const AsideLayout = () => {
    const info: typeDataAside[] = dataAside;
    return (
        <aside className="aside__container">
            <article className="aside__sticky">
                {info.map((item) => (
                    <div key={item.id} className="aside__item">
                        <h2 className="h2__aside">{item.nombre}</h2>
                        <img
                            src={item.image}
                            alt={`Aside img ${item.nombre}`}
                            className="img__aside"
                        />
                    </div>
                ))}
            </article>
        </aside>
    );
};

export default AsideLayout;
