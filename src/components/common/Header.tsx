import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Globe, BookOpen, Trophy, Users, User, LogOut, Menu, X } from 'lucide-react';
import useStore from '../../store/useStore';
import { cn } from '../../utils/helpers';

const Header = () => {
  const { user, logout } = useStore();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { icon: Globe, label: '首页', path: '/' },
    { icon: BookOpen, label: '课程', path: '/courses' },
    { icon: Trophy, label: '成就', path: '/progress' },
    { icon: Users, label: '社区', path: '/community' },
  ];

  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🌍</span>
            <span className="text-xl font-bold">语言学习平台</span>
          </div>

          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center space-x-1 hover:text-blue-200 transition-colors"
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <span className="hidden sm:inline text-sm">{user.name || user.email}</span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => navigate('/profile')}
                    className="p-2 rounded-full hover:bg-blue-500 transition-colors"
                  >
                    <User size={20} />
                  </button>
                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-full hover:bg-blue-500 transition-colors"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                    'hover:bg-blue-500'
                  )}
                >
                  登录
                </Link>
                <Link
                  to="/register"
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-medium',
                    'bg-white text-blue-600 hover:bg-blue-50 transition-colors'
                  )}
                >
                  注册
                </Link>
              </div>
            )}

            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-blue-400">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center space-x-2 px-4 py-2 hover:bg-blue-500 rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
