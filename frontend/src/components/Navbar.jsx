import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaSignOutAlt, FaUserCircle } from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">LeadManager</Link>
            </div>
            <div className="navbar-links">
                {user ? (
                    <>
                        <Link to="/dashboard">Dashboard</Link>
                        <div className="user-info">
                            <FaUserCircle className="icon" />
                            <span>{user.username} ({user.role})</span>
                        </div>
                        <button onClick={handleLogout} className="btn-logout">
                            <FaSignOutAlt /> Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
