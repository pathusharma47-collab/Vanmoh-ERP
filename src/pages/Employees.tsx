import { Mail, Phone, MapPin, Search, Filter, Plus } from 'lucide-react';
import { Card, CardContent, Button, Badge, Avatar } from '../lib/ui';
import React, { useState } from 'react';
import { Modal } from '../components/Modal';
import { useData } from '../store/DataContext';
import { EntityForm, FieldConfig } from '../components/EntityForm';

const employeeFields: FieldConfig[] = [
  { name: 'name', label: 'Full Name', type: 'text', required: true },
  { name: 'email', label: 'Email Address', type: 'email', required: true },
  { name: 'role', label: 'Role', type: 'select', options: ['Sales Manager', 'Support Agent', 'Account Executive', 'Admin', 'Employee'] },
  { name: 'department', label: 'Department', type: 'select', options: ['Sales', 'Support', 'Engineering', 'HR'] },
];

export function Employees() {
  const { data, addEntity } = useData();
  const employees = data.employees;

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAddEmployee = (formData: any) => {
    addEntity('employees', {
      ...formData,
      avatarUrl: `https://i.pravatar.cc/150?u=${Math.random().toString()}`
    });
    setIsAddModalOpen(false);
  };
  return (
    <div className="pl-6 pr-8 py-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 title-3d">Employee Database</h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">Manage team members and access control.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Find employee..." 
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-[250px] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
          <Button variant="outline" className="gap-2"><Filter className="w-4 h-4"/> Filter</Button>
          <Button className="gap-2" onClick={() => setIsAddModalOpen(true)}><Plus className="w-4 h-4"/> Invite User</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {employees.map(user => (
          <div key={user.id} className="bg-white rounded-xl border border-slate-200 p-6 card-3d flex flex-col group cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <Badge variant="outline" className="text-xs bg-slate-50 font-semibold">{user.role}</Badge>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
            </div>
            
            <div className="flex flex-col items-center text-center flex-1">
              <Avatar src={user.avatarUrl} className="w-20 h-20 mb-4 ring-4 ring-slate-50 group-hover:ring-primary/10 transition-all shadow-sm" />
              <h3 className="font-bold text-lg text-slate-900 title-3d">{user.name}</h3>
              <p className="text-sm text-slate-500 font-medium mb-6">{user.email}</p>
              
              <div className="w-full space-y-3 mt-auto pt-4 border-t border-slate-100">
                <Button variant="outline" className="w-full gap-2 text-slate-600">
                  <Mail className="w-4 h-4" /> Message
                </Button>
                <Button variant="ghost" className="w-full text-sm font-semibold">
                  View Profile
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Invite Employee">
        <EntityForm
          fields={employeeFields}
          onSubmit={handleAddEmployee}
          onCancel={() => setIsAddModalOpen(false)}
          submitLabel="Send Invite"
        />
      </Modal>
    </div>
  );
}
