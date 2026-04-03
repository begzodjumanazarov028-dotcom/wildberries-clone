import { useEffect, useState } from "react";
import { Card } from "./Card"

export function Products() {
    const [products, setProducts] = useState([])

    useEffect(() => {
        fetch("https://6a7dc08c433c3dac.mokky.dev/products")
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.log(err));
    }, [])

    return (
        <section className="products">
            <div className="container">
                <div className="products__wrap">
                    {products.map(product => (
                        <Card key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}