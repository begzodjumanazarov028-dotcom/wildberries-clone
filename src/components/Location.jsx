export function Location() {
    return (
        <section className="location">
            <div className="container">
                <div className="location__wrap">
                    <h2 className="location__title">Доставка</h2>
                    <div className="location__banner">
                        <div className="location__left">
                            <p className="location__banner-title">Быстро доставим любой Ваш заказ по всему Узбекистану</p>
                            <div className="location__banner-info">
                                <div className="location__info-item">
                                    <div className="location__info-img">
                                        <img src="/images/item-img.png" alt="item-img" />
                                    </div>
                                    <p className="location__info-title">Бесплатная доставка. В большинстве населённых пунктов</p>
                                </div>
                                <div className="location__info-item">
                                    <div className="location__info-img">
                                        <img src="/images/item-img2.png" alt="item-img" />
                                    </div>
                                    <p className="location__info-title">Доставка круглый год по всему Узбекистану</p>
                                </div>
                                <div className="location__info-item">
                                    <div className="location__info-img">
                                        <img src="/images/item-img3.png" alt="item-img" />
                                    </div>
                                    <p className="location__info-title">Возврат товара при примерке</p>
                                </div>
                            </div>
                            <button className="location__banner-button">Узнать условия</button>
                        </div>
                        <div className="location__right">
                            <img src="/images/drone.png" alt="drone" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}