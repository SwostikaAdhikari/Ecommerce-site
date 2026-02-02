import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

function Navbar() {
    const [user, setUser] = useState(Cookies.get("userEmail")); // read cookie initially
    const navigate = useNavigate();

    // Listen for cookie changes (simple trick: interval)
    useEffect(() => {
        const interval = setInterval(() => {
            const email = Cookies.get("userEmail");
            setUser(email || null);
        }, 500); // check every 0.5s

        return () => clearInterval(interval);
    }, []);

    const handleLogout = () => {
        Cookies.remove("userEmail");
        setUser(null);
        navigate("/login");
    };

    return (
        <nav style={{ textAlign: "center", margin: "20px 0" }}>
            <Link to="/" style={{ margin: "0 10px" }}>Home</Link>
            <Link to="/about" style={{ margin: "0 10px" }}>About</Link>
            <Link to="/products" style={{ margin: "0 10px" }}>Products</Link>

            {user ? (
                <>
                    <span style={{ margin: "0 10px" }}>Welcome, {user}</span>
                    <button onClick={handleLogout} style={{ margin: "0 10px" }}>Logout</button>
                </>
            ) : (
                <>
                    <Link to="/login" style={{ margin: "0 10px" }}>Login</Link>
                    <Link to="/register" style={{ margin: "0 10px" }}>Register</Link>
                </>
            )}
        </nav>
    );
}

export default Navbar;
