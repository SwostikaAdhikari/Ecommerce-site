import { useParams } from "react-router-dom";

function ProductDetail() {
    const { id } = useParams();

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Product Detail Page</h2>
            <p>Product ID: {id}</p>
            <p>Here you can show detailed info about the product.</p>
        </div>
    );
}

export default ProductDetail;
