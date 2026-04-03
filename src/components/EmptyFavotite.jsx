import { Link } from "react-router";

export function EmptyFavorite() {
    return (
        <section className="emptyfavorite">
            <div className="container">
                <div className="emptyfavorite__wrap">
                    <div className="emptyfavorite__img">
                        <img src="/images/Emptyfavorite.webp" alt="emptyfavorite-img" />
                    </div>
                    <h3 className="emptyfavorite__title">В избранном пока пусто</h3>
                    <p className="emptyfavorite__text">
                        Добавляйте сюда всё, что понравилось. Так не придётся долго искать, когда захотите посмотреть или купить.
                    </p>
                    <Link to={"/"} className="emptyfavorite__button">Перейти на главную</Link>
                </div>
            </div>
        </section>
    )
}