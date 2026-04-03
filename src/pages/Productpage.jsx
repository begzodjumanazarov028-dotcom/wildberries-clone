import { useEffect, useState } from "react";
import { ArrowIcon } from "../assets/icons/ArrowIcon";
import { FavoriteIcon } from "../assets/icons/FavoriteIcon";
import { RightIcon } from "../assets/icons/RightIcon";
import { LeftIcon } from "../assets/icons/LeftIcon";
import { Link, useParams } from "react-router-dom";
import { ReturnIcon } from "../assets/icons/ReturnIcon";
import { TryonIcon } from "../assets/icons/TryonIcon";
import { WalletIcon } from "../assets/icons/WalletIcon";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export function Productpage() {

    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        fetch(`https://6a7dc08c433c3dac.mokky.dev/products/${id}`)
            .then(res => res.json())
            .then(data => setProduct(data));
    }, [id]);

    const { addToCart } = useContext(CartContext);

    if (!product) return <div>Loading...</div>;

    const images = product.images;

    const prevSlide = () => {
        setCurrent(current === 0 ? images.length - 1 : current - 1);
    };

    const nextSlide = () => {
        setCurrent(current === images.length - 1 ? 0 : current + 1);
    };

    return (
        <section className="productpage">
            <div className="container">
                <div className="productpage__wrap">
                    <div className="productpage__buttons-wrap">
                        <Link to={"/"} className="productpage__arrow-button">
                            <ArrowIcon />
                        </Link>
                        <button className="productpage__favorite-button">
                            <FavoriteIcon />
                        </button>
                    </div>
                    <div className="wrap">
                        <div className="productpage__swiper-wrap">
                            <div className="productpage__thumbs">
                                {images.map((img, i) => (
                                    <div
                                        key={i}
                                        className={`productpage__thumb ${current === i ? "active" : ""}`}
                                        onClick={() => setCurrent(i)}
                                    >
                                        <img src={img} />
                                    </div>
                                ))}
                            </div>
                            <div className="productpage__main-slider">
                                <div
                                    className="productpage__main-track"
                                    style={{ transform: `translateX(-${current * 100}%)` }}
                                >
                                    {images.map((img, i) => (
                                        <div className="productpage__main-slide" key={i}>
                                            <img src={img} />
                                        </div>
                                    ))}
                                </div>
                                <button className="productpage__slider-arrow left" onClick={nextSlide}>
                                    <RightIcon />
                                </button>

                                <button className="productpage__slider-arrow right" onClick={prevSlide}>
                                    <LeftIcon />
                                </button>
                            </div>

                        </div>

                        <div className="productpage__info">
                            <p className="productpage__brand">{product.brand}</p>
                            <h3 className="productpage__title">{product.title}</h3>
                            <div className="productpage__item-wrap">
                                <div className="productpage__item">
                                    <p className="productpage__item-text">Артикул</p>
                                    <p className="productpage__item-number">874358823</p>
                                </div>
                                <div className="productpage__item">
                                    <p className="productpage__item-text">Длина упаковки</p>
                                    <p className="productpage__item-number">15 см</p>
                                </div>
                                <div className="productpage__item">
                                    <p className="productpage__item-text">Высота упаковки</p>
                                    <p className="productpage__item-number">10 см</p>
                                </div>
                                <div className="productpage__item">
                                    <p className="productpage__item-text">Ширина упаковки</p>
                                    <p className="productpage__item-number">15 см</p>
                                </div>
                            </div>
                            <p className="productpage__specs">Характеристики и описание</p>
                            <div className="productpage__benefits">
                                <div className="productpage__benefits-item">
                                    <ReturnIcon />
                                    14 дней на возврат
                                </div>
                                <div className="productpage__benefits-item">
                                    <TryonIcon />
                                    Есть примерка
                                </div>
                            </div>
                        </div>

                        <div className="productpage__box-wrap">
                            <div className="productpage__box">
                                <div className="productpage__card-price">
                                    <span className="productpage__price-new">
                                        <WalletIcon />
                                        {product.price} ₽
                                    </span>
                                    <span className="productpage__price-old">
                                        {product.oldPrice} ₽
                                    </span>
                                </div>
                                <div className="productpage__box-buttons">
                                    <button
                                        className="productpage__button-add"
                                        onClick={() => addToCart(product)}
                                    >
                                        Добавить в корзину
                                    </button>
                                    <button className="productpage__button-buy">Купить сейчас</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}