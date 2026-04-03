import { useContext } from "react";
import { FavoriteContext } from "../context/FavoriteContext";
import { EmptyFavorite } from "../components/EmptyFavotite";
import { Favorite } from "../components/Favorite";

export function Favoritepage() {
    const { favorites } = useContext(FavoriteContext);

    return (
        favorites.length === 0 ? <EmptyFavorite /> : <Favorite />
    );
}