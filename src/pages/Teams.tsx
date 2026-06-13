import { UsersRound, Plus, MoreHorizontal } from 'lucide-react';
import { Button, Avatar, Badge } from '../lib/ui';
import React, { useState } from 'react';
import { Modal } from '../components/Modal';
import { useData } from '../store/DataContext';
import { EntityForm, FieldConfig } from '../components/EntityForm';

const teamFields: FieldConfig[] = [
  { name: 'name', label: 'Team Name', type: 'text', required: true },
  { name: 'department', label: 'Department', type: 'select', options: ['Sales', 'Engineering', 'Customer Success', 'Design', 'Management'] },
];

export function Teams() {
  const { data, addEntity } = useData();
  const teams = data.teams;
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAddTeam = (formData: any) => {
    addEntity('teams', {
      ...formData,
      count: 0,
      tasks: 0,
      performance: 100
    });
    setIsAddModalOpen(false);
  };

  return (
    <div className="pl-6 pr-8 py-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 title-3d flex items-center gap-2">
            <UsersRound className="w-6 h-6 text-primary" /> Teams
          </h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">Manage departmental squads and work capacities.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="gap-2 shadow-[2px_2px_0px_rgba(10,67,176,0.3)]" onClick={() => setIsAddModalOpen(true)}><Plus className="w-4 h-4"/> Create Team</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.map(team => (
          <div key={team.id} className="bg-white rounded-xl border border-slate-200 p-6 card-3d">
             <div className="flex justify-between items-start mb-6">
               <Badge variant="outline" className="badge-3d">{team.department}</Badge>
               <button className="text-slate-400 hover:text-slate-900"><MoreHorizontal className="w-5 h-5"/></button>
             </div>
             
             <h3 className="font-bold text-xl text-slate-900 mb-2 title-3d">{team.name}</h3>
             
             <div className="flex items-center gap-2 mb-6">
                <div className="flex -space-x-2">
                  <Avatar fallback="T1" className="w-8 h-8 border-2 border-white text-xs bg-slate-200" />
                  <Avatar fallback="T2" className="w-8 h-8 border-2 border-white text-xs bg-slate-300" />
                  <Avatar fallback="T3" className="w-8 h-8 border-2 border-white text-xs bg-slate-400" />
                </div>
                <span className="text-xs font-bold text-slate-500 ml-2">+{team.count - 3} members</span>
             </div>
             
             <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
               <div>
                 <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-1">Active Tasks</div>
                 <div className="font-bold text-slate-900 text-lg">{team.tasks}</div>
               </div>
               <div>
                 <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-1">Performance</div>
                 <div className="flex items-center gap-2">
                   <div className="font-bold text-slate-900 text-lg">{team.performance}%</div>
                   <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                 </div>
               </div>
             </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Create Team">
        <EntityForm
          fields={teamFields}
          onSubmit={handleAddTeam}
          onCancel={() => setIsAddModalOpen(false)}
          submitLabel="Create Team"
        />
      </Modal>
    </div>
  );
}
