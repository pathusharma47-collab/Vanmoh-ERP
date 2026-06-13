import { Search, Filter, AlertTriangle, MessageSquare, Plus, Clock, X, ExternalLink, User } from 'lucide-react';
import { Badge, Button, Avatar } from '../lib/ui';
import { formatDistanceToNow } from 'date-fns';
import React, { useState } from 'react';
import { Modal } from '../components/Modal';
import { useData } from '../store/DataContext';
import { EntityForm, FieldConfig } from '../components/EntityForm';

const escalationFields: FieldConfig[] = [
  { name: 'category', label: 'Category', type: 'select', options: ['Technical Support', 'Billing Dispute', 'Service Outage', 'Other'] },
  { name: 'description', label: 'Description', type: 'textarea', required: true },
  { name: 'priority', label: 'Priority', type: 'select', options: ['Medium', 'High', 'CRITICAL'] },
  { name: 'assignedTeam', label: 'Assign To Team', type: 'select', options: ['Support Team', 'Engineering Team', 'Finance Team'] },
];

export function Escalations() {
  const { data, addEntity, updateEntity } = useData();
  const escalations = data.escalations;
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedEscalationId, setSelectedEscalationId] = useState<string | null>(null);

  const selectedEscalation = escalations.find(e => e.id === selectedEscalationId);

  const handleAddEscalation = (formData: any) => {
    addEntity('escalations', {
      ...formData,
      status: 'Open',
      slaDueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    });
    setIsAddModalOpen(false);
  };
  return (
    <div className="pl-6 pr-8 py-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 title-3d flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-red-500" /> Escalations
          </h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">Manage and resolve high-priority customer tickets.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search by ID or customer..." 
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-[280px] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm"
            />
          </div>
          <Button variant="outline" className="gap-2"><Filter className="w-4 h-4"/> Filter</Button>
          <Button variant="danger" className="gap-2 bg-red-600 hover:bg-red-700 text-white border-transparent" onClick={() => setIsAddModalOpen(true)}><Plus className="w-4 h-4"/> Raise Ticket</Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex-1 flex flex-col card-3d">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider font-semibold text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Ticket details</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Priority</th>
                <th className="px-6 py-4 text-center">Assigned Team</th>
                <th className="px-6 py-4">SLA Deadline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {escalations.map((esc) => (
                <tr 
                   key={esc.id} 
                   className={`hover:bg-slate-50 transition-colors cursor-pointer ${selectedEscalationId === esc.id ? 'bg-slate-50' : ''}`}
                   onClick={() => setSelectedEscalationId(esc.id)}
                >
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900 mb-1">{esc.category} Issue <span className="text-slate-400 font-medium ml-2">#{esc.id}</span></div>
                    <div className="text-xs text-slate-500 max-w-sm truncate">{esc.description}</div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="warning" className="badge-3d font-bold">{esc.status}</Badge>
                  </td>
                  <td className="px-6 py-4">
                    {esc.priority === 'CRITICAL' && <Badge variant="danger" className="badge-3d font-bold tracking-wider">CRITICAL</Badge>}
                    {esc.priority === 'HIGH' && <Badge variant="danger" className="badge-3d font-bold tracking-wider bg-red-50">HIGH</Badge>}
                    {esc.priority === 'Medium' && <Badge variant="warning" className="badge-3d font-bold tracking-wider">MEDIUM</Badge>}
                    {esc.priority === 'Low' && <Badge variant="default" className="badge-3d font-bold tracking-wider">LOW</Badge>}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="font-semibold text-slate-700">{esc.assignedTeam}</div>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex items-center gap-2 text-red-600 font-bold text-xs uppercase tracking-wider">
                       <Clock className="w-4 h-4" />
                       {formatDistanceToNow(new Date(esc.slaDueDate), { addSuffix: true })}
                     </div>
                  </td>
                </tr>
              ))}
              
              {/* Added a mock closed one to show variety */}
               <tr className="hover:bg-slate-50 transition-colors cursor-pointer opacity-70">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900 mb-1">Billing Dispute <span className="text-slate-400 font-medium ml-2">#E-392</span></div>
                    <div className="text-xs text-slate-500 max-w-sm truncate">Overcharged on last invoice, needs refund processing.</div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="success" className="font-bold bg-slate-100 border-slate-200 text-slate-600">Closed</Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="default" className="font-bold tracking-wider">MED</Badge>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="font-semibold text-slate-700">Finance Team</div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 font-medium text-xs">
                     Resolved yesterday
                  </td>
                </tr>
            </tbody>
          </table>
        </div>
      </div>

      {selectedEscalationId && selectedEscalation && (
        <div className="fixed inset-y-0 right-0 w-96 bg-white shadow-2xl border-l border-slate-200 p-6 flex flex-col z-50 overflow-y-auto animate-in slide-in-from-right duration-300">
           <div className="flex items-center justify-between mb-6">
              <Badge variant="outline" className="font-bold tracking-wider">#{selectedEscalation.id}</Badge>
              <button onClick={() => setSelectedEscalationId(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-900">
                 <X className="w-5 h-5" />
              </button>
           </div>
           
           <h2 className="text-2xl font-bold text-slate-900 title-3d mb-1">{selectedEscalation.category} Issue</h2>
           <p className="text-slate-500 font-medium mb-6">Assigned to: {selectedEscalation.assignedTeam}</p>
           
           <div className="flex items-center gap-4 mb-6">
              <div className="flex-1">
                 <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Priority</div>
                 <Badge variant={selectedEscalation.priority === 'CRITICAL' ? 'danger' : 'warning'} className="w-full justify-center">{selectedEscalation.priority}</Badge>
              </div>
              <div className="flex-1">
                 <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Status</div>
                 <Badge variant="outline" className="w-full justify-center text-slate-700 bg-slate-50">{selectedEscalation.status}</Badge>
              </div>
           </div>

           <div className="border-t border-slate-100 pt-6 mb-6">
             <div className="text-sm font-semibold text-slate-900 mb-4">Description</div>
             <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-100">
               {selectedEscalation.description}
             </p>
           </div>

           <div className="border-t border-slate-100 pt-6 mb-6">
             <div className="text-sm font-semibold text-slate-900 mb-4">SLA Deadline</div>
             <div className="flex items-center gap-2 text-red-600 font-medium text-sm">
               <Clock className="w-4 h-4" />
               {new Date(selectedEscalation.slaDueDate).toLocaleString()}
             </div>
           </div>
           
           <div className="mt-auto pt-6 flex gap-2">
              <Button onClick={() => {
                 updateEntity('escalations', selectedEscalation.id, { status: 'Resolved' });
                 setSelectedEscalationId(null);
              }} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer" variant="primary">Resolve Ticket</Button>
              <Button variant="outline" className="px-3"><ExternalLink className="w-4 h-4" /></Button>
           </div>
        </div>
      )}

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Raise Ticket">
        <EntityForm
          fields={escalationFields}
          onSubmit={handleAddEscalation}
          onCancel={() => setIsAddModalOpen(false)}
          submitLabel="Submit Ticket"
        />
      </Modal>
    </div>
  );
}
