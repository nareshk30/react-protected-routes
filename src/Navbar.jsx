import { Settings, LogOut, User } from 'lucide-react';
import './Navbar.css';
import { Link } from 'react-router';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-container">

                {/* Navigation Links */}
                <ul className="nav-links">
                    <li><Link to="/home">Home</Link></li>
                    <li><Link to="/dashboard">Dashboard</Link></li>
                    <li className="nav-item-dropdown">
                        <Link className="nav-link-icon" to="/actions">Actions</Link>
                    </li>
                </ul>

                {/* User Settings & Auth */}
                <div className="nav-actions">
                    <Link to="/settings">
                        <button className="nav-icon-btn" title="Settings">
                            <Settings size={20} />
                        </button>
                    </Link>

                    <div className="nav-divider"></div>

                    <Link to="/login">
                        <button className="btn-login">
                            <User size={18} />
                            <span>Login</span>
                        </button>
                    </Link>
                    <Link to="/logout">
                        <button className="btn-logout" title="Logout">
                            <LogOut size={20} />
                        </button>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;