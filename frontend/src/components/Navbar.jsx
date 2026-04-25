import { Link, useLocation } from 'react-router-dom';
import { BookOpen, LayoutDashboard, MessageSquare, BrainCircuit, LogOut } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 h-screen w-64 bg-slate-900 text-slate-300 flex flex-col p-4 shadow-xl">
      <div className="flex items-center gap-3 px-2 py-6 mb-6">
        <div className="bg-primary-500 p-2 rounded-lg text-white">
          <BookOpen size={24} />
        </div>
        <span className="text-xl font-bold text-white tracking-wide">LearnComp</span>
      </div>

      <div className="flex-1 flex flex-col gap-2">
        <NavLink to="/dashboard" icon={<LayoutDashboard size={20} />} label="Dashboard" active={isActive('/dashboard')} />
        <NavLink to="/chat" icon={<MessageSquare size={20} />} label="AI Tutor" active={isActive('/chat')} />
        <NavLink to="/quiz" icon={<BrainCircuit size={20} />} label="Quizzes" active={isActive('/quiz')} />
      </div>

      <div className="mt-auto border-t border-slate-700 pt-4">
        <Link to="/login" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-white">
          <LogOut size={20} />
          <span>Logout</span>
        </Link>
      </div>
    </nav>
  );
}

function NavLink({ to, icon, label, active }) {
  return (
    <Link 
      to={to} 
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${active ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30' : 'hover:bg-slate-800 hover:text-white'}`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </Link>
  );
}
