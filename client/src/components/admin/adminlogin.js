
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function AdminLogin({ adminLogin }) {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await adminLogin({
                username: username.trim(),
                password: password
            });

            navigate('/admin/dashboard');

        } catch (error) {

            console.log("Login error:", error.response?.data || error.message);

            setError(
                error.response?.data?.message ||
                'Unable to connect to server'
            );
        }
    };

    return (
        <div className="admin-login">

            <h1>Admin Login</h1>

            <form onSubmit={handleLogin}>

                <label>Username</label>

                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    required
                />

                <br /><br />

                <label>Password</label>

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    required
                />

                <br /><br />

                <button type="submit">
                    Login
                </button>

            </form>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            <br />

            <Link to="/">
                Back to Home
            </Link>

        </div>
    );
}

export default AdminLogin;
