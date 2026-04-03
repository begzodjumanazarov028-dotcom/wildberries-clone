import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { DeleteOutlined, HeartOutlined, MinusOutlined, PlusOutlined } from '@ant-design/icons';
import { AnimatedPrice } from "../components/AnimatedPrice";
import { Link } from "react-router";

export function Cart() {
    const { cart, decrease, addToCart, selectAll, toggleSelect, deleteItem } = useContext(CartContext);
    const allSelected = cart.length > 0 && cart.every(item => item.selected);
    const selectedCount = cart.filter(item => item.selected).length;
    const totalPrice = cart
        .filter(item => item.selected)
        .reduce((sum, item) => sum + item.price * item.count, 0);

    return (
        <section className="cart">
            <div className="container">
                <div className="cart__wrap">
                    <div className="cart__wrap-left">
                        <div className="cart__left-top">
                            <div className="cart__title-wrap">
                                <span className="cart__title">Магазин</span>
                                <span className="cart__quantity">{cart.length} товара</span>
                            </div>
                            <div className="cart__checkbox-wrap">
                                <input
                                    type="checkbox"
                                    id="check"
                                    className="cart__checkbox"
                                    checked={allSelected}
                                    onChange={(e) => selectAll(e.target.checked)}
                                />
                                <label htmlFor="check" className="cart__label">Выбрать все</label>
                            </div>
                            <div className="cart__list">
                                {cart.map(item => (
                                    <div className="cart__item" key={item.id}>
                                        <div className="cart__item-img">
                                            <input
                                                className="cart__item-checkbox"
                                                type="checkbox"
                                                checked={item.selected}
                                                onChange={() => toggleSelect(item.id)}
                                            />
                                            <img
                                                src={item.images?.[0]}
                                                alt={item.title}
                                            />
                                        </div>
                                        <div className="cart__item-wrap">
                                            <div className="cart__info">
                                                <p className="cart__brand">{item.brand}</p>
                                                <h3 className="cart__title">{item.title}</h3>

                                                <div className="cart__item-buttons">
                                                    <button className="cart__item-button">
                                                        <HeartOutlined />
                                                    </button>
                                                    <button
                                                        className="cart__item-button"
                                                        onClick={() => deleteItem(item.id)}
                                                    >
                                                        <DeleteOutlined />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="cart__count">
                                                <button
                                                    className="cart__count-button"
                                                    onClick={() => decrease(item.id)}
                                                    disabled={item.count === 1}
                                                >
                                                    <MinusOutlined />
                                                </button>
                                                <span>{item.count}</span>
                                                <button className="cart__count-button" onClick={() => addToCart(item)}>
                                                    <PlusOutlined />
                                                </button>
                                            </div>
                                            <div className="cart__price">
                                                <span className="cart__price-new">
                                                    <AnimatedPrice value={item.price * item.count} />
                                                </span>
                                                <span className="cart__price-old">
                                                    <AnimatedPrice value={item.oldPrice * item.count} />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="cart__left-center">
                            <h2 className="cart__center-title">Способ доставки</h2>
                            <Link to={"/location"} className="cart__checkout-title">Выбрать адрес доставки</Link>
                        </div>
                        <div className="cart__left-bottom">
                            <div className="cart__bottom-left">
                                <h2 className="cart__bottom-title">Способ оплаты</h2>
                                <p className="cart__bottom-text">
                                    Выберите адрес доставки — после этого мы покажем все доступные способы оплаты
                                </p>
                            </div>
                            <div className="cart__bottom-right">
                                <h2 className="cart__bottom-title">Мои данные</h2>
                                <div className="cart__bottom-num">+998 91 429-13-11</div>
                            </div>
                        </div>
                    </div>
                    <div className="cart__wrap-right">
                        <div className="cart__checkout">
                            <Link to={"/location"} className="cart__checkout-title">Выбрать адрес доставки</Link>
                            <p className="cart__checkout-count">Товары, {selectedCount} шт</p>
                            <div className="cart__price-wrap">
                                <h2 className="cart__price-title">Итого</h2>
                                <h2 className="cart__price">
                                    <AnimatedPrice value={totalPrice} />
                                </h2>
                            </div>
                            <button className="cart__checkout-button">Заказать</button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}