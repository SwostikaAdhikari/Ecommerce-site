import ProductCard from "../components/ProductCard";

function Products() {
    const products = [
        { id: 1, name: "Laptop", price: 50000 },
        { id: 2, name: "Mobile", price: 20000 },
        { id: 3, name: "Headphones", price: 5000 },
    ];

    return (
        <div style={{ textAlign: "center" }}>
            <h2>Products</h2>
            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
                {products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>
    );
}

export default Products;
