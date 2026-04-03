import { useEffect, useState } from "react";
import { LeftIcon } from "../assets/icons/LeftIcon";
import { RightIcon } from "../assets/icons/RightIcon";

export function Banner() {
    const [slides, setSlides] = useState([]);

    useEffect(() => {
        fetch("https://6a7dc08c433c3dac.mokky.dev/swiper")
            .then(res => res.json())
            .then(data => setSlides(data))
    }, [])

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent(prev => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 8000);

        return () => clearInterval(interval);
    }, [slides]);


    const [current, setCurrent] = useState(0);

    const prevSlide = () => {
        setCurrent(current === 0 ? slides.length - 1 : current - 1);
    };

    const nextSlide = () => {
        setCurrent(current === slides.length - 1 ? 0 : current + 1);
    };

    return (
        <section className="banner">
            <div className="container">
                <div className="banner__wrap">
                    <div className="banner__info">
                        <img src="/images/banner__info.webp" alt="banner_info" className="banner__img" />
                    </div>
                    <div className="banner__swiper">
                        <div className="banner__swiper-track"
                            style={{ transform: `translateX(-${current * 100}%)` }}
                        >
                            {slides.map((slide, index) => (
                                <div className="banner__swiper-slide" key={index}>
                                    <img src={slide.image} alt={`Слайд ${slide.id}`} />
                                </div>
                            ))}
                        </div>
                        <button className="banner__swiper-arrow left" onClick={prevSlide}>
                            <LeftIcon />
                        </button>
                        <button className="banner__swiper-arrow right" onClick={nextSlide}>
                            <RightIcon />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}