import { Link } from "react-router-dom";

function ProductCard({ product }) {
    return (
        <div style={{
            border: "1px solid #ccc",
            padding: "15px",
            width: "200px",
            borderRadius: "8px",
            textAlign: "center",
            backgroundColor: "#f9f9f9"
        }}>
            <h3>{product.name}</h3>
            <p>Price: Rs. {product.price}</p>
            <Link
                to={`/products/${product.id}`}
                style={{
                    display: "inline-block",
                    marginTop: "10px",
                    padding: "5px 10px",
                    backgroundColor: "#222",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "5px"
                }}
            >
                View Details
            </Link>
        </div>
    );
}

export default ProductCard;
