import { Link } from "react-router";

export function EmptyCart() {
    return (
        <section className="emptycart">
            <div className="container">
                <div className="emptycart__wrap">
                    <div className="emptycart__img">
                        <img src="/images/Emptycart-img.webp" alt="emptycart-img" />
                    </div>
                    <h3 className="emptycart__title">В корзине пока пусто</h3>
                    <p className="emptycart__text">Загляните на главную — собрали там товары, которые могут вам понравиться</p>
                    <Link to={"/"} className="emptycart__button">Перейти на главную</Link>
                </div>
            </div>
        </section>
    )
}