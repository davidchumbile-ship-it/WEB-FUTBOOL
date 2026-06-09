import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Trophy, User, LogOut, LayoutDashboard, ShieldCheck, Users } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-[#1a3a2a] text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <Trophy className="text-[#FFD700]" />
            <span className="font-bold text-xl tracking-wider">MUNDIAL PRODE</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            {user ? (
              <>
                <Link to="/dashboard" className="flex items-center space-x-1 hover:text-[#FFD700] transition">
                  <LayoutDashboard size={18} /> <span>Dashboard</span>
                </Link>
                <Link to="/matches" className="hover:text-[#FFD700] transition">Partidos</Link>
                <Link to="/rooms" className="flex items-center space-x-1 hover:text-[#FFD700] transition">
                  <Users size={18} /> <span>Salas</span>
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="flex items-center space-x-1 text-red-400 hover:text-red-300 transition">
                    <ShieldCheck size={18} /> <span>Admin</span>
                  </Link>
                )}
                <Link to="/profile" className="flex items-center space-x-1 hover:text-[#FFD700] transition border-l pl-4">
                  <User size={18} /> <span>{user.username}</span>
                </Link>
                <button onClick={handleLogout} className="text-gray-300 hover:text-red-400">
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-[#FFD700]">Entrar</Link>
                <Link to="/register" className="bg-[#FFD700] text-[#1a3a2a] px-4 py-2 rounded-md font-bold hover:bg-yellow-400 transition">
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;