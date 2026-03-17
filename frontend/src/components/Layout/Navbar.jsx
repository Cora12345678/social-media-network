import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, Home, User, Bell } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="glass-nav">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-black text-brand flex items-center gap-2 drop-shadow-sm">
          SocialSpace
        </Link>

        <nav className="flex items-center gap-6 text-slate-600">
          <Link to="/" className="hover:text-brand transition-all p-2 rounded-xl hover:bg-white/50 active:scale-90">
            <Home size={22} strokeWidth={2.5} />
          </Link>
          <button className="hover:text-brand transition-all p-2 rounded-xl hover:bg-white/50 active:scale-90 relative">
            <Bell size={22} strokeWidth={2.5} />
          </button>
          <Link to={`/profile/${user?._id}`} className="hover:text-brand transition-all p-2 rounded-xl hover:bg-white/50 active:scale-90">
            <User size={22} strokeWidth={2.5} />
          </Link>
          <button onClick={handleLogout} className="hover:text-red-500 transition-all p-2 rounded-xl hover:bg-white/50 active:scale-90">
            <LogOut size={22} strokeWidth={2.5} />
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
