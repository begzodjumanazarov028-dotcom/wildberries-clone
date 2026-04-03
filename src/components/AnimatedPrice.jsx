import { useEffect, useState } from "react";

export function AnimatedPrice({ value }) {
    const [display, setDisplay] = useState(value);

    useEffect(() => {
        let start = display;
        let end = value;

        if (start === end) return;

        let startTime = null;

        const animate = (time) => {
            if (!startTime) startTime = time;
            const progress = Math.min((time - startTime) / 200, 1);

            const current = Math.floor(start + (end - start) * progress);
            setDisplay(current);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [value]);

    return <span>{display.toLocaleString()} ₽</span>;
}