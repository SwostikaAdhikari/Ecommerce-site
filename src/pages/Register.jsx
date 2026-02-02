import { useState } from "react";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";

function Register() {
    const [email, setEmail] = useState("");       // user email
    const [password, setPassword] = useState(""); // user password
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            setMessage("Please fill all fields");
            return;
        }
        try {
            // Firebase function to create a user
            await createUserWithEmailAndPassword(auth, email, password);
            setMessage("Registration successful!");
            navigate("/login"); // redirect to login page
        } catch (error) {
            setMessage(error.message); // show Firebase error
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>Register</h1>
            <form onSubmit={handleRegister}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <br />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <br />
                <button type="submit">Register</button>
            </form>
            <p>{message}</p>
            <p>
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </div>
    );
}

export default Register;

