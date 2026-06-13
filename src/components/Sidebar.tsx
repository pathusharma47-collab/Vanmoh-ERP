import { NavLink } from 'react-router-dom';
import { 
  LayoutGrid, 
  BarChart, 
  Users, 
  ClipboardList, 
  AlertCircle, 
  UsersRound, 
  Contact, 
  Store, 
  PieChart, 
  Settings,
  Command
} from 'lucide-react';
import { cn } from '../lib/ui';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutGrid },
  { name: 'Leads', href: '/leads', icon: BarChart },
  { name: 'Customers', href: '/customers', icon: Users },
  { name: 'Tasks', href: '/tasks', icon: ClipboardList },
  { name: 'Escalations', href: '/escalations', icon: AlertCircle },
  { name: 'Teams', href: '/teams', icon: UsersRound },
  { name: 'Employees', href: '/employees', icon: Contact },
  { name: 'Vendors', href: '/vendors', icon: Store },
  { name: 'Reports', href: '/reports', icon: PieChart },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  return (
    <div className="flex w-64 flex-col fixed inset-y-0 z-50 bg-white border-r border-slate-200">
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="bg-primary text-white p-1.5 rounded-lg">
            <LayoutGrid className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-tight">Vanmoh ERP</h1>
            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Enterprise Resource<br/>Planning</p>
          </div>
        </div>
      </div>
      
      <div className="flex flex-1 flex-col overflow-y-auto px-4 py-6">
        <nav className="flex-1 space-y-1">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  isActive
                    ? 'bg-primary-light text-primary font-medium'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                  'group flex items-center rounded-lg px-3 py-2.5 text-sm transition-colors'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={cn(
                      isActive ? 'text-primary' : 'text-slate-400 group-hover:text-slate-600',
                      'mr-3 h-5 w-5 shrink-0 transition-colors'
                    )}
                    aria-hidden="true"
                  />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
