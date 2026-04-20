import { LogOut, ArrowLeft, Heart } from 'lucide-react';
import './Logout.css';
import { Link } from 'react-router';
import { useDispatch } from 'react-redux';
import { removeUser } from '../slice/UserSlice';
const Logout = () => {

    const dispatch = useDispatch();

    const handleLogout = () => {
        console.log("User logged out");
        // Clear tokens/session here and redirect to home
        dispatch(removeUser());
    };

    return (
        <div className="logout-page">
            <div className="logout-card">
                <div className="logout-icon-wrapper">
                    <LogOut size={32} />
                </div>

                <h1>Logging Out?</h1>
                <p>Are you sure you want to end your current session? We`ll miss having you around!</p>

                <div className="logout-actions">
                    <Link to="/post-logout">
                        <button className="btn-confirm-logout" onClick={handleLogout}>
                            Yes, Log Me Out
                        </button>
                    </Link>

                    <button className="btn-cancel" onClick={() => window.history.back()}>
                        <ArrowLeft size={18} />
                        Go Back
                    </button>
                </div>

                <div className="logout-footer">
                    <Heart size={14} fill="#ef4444" color="#ef4444" />
                    <span>Thanks for using!!!!</span>
                </div>
            </div>
        </div>
    );
};

export default Logout;