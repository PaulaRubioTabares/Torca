import { dataMainLayout, type typeDataMainLayout } from "./dataMainLayout";
import ListMainLayout from "./ListMainLayout";

const MainLayout = () => {
    const info: typeDataMainLayout[] = dataMainLayout;
    return (
        <div className="article__container">
            {info.map((item) => (
                <article
                    key={item.id}
                    className="item__article"
                    id={`article__${item.id}`}
                >
                    <ListMainLayout item={item} />
                </article>
            ))}
        </div>
    );
};

export default MainLayout;
