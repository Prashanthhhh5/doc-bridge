import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, UploadCloud, Library, LogIn, LogOut, User, LayoutDashboard, Search, UserPlus } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, signOut } = useUser();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const handleSignOut = () => { signOut(); navigate('/'); };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <BookOpen size={28} color="#6366f1" />
        DocBridge
      </Link>

      <div className="nav-links">
        <Link to="/materials" className={`nav-link ${isActive('/materials')}`}>
          <Library size={18} /> Materials
        </Link>
        <Link to="/search" className={`nav-link ${isActive('/search')}`}>
          <Search size={18} /> Search
        </Link>
        <Link to="/upload" className={`nav-link ${isActive('/upload')}`}>
          <UploadCloud size={18} /> Upload
        </Link>
        {currentUser && (
          <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>
            <LayoutDashboard size={18} /> Dashboard
          </Link>
        )}
      </div>

      <div className="nav-auth glass-panel">
        {currentUser ? (
          <>
            <Link to="/profile" className="auth-user-chip">
              <div className="nav-avatar" style={{ background: currentUser.avatarColor }}>
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <span>{currentUser.name}</span>
            </Link>
            <button type="button" className="btn btn-secondary auth-button" onClick={handleSignOut}>
              <LogOut size={16} /> Sign Out
            </button>
          </>
        ) : (
          <div className="nav-guest-btns">
            <Link to="/login" className="btn btn-secondary auth-button">
              <LogIn size={16} /> Sign In
            </Link>
            <Link to="/register" className="btn btn-primary auth-button">
              <UserPlus size={16} /> Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
