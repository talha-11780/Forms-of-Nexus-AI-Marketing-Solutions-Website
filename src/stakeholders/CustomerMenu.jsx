import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function CustomerMenu() {
  const { isLoggedIn, userAccess, fullName, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg bg-dark border-bottom border-body" data-bs-theme="dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Nexus AI Marketing Solutions</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#customerMenu"
          aria-controls="customerMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="customerMenu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/customer/register">Register</Link></li>
            {isLoggedIn ? (
              <>
                <li className="nav-item">
                  <span className="nav-link">{fullName} ({userAccess})</span>
                </li>
                <li className="nav-item">
                  <button
                    className="nav-link"
                    onClick={() => {
                      logout();
                      navigate('/');
                    }}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item"><Link className="nav-link" to="/customer/login">Customer Login</Link></li>
            )}
            <li className="nav-item"><Link className="nav-link" to="/customer/contact">Contact Us</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/customer/feedback">Feedback</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/customer/book-call">Book a Free Call</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
