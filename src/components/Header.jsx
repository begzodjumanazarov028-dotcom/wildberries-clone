import { BurgerIcon } from "../assets/icons/BurgerIcon";
import { LogoIcon } from "../assets/icons/LogoIcon";
import { CameraIcon } from "../assets/icons/CameraIcon";
import { LocationIcon } from "../assets/icons/LocationIcon";
import { ProfilIcon } from "../assets/icons/ProfilIcon";
import { CartIcon } from "../assets/icons/CartIcon";
import { Drawer } from "./Drawer";
import { useState } from "react";
import { CloseIcon } from "../assets/icons/CloseIcon";
import { Link } from "react-router-dom";
import { HeartIcon } from "../assets/icons/HeartIcon";


export function Header() {

    const [open, setIsOpen] = useState(false)

    const toggleDrawer = () => setIsOpen(prev => !prev)

    return (
        <>
            <header className="header">
                <div className="container">
                    <div className="header__wrap">
                        <a href="/" className="header__logo">
                            <LogoIcon />
                        </a>
                        <button className="header__burger-button" onClick={toggleDrawer}>
                            {open ? <CloseIcon /> : <BurgerIcon />}
                        </button>
                        <div className="header__search">
                            <input
                                type="text"
                                placeholder="Найти на Wildberries"
                                className="header__search-input"
                            />
                            <button className="header__search-camera">
                                <CameraIcon />
                            </button>
                        </div>
                        <div className="header__buttons">
                            <Link to={"/location"} className="header__button">
                                <LocationIcon />
                                <p className="header__button-text">Адреса</p>
                            </Link>
                            <Link to={"/favorite"} className="header__button">
                                <HeartIcon />
                                <p className="header__button-text">Избранные</p>
                            </Link>
                            <Link to={"/cart"} className="header__button">
                                <CartIcon />
                                <p className="header__button-text">Корзина</p>
                            </Link>
                        </div>
                        <div className="header__location-wrap">
                            <LocationIcon />
                        </div>
                    </div>
                </div>
            </header>
            <Drawer open={open} toggleDrawer={toggleDrawer} />
        </>
    )
}