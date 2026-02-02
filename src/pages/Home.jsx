import React from "react";
import { Link } from "react-router-dom";

function Home() {
    return (
        <div style={styles.container}>
            <h1>Welcome to My Store!</h1>
            <p>Discover amazing products at great prices.</p>
            <Link to="/products">
                <button style={styles.button}>Go to Products Page</button>
            </Link>
        </div>
    );
}

const styles = {
    container: {
        textAlign: "center",
        marginTop: "100px"
    },
    button: {
        padding: "10px 20px",
        marginTop: "20px",
        backgroundColor: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        fontWeight: "bold"
    }
};

export default Home;


