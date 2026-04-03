import { useEffect, useState, useContext } from "react";
import { HeartOutlined } from '@ant-design/icons';
import { Link } from "react-router-dom";

import { CartContext } from "../context/CartContext";
import { FavoriteContext } from "../context/FavoriteContext";

export function Card({ product }) {
    const [liked, setLiked] = useState(false);

    const { addToCart } = useContext(CartContext);

    const { favorites, toggleFavorite } = useContext(FavoriteContext);

    const isLiked = favorites.some(item => item.id === product.id);


    return (
        <Link to={`/productpage/${product.id}`} className="card">
            <div className="card__image">
                <img src={product.images?.[0]} alt={product.title} />
                <button
                    className={`card__favorite ${isLiked ? "active" : ""}`}
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleFavorite(product);
                    }}
                >
                    <HeartOutlined />
                </button>
                <div className="card__discount">
                    -{product.discount}%
                </div>
                <div className="card__badge">
                    ХОРОШАЯ ЦЕНА
                </div>
            </div>
            <div className="card__info">
                <div className="card__price">
                    <span className="price-new">
                        {product.price} ₽
                    </span>
                    <span className="price-old">
                        {product.oldPrice} ₽
                    </span>
                </div>
                <div className="card__title">
                    {product.brand} / {product.title}
                </div>
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        addToCart(product)
                    }}
                    className="card__delivery">
                    {product.delivery}
                </button>
            </div>
        </Link>
    );
}