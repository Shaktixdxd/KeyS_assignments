import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <Link to={isAdmin ? "/admin" : "/dashboard"} className="navbar-brand">
                    ✈️ Flight Manager
                </Link>

                <div className="navbar-menu">
                    {user && (
                        <>
                            <span className="user-info">
                                {user.username} <span className="user-role">({user.role})</span>
                            </span>
                            <button onClick={handleLogout} className="btn btn-outline btn-sm">
                                Logout
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
