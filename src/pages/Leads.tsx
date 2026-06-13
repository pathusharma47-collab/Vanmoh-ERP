import React, { useState } from 'react';
import { Plus, KanbanSquare, List, TrendingUp, MoreHorizontal, Calendar, X, Building2, MapPin, Mail, Phone, ExternalLink } from 'lucide-react';
import { Button, Badge, Avatar, Card, CardContent } from '../lib/ui';
import { formatDistanceToNow } from 'date-fns';
import { Modal } from '../components/Modal';
import { useData } from '../store/DataContext';
import { EntityForm, FieldConfig } from '../components/EntityForm';

const STAGES = ['New', 'Contacted', 'Qualified', 'Proposal Sent']; 

const leadFields: FieldConfig[] = [
  { name: 'companyName', label: 'Company Name', type: 'text', required: true },
  { name: 'contactPerson', label: 'Contact Person', type: 'text', required: true },
  { name: 'email', label: 'Email Address', type: 'email', required: true },
  { name: 'phone', label: 'Phone Number', type: 'text' },
  { name: 'industry', label: 'Industry', type: 'text' },
  { name: 'value', label: 'Estimated Value (₹)', type: 'number', required: true, min: 0 },
  { name: 'notes', label: 'Notes', type: 'textarea' },
];

export function Leads() {
  const { data, addEntity, updateEntity } = useData();
  const leads = data.leads;

  const [view, setView] = useState<'kanban' | 'table'>('kanban');
  const [swimlane, setSwimlane] = useState<'none' | 'priority' | 'industry'>('none');
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('leadId', id);
    if (e.currentTarget instanceof HTMLElement) {
      setTimeout(() => e.currentTarget.classList.add('opacity-40'), 0);
    }
  };

  const handleDragEnd = (e: React.DragEvent) => {
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.classList.remove('opacity-40');
    }
  };

  const selectedLead = leads.find(l => l.id === selectedLeadId);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.classList.add('bg-slate-100');
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.classList.remove('bg-slate-100');
    }
  };

  const handleDrop = (e: React.DragEvent, stage: string) => {
    e.preventDefault();
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.classList.remove('bg-slate-100');
    }
    const leadId = e.dataTransfer.getData('leadId');
    updateEntity('leads', leadId, { stage });
  };

  const handleAddLead = (formData: any) => {
    addEntity('leads', {
      ...formData,
      priority: 'MED',
      stage: 'New',
      lastFollowUp: new Date().toISOString(),
      source: 'Direct'
    });
    setIsAddModalOpen(false);
  };


  return (
    <div className="h-full flex flex-col min-h-0 pl-6 pr-8 py-8">
      <div className="flex items-center justify-between mb-6 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 title-3d">Lead Management</h1>
          <div className="flex items-center gap-1 mt-1 text-sm text-emerald-600 font-medium">
            <TrendingUp className="w-4 h-4" />
            <span>+12% from last month</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => setView('kanban')}
              className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${view === 'kanban' ? 'bg-white shadow-sm text-slate-900 border border-slate-200 badge-3d' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <KanbanSquare className="w-4 h-4" /> Kanban
            </button>
            <button 
              onClick={() => setView('table')}
              className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${view === 'table' ? 'bg-white shadow-sm text-slate-900 border border-slate-200 badge-3d' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <List className="w-4 h-4" /> Table
            </button>
          </div>
          
          {view === 'kanban' && (
            <select 
              className="text-sm border border-slate-200 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              value={swimlane}
              onChange={(e) => setSwimlane(e.target.value as any)}
            >
              <option value="none">No Swimlanes</option>
              <option value="priority">Group by Priority</option>
              <option value="industry">Group by Industry</option>
            </select>
          )}

          <Button variant="outline" className="hidden sm:inline-flex">Source: All</Button>
          <Button variant="outline" className="hidden sm:inline-flex">Industry: All</Button>
          
          <Button className="gap-2" onClick={() => setIsAddModalOpen(true)}>
            <Plus className="w-4 h-4" />
            Add Lead
          </Button>
        </div>
      </div>

      {view === 'kanban' && (
        <div className="flex-1 overflow-x-auto overflow-y-auto pb-4 h-full">
          {swimlane === 'none' ? (
            <div className="flex h-full gap-6 min-w-max">
              {STAGES.map(stage => {
                const leadsInStage = leads.filter(l => l.stage === stage);
                return (
                  <div 
                    key={stage} 
                    className="w-[320px] flex flex-col max-h-full rounded-xl transition-colors p-2"
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, stage)}
                  >
                    <div className="flex items-center justify-between mb-4 shrink-0 px-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-2.5 h-2.5 rounded-full ${stage === 'New' ? 'bg-slate-400' : stage === 'Contacted' ? 'bg-blue-500' : stage === 'Qualified' ? 'bg-primary' : 'bg-amber-500'}`}></div>
                        <h3 className="font-semibold text-slate-700 uppercase tracking-wider text-sm">{stage}</h3>
                        <span className="bg-slate-200 text-slate-700 text-xs font-bold px-2 py-0.5 rounded-full badge-3d">{leadsInStage.length}</span>
                      </div>
                      <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal className="w-4 h-4" /></button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto space-y-4 px-2 pb-4">
                      {leadsInStage.map(lead => (
                        <div 
                          key={lead.id} 
                          draggable
                          onClick={() => setSelectedLeadId(lead.id)}
                          onDragStart={(e) => handleDragStart(e, lead.id)}
                          onDragEnd={handleDragEnd}
                          className={`bg-white p-5 rounded-xl cursor-grab active:cursor-grabbing card-3d ${selectedLeadId === lead.id ? 'ring-2 ring-primary' : ''}`}
                        >
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h4 className="font-bold text-slate-900 text-base title-3d">{lead.companyName}</h4>
                              <p className="text-sm text-slate-500 mt-0.5 font-medium">{lead.contactPerson}</p>
                            </div>
                            {lead.priority === 'HIGH' && <Badge variant="danger" className="badge-3d text-[10px] py-0 px-1.5 uppercase font-bold tracking-wider">HOT</Badge>}
                            {lead.priority === 'MED' && <Badge variant="warning" className="badge-3d text-[10px] py-0 px-1.5 uppercase font-bold tracking-wider">MEDIUM</Badge>}
                            {lead.priority === 'LOW' && <Badge variant="default" className="text-[10px] py-0 px-1.5 uppercase font-bold tracking-wider bg-slate-100">LOW</Badge>}
                          </div>
                          
                          <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100">
                            <div className="font-bold text-primary text-lg">
                              ₹{lead.value.toLocaleString('en-IN')}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                              <Calendar className="w-3.5 h-3.5" />
                              {formatDistanceToNow(new Date(lead.lastFollowUp), { addSuffix: true })}
                            </div>
                          </div>
                        </div>
                      ))}
                      {leadsInStage.length === 0 && (
                        <div className="border-2 border-dashed border-slate-200 rounded-xl h-24 flex items-center justify-center text-sm font-medium text-slate-400">
                          Drop leads here
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-8 min-w-max">
               {(() => {
                  const groups = swimlane === 'priority' 
                     ? ['HIGH', 'MED', 'LOW']
                     : Array.from(new Set(leads.map((l: any) => l.industry).filter(Boolean)));
                  
                  return groups.map((groupVal: any) => {
                     const groupLeads = leads.filter(l => swimlane === 'priority' ? l.priority === groupVal : l.industry === groupVal);
                     
                     return (
                        <div key={groupVal} className="flex flex-col gap-4">
                           <h3 className="font-bold text-slate-800 text-lg sticky left-0 border-b border-slate-200 pb-2">
                              {swimlane === 'priority' ? `${groupVal} Priority` : groupVal}
                              <span className="ml-3 text-sm font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{groupLeads.length}</span>
                           </h3>
                           <div className="flex flex-1 min-h-[300px] gap-6">
                              {STAGES.map(stage => {
                                 const leadsInStage = groupLeads.filter(l => l.stage === stage);
                                 return (
                                    <div 
                                       key={stage} 
                                       className="w-[320px] flex flex-col transition-colors rounded-xl p-2 bg-slate-50/50"
                                       onDragOver={handleDragOver}
                                       onDragLeave={handleDragLeave}
                                       onDrop={(e) => handleDrop(e, stage)}
                                    >
                                        <div className="flex items-center gap-2 mb-4 shrink-0 px-2">
                                          <div className={`w-2.5 h-2.5 rounded-full ${stage === 'New' ? 'bg-slate-400' : stage === 'Contacted' ? 'bg-blue-500' : stage === 'Qualified' ? 'bg-primary' : 'bg-amber-500'}`}></div>
                                          <h3 className="font-semibold text-slate-700 uppercase tracking-wider text-sm">{stage}</h3>
                                        </div>
                                        
                                        <div className="flex-1 space-y-4 px-2 pb-4">
                                           {leadsInStage.map(lead => (
                                             <div 
                                               key={lead.id} 
                                               draggable
                                               onClick={() => setSelectedLeadId(lead.id)}
                                               onDragStart={(e) => handleDragStart(e, lead.id)}
                                               onDragEnd={handleDragEnd}
                                               className={`bg-white p-5 rounded-xl cursor-grab active:cursor-grabbing card-3d ${selectedLeadId === lead.id ? 'ring-2 ring-primary' : ''}`}
                                             >
                                               <div className="flex justify-between items-start mb-3">
                                                 <div>
                                                   <h4 className="font-bold text-slate-900 text-base title-3d">{lead.companyName}</h4>
                                                   <p className="text-sm text-slate-500 mt-0.5 font-medium">{lead.contactPerson}</p>
                                                 </div>
                                                 {lead.priority === 'HIGH' && <Badge variant="danger" className="badge-3d text-[10px] py-0 px-1.5 uppercase font-bold tracking-wider">HOT</Badge>}
                                                 {lead.priority === 'MED' && <Badge variant="warning" className="badge-3d text-[10px] py-0 px-1.5 uppercase font-bold tracking-wider">MEDIUM</Badge>}
                                                 {lead.priority === 'LOW' && <Badge variant="default" className="text-[10px] py-0 px-1.5 uppercase font-bold tracking-wider bg-slate-100">LOW</Badge>}
                                               </div>
                                               
                                               <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100">
                                                 <div className="font-bold text-primary text-lg">
                                                   ₹{lead.value.toLocaleString('en-IN')}
                                                 </div>
                                                 <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                                                   <Calendar className="w-3.5 h-3.5" />
                                                   {formatDistanceToNow(new Date(lead.lastFollowUp), { addSuffix: true })}
                                                 </div>
                                               </div>
                                             </div>
                                           ))}
                                           {leadsInStage.length === 0 && (
                                             <div className="border-2 border-dashed border-slate-200 rounded-xl h-24 flex items-center justify-center text-sm font-medium text-slate-400">
                                               Drop leads here
                                             </div>
                                           )}
                                        </div>
                                    </div>
                                 )
                              })}
                           </div>
                        </div>
                     );
                  });
               })()}
            </div>
          )}
        </div>
      )}
      
      {view === 'table' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex-1 flex flex-col min-h-0">
          <div className="p-8 text-center text-slate-500 font-medium">Table View Coming Soon</div>
        </div>
      )}

      {selectedLeadId && selectedLead && (
        <div className="fixed inset-y-0 right-0 w-96 bg-white shadow-2xl border-l border-slate-200 p-6 flex flex-col z-50 overflow-y-auto animate-in slide-in-from-right duration-300">
           <div className="flex items-center justify-between mb-6">
              <Badge variant="outline" className="font-bold tracking-wider">#{selectedLead.id}</Badge>
              <button onClick={() => setSelectedLeadId(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-900">
                 <X className="w-5 h-5" />
              </button>
           </div>
           
           <h2 className="text-2xl font-bold text-slate-900 title-3d mb-1">{selectedLead.companyName}</h2>
           <p className="text-slate-500 font-medium mb-6">{selectedLead.industry}</p>
           
           <div className="flex items-center gap-4 mb-6">
              <div className="flex-1">
                 <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Value</div>
                 <div className="font-bold text-primary text-xl">₹{selectedLead.value.toLocaleString('en-IN')}</div>
              </div>
              <div className="flex-1">
                 <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Stage</div>
                 <Badge variant="outline" className="w-full justify-center text-slate-700 bg-slate-50">{selectedLead.stage}</Badge>
              </div>
           </div>

           <div className="border-t border-slate-100 pt-6 mb-6">
             <div className="text-sm font-semibold text-slate-900 mb-4">Contact Details</div>
             
             <div className="space-y-4">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center shrink-0">
                      <span className="font-bold text-slate-600">{selectedLead.contactPerson[0]}</span>
                   </div>
                   <div>
                      <div className="font-bold text-slate-900">{selectedLead.contactPerson}</div>
                      <div className="text-xs text-slate-500 font-medium">{selectedLead.source} Lead</div>
                   </div>
                </div>

                <a href={`mailto:${selectedLead.email}`} className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary transition-colors">
                   <Mail className="w-4 h-4" /> {selectedLead.email}
                </a>
                <a href={`tel:${selectedLead.phone}`} className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary transition-colors">
                   <Phone className="w-4 h-4" /> {selectedLead.phone}
                </a>
             </div>
           </div>

           <div className="border-t border-slate-100 pt-6 mb-6">
             <div className="text-sm font-semibold text-slate-900 mb-2">Notes</div>
             <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-100">
               {selectedLead.notes}
             </p>
           </div>
           
           <div className="mt-auto pt-6 flex gap-2">
              <Button className="flex-1 shadow-[2px_2px_0px_rgba(10,67,176,0.3)]">Convert Lead</Button>
              <Button variant="outline" className="px-3"><ExternalLink className="w-4 h-4" /></Button>
           </div>
        </div>
      )}

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Lead">
        <EntityForm 
          fields={leadFields} 
          onSubmit={handleAddLead} 
          onCancel={() => setIsAddModalOpen(false)} 
          submitLabel="Create Lead"
        />
      </Modal>
    </div>
  );
}
