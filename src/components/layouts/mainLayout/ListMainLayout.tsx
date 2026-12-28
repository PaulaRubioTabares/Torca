import { type typeDataMainLayout } from "./dataMainLayout";

type Props = {
    item: typeDataMainLayout;
};

const ListMainLayout = ({ item }: Props) => {
    return (
        <>
            <figure className="figure__article">
                <img
                    src={item.image}
                    alt={`Article img ${item.nombre}`}
                    className="img__article"
                />
                <h3 className="h__article">{item.fecha}</h3>
                <h2 className="h__article h2__article">{item.nombre}</h2>
            </figure>
            <p>{item.texto}</p>
            <a href={item.ref} className="button__article" target="_blank">
                Leer mas...
            </a>
        </>
    );
};

export default ListMainLayout;
