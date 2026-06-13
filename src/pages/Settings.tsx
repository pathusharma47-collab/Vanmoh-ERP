import { Settings as SettingsIcon, Shield, Bell, Key, UserCircle, Database, HelpCircle } from 'lucide-react';
import { Card, CardContent, Button } from '../lib/ui';

export function Settings() {
  const sections = [
    { icon: UserCircle, title: 'Profile details', desc: 'Manage your personal information.' },
    { icon: Shield, title: 'Security', desc: 'Configure password and 2FA.' },
    { icon: Bell, title: 'Notifications', desc: 'Choose what you want to be notified about.' },
    { icon: Key, title: 'API Keys', desc: 'Secure tokens for external integrations.' },
    { icon: Database, title: 'Data Export', desc: 'Export all your workspace data.' },
    { icon: HelpCircle, title: 'Help & Support', desc: 'Contact support and view documentation.' },
  ];

  return (
    <div className="pl-6 pr-8 py-8 h-full flex flex-col">
      <div className="flex items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 title-3d flex items-center gap-2">
            <SettingsIcon className="w-6 h-6 text-primary" /> Settings
          </h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">Control the preferences for your workspace.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
        {sections.map(sec => (
          <div key={sec.title} className="bg-white rounded-xl border border-slate-200 p-6 card-3d cursor-pointer hover:border-primary/30 group">
            <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
               <sec.icon className="w-5 h-5 text-slate-600 group-hover:text-primary transition-colors" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 mb-1">{sec.title}</h3>
            <p className="text-sm text-slate-500 font-medium">{sec.desc}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-8 max-w-6xl">
         <Card className="card-3d bg-slate-50 border-slate-200">
           <CardContent className="p-6 flex items-center justify-between">
              <div>
                 <h3 className="font-bold text-slate-900">Enterprise Subscription</h3>
                 <p className="text-sm text-slate-500 font-medium">Your plan renews on January 1, 2024</p>
              </div>
              <Button variant="outline" className="font-bold bg-white">Manage Billing</Button>
           </CardContent>
         </Card>
      </div>
    </div>
  );
}
