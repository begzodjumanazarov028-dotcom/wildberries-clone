import { useContext } from "react";
import { FavoriteContext } from "../context/FavoriteContext";
import { Card } from "./Card";

export function Favorite() {
    const { favorites } = useContext(FavoriteContext);

    return (
        <section className="favorite">
            <div className="container">
                <div className="favorite__wrap">
                    {favorites.map(item => (
                        <Card key={item.id} product={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}