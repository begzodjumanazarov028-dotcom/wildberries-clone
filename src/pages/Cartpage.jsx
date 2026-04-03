import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Cart } from "../components/Cart";
import { EmptyCart } from "../components/EmptyCart";

export function Cartpage() {
    const { cart } = useContext(CartContext);
    return (
        cart.length === 0 ? <EmptyCart /> : <Cart />
    )
}