import React, { useState, useContext } from "react";
import { auth, googleProvider } from "../firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { UserContext } from "../context/UserContext";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();
    const { setUser } = useContext(UserContext);

    // Email/password login
    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Set cookie (2 hours)
            Cookies.set("userEmail", user.email, { expires: 1 / 12 });
            Cookies.set("uid", user.uid, { expires: 1 / 12 });
            Cookies.set("accessToken", await user.getIdToken(), { expires: 1 / 12 });

            setUser(user.email); // Update global state
            setMessage("Login successful ✅");
            navigate("/");
        } catch (error) {
            setMessage(error.message);
        }
    };

    // Google login
    const handleGoogleLogin = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;
            const credential = GoogleAuthProvider.credentialFromResult(result);
            const token = credential.accessToken;

            // Set cookies (2 hours)
            Cookies.set("uid", user.uid, { expires: 1 / 12 });
            Cookies.set("accessToken", token, { expires: 1 / 12 });
            Cookies.set("displayName", user.displayName, { expires: 1 / 12 });
            Cookies.set("photoURL", user.photoURL, { expires: 1 / 12 });

            setUser(user.displayName); // Update global state
            setMessage("Google login successful ✅");
            navigate("/");
        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Login</h2>

            {/* Email/Password Form */}
            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ margin: "5px" }}
                />
                <br />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ margin: "5px" }}
                />
                <br />
                <button type="submit" style={{ margin: "5px" }}>Login</button>
            </form>

            <p>OR</p>

            {/* Google Login */}
            <button onClick={handleGoogleLogin} style={{ margin: "5px" }}>
                Sign in with Google
            </button>

            <p>{message}</p>
        </div>
    );
}

export default Login;
