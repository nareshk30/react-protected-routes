import { CheckCircle, ArrowRight, Home } from 'lucide-react';
import './PostLogout.css';

const PostLogout = () => {
  return (
    <div className="post-logout-page">
      <div className="success-container">
        <div className="success-check">
          <CheckCircle size={48} />
        </div>
        
        <h1>Successfully Logged Out</h1>
        <p>You have been safely signed out of your account. See you again soon!</p>

        <div className="post-logout-actions">
          <a href="/login" className="btn-relogin">
            Sign Back In <ArrowRight size={18} />
          </a>
          <a href="/" className="btn-go-home">
            <Home size={18} /> Return Home
          </a>
        </div>

        <div className="security-note">
          <p>For extra security, you may want to close this browser tab.</p>
        </div>
      </div>
    </div>
  );
};

export default PostLogout;