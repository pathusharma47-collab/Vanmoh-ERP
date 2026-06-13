import { Bell, Grid, ArrowLeftRight, Settings as SettingsIcon } from 'lucide-react';
import { Avatar } from '../lib/ui';
import { currentUser } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

export function Header() {
  const navigate = useNavigate();

  return (
    <header className="h-16 flex items-center justify-between px-8 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
      <div className="flex-1 flex items-center">
        {/* Command Palette Removed */}
        <button 
          onClick={() => navigate('/settings')}
          className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-primary transition-colors bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-lg"
        >
          <SettingsIcon className="w-4 h-4" />
          Profile Settings
        </button>
      </div>
      
      <div className="flex items-center gap-6 ml-4">
        <div className="flex items-center gap-2 text-sm text-slate-600 font-medium cursor-pointer hover:text-slate-900 transition-colors">
          <span>Role: {currentUser.role}</span>
          <ArrowLeftRight className="w-4 h-4" />
        </div>
        
        <div className="flex items-center gap-4 border-l border-slate-200 pl-6">
          <button className="text-slate-400 hover:text-slate-600 transition-colors relative">
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            <Bell className="w-5 h-5" />
          </button>
          <button className="text-slate-400 hover:text-slate-600 transition-colors">
            <Grid className="w-5 h-5" />
          </button>
          
          <div 
            onClick={() => navigate('/settings')}
            className="flex items-center gap-3 pl-2 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="text-right hidden sm:block">
              <div className="text-sm font-semibold text-slate-900">{currentUser.name}</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest leading-none mt-0.5">{currentUser.role}</div>
            </div>
            <Avatar src={currentUser.avatarUrl} alt={currentUser.name} className="w-9 h-9" />
          </div>
        </div>
      </div>
    </header>
  );
}
