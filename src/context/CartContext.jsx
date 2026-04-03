import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    function addToCart(product) {
        setCart(prev => {
            const exist = prev.find(item => item.id === product.id);

            if (exist) {
                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, count: item.count + 1 }
                        : item
                );
            }

            return [...prev, { ...product, count: 1, selected: true }];
        });
    }

    function decrease(id) {
        setCart(prev =>
            prev
                .map(item =>
                    item.id === id
                        ? { ...item, count: item.count - 1 }
                        : item
                )
                .filter(item => item.count > 0)
        );
    }

    function toggleSelect(id) {
        setCart(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, selected: !item.selected }
                    : item
            )
        );
    }

    function selectAll(checked) {
        setCart(prev =>
            prev.map(item => ({
                ...item,
                selected: checked
            }))
        );
    }

    function deleteItem(id) {
        setCart(prev => prev.filter(item => item.id !== id));
    }

    return (
        <CartContext.Provider value={{ cart, addToCart, decrease, toggleSelect, selectAll, deleteItem }}>
            {children}
        </CartContext.Provider>
    );
}