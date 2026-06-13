import React, { useState } from 'react';
import { Plus, List, KanbanSquare, Calendar, ChevronLeft, ChevronRight, CheckCircle2, Building2, MapPin, ExternalLink, X, Phone, Mail } from 'lucide-react';
import { mockCustomers } from '../data/mockData';
import { Button, Badge, Avatar, Card, CardContent } from '../lib/ui';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import { Modal } from '../components/Modal';
import { useData } from '../store/DataContext';
import { EntityForm, FieldConfig } from '../components/EntityForm';

const STATUSES = ['Open', 'In Progress', 'Done'] as const;

const taskFields: FieldConfig[] = [
  { name: 'title', label: 'Task Title', type: 'text', required: true },
  { name: 'description', label: 'Description', type: 'textarea' },
  { name: 'department', label: 'Department', type: 'text' },
  { name: 'priority', label: 'Priority', type: 'select', options: ['LOW', 'MED', 'HIGH'] },
  { name: 'dueDate', label: 'Due Date', type: 'date', required: true },
];

export function Tasks() {
  const { data, addEntity, updateEntity } = useData();
  const tasks = data.tasks;

  const [view, setView] = useState<'list' | 'kanban' | 'calendar'>('kanban');
  const [swimlane, setSwimlane] = useState<'none' | 'priority' | 'department'>('none');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('taskId', id);
    if (e.currentTarget instanceof HTMLElement) {
      setTimeout(() => e.currentTarget.classList.add('opacity-40'), 0);
    }
  };

  const selectedTask = tasks.find(t => t.id === selectedTaskId);
  const linkedCustomer = selectedTask?.linkedCustomerId ? mockCustomers.find(c => c.id === selectedTask.linkedCustomerId) : null;

  const handleDragEnd = (e: React.DragEvent) => {
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.classList.remove('opacity-40');
    }
  };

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

  const handleDrop = (e: React.DragEvent, status: string) => {
    e.preventDefault();
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.classList.remove('bg-slate-100');
    }
    const taskId = e.dataTransfer.getData('taskId');
    updateEntity('tasks', taskId, { status });
  };

  const handleAddTask = (formData: any) => {
    addEntity('tasks', {
      ...formData,
      status: 'Open',
      assignedToUser: data.employees[0] || { name: 'Unassigned', avatarUrl: '' },
      assignedBy: 'u1'
    });
    setIsAddModalOpen(false);
  };

  return (
    <div className="pl-6 pr-8 py-8 h-full flex flex-col min-h-0">
      <div className="flex items-center justify-between mb-6 shrink-0">
        <h1 className="text-2xl font-bold text-slate-900">Tasks</h1>
        <div className="flex items-center gap-4">
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => setView('list')}
              className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${view === 'list' ? 'bg-white shadow-sm text-slate-900 border border-slate-200' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <List className="w-4 h-4" /> List
            </button>
            <button 
              onClick={() => setView('kanban')}
              className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${view === 'kanban' ? 'bg-white shadow-sm text-slate-900 border border-slate-200' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <KanbanSquare className="w-4 h-4" /> Kanban
            </button>
            <button 
              onClick={() => setView('calendar')}
              className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${view === 'calendar' ? 'bg-white shadow-sm text-slate-900 border border-slate-200' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <Calendar className="w-4 h-4" /> Calendar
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
              <option value="department">Group by Department</option>
            </select>
          )}

          <Button className="gap-2" onClick={() => setIsAddModalOpen(true)}>
            <Plus className="w-4 h-4" />
            New Task
          </Button>
        </div>
      </div>

      {view === 'list' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex-1 flex flex-col min-h-0">
          <div className="overflow-x-auto overflow-y-auto flex-1">
            <table className="w-full text-left text-sm text-slate-600 whitespace-nowrap">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider font-semibold text-slate-500 border-b border-slate-200 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-4">Task ID</th>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Customer / Lead</th>
                  <th className="px-6 py-4 text-center">Assigned To</th>
                  <th className="px-6 py-4">Priority</th>
                  <th className="px-6 py-4">Due Date</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tasks.map(task => (
                  <tr 
                    key={task.id} 
                    onClick={() => setSelectedTaskId(task.id)}
                    className={`hover:bg-slate-50 transition-colors cursor-pointer group ${selectedTaskId === task.id ? 'bg-primary/5' : ''}`}
                  >
                    <td className="px-6 py-4 font-medium text-slate-400">#{task.id}</td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-900 title-3d">{task.title}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-primary hover:underline">{task.linkedCustomerName}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center">
                        <Avatar src={task.assignedToUser.avatarUrl} alt={task.assignedToUser.name} className="w-7 h-7" />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {task.priority === 'HIGH' && <Badge variant="danger" className="badge-3d text-[10px] tracking-wider font-bold">HIGH</Badge>}
                      {task.priority === 'MED' && <Badge variant="info" className="badge-3d bg-indigo-50 text-indigo-700 border-indigo-200 text-[10px] tracking-wider font-bold">MED</Badge>}
                      {task.priority === 'LOW' && <Badge variant="default" className="text-[10px] tracking-wider font-bold">LOW</Badge>}
                    </td>
                    <td className="px-6 py-4">
                      {format(new Date(task.dueDate), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {task.status === 'Done' ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            <span className="font-medium text-emerald-600">Done</span>
                          </>
                        ) : task.status === 'In Progress' ? (
                          <>
                            <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                            <span className="font-medium text-amber-600">In Progress</span>
                          </>
                        ) : (
                          <>
                            <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                            <span className="font-medium text-slate-600">Open</span>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {view === 'kanban' && (
        <div className="flex-1 overflow-x-auto overflow-y-auto pb-4 h-full">
          {swimlane === 'none' ? (
            <div className="flex h-full gap-6 min-w-max">
              {STATUSES.map(status => {
                const columnTasks = tasks.filter(t => t.status === status);
                return (
                  <div 
                    key={status} 
                    className="w-[320px] flex flex-col max-h-full transition-colors rounded-xl p-2"
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, status)}
                  >
                    <div className="flex items-center justify-between mb-4 shrink-0 px-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-2.5 h-2.5 rounded-full ${status === 'Open' ? 'bg-slate-400' : status === 'In Progress' ? 'bg-amber-500' : 'bg-emerald-500'}`}></div>
                        <h3 className="font-semibold text-slate-700 uppercase tracking-wider text-sm">{status}</h3>
                        <span className="bg-slate-200 text-slate-700 text-xs font-bold px-2 py-0.5 rounded-full badge-3d">{columnTasks.length}</span>
                      </div>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto space-y-4 px-2 pb-4">
                      {columnTasks.map(task => (
                        <div 
                          key={task.id} 
                          draggable
                          onClick={() => setSelectedTaskId(task.id)}
                          onDragStart={(e) => handleDragStart(e, task.id)}
                          onDragEnd={handleDragEnd}
                          className={`bg-white p-5 rounded-xl cursor-grab active:cursor-grabbing card-3d ${selectedTaskId === task.id ? 'ring-2 ring-primary' : ''}`}
                        >
                          <div className="flex justify-between items-start mb-3">
                            <Badge variant="outline" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider bg-slate-50">#{task.id}</Badge>
                            {task.priority === 'HIGH' && <Badge variant="danger" className="badge-3d text-[10px] py-0 px-1.5 uppercase font-bold tracking-wider">HIGH</Badge>}
                            {task.priority === 'MED' && <Badge variant="warning" className="badge-3d text-[10px] py-0 px-1.5 uppercase font-bold tracking-wider">MED</Badge>}
                            {task.priority === 'LOW' && <Badge variant="default" className="text-[10px] py-0 px-1.5 uppercase font-bold tracking-wider">LOW</Badge>}
                          </div>
                          
                          <h4 className="font-bold text-slate-900 text-base mb-2 title-3d">{task.title}</h4>
                          <p className="text-sm text-slate-500 mb-4 line-clamp-2">{task.description}</p>
                          
                          <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                            <Avatar src={task.assignedToUser.avatarUrl} alt={task.assignedToUser.name} className="w-8 h-8 ring-2 ring-white" />
                            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                              <Calendar className="w-3.5 h-3.5 text-slate-400" />
                              {format(new Date(task.dueDate), 'MMM dd')}
                            </div>
                          </div>
                        </div>
                      ))}
                      {columnTasks.length === 0 && (
                        <div className="border-2 border-dashed border-slate-200 rounded-xl h-24 flex items-center justify-center text-sm font-medium text-slate-400">
                          Drop tasks here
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
                     : Array.from(new Set(tasks.map((t: any) => t.department).filter(Boolean)));
                  
                  return groups.map((groupVal: any) => {
                     const groupTasks = tasks.filter(t => swimlane === 'priority' ? t.priority === groupVal : t.department === groupVal);
                     
                     return (
                        <div key={groupVal} className="flex flex-col gap-4">
                           <h3 className="font-bold text-slate-800 text-lg sticky left-0 border-b border-slate-200 pb-2">
                              {swimlane === 'priority' ? `${groupVal} Priority` : groupVal}
                              <span className="ml-3 text-sm font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{groupTasks.length}</span>
                           </h3>
                           <div className="flex flex-1 min-h-[300px] gap-6">
                              {STATUSES.map(status => {
                                 const columnTasks = groupTasks.filter(t => t.status === status);
                                 return (
                                    <div 
                                       key={status} 
                                       className="w-[320px] flex flex-col transition-colors rounded-xl p-2 bg-slate-50/50"
                                       onDragOver={handleDragOver}
                                       onDragLeave={handleDragLeave}
                                       onDrop={(e) => handleDrop(e, status)}
                                    >
                                        <div className="flex items-center justify-between mb-4 shrink-0 px-2">
                                          <div className="flex items-center gap-2">
                                            <div className={`w-2.5 h-2.5 rounded-full ${status === 'Open' ? 'bg-slate-400' : status === 'In Progress' ? 'bg-amber-500' : 'bg-emerald-500'}`}></div>
                                            <h3 className="font-semibold text-slate-700 uppercase tracking-wider text-sm">{status}</h3>
                                          </div>
                                        </div>
                                        
                                        <div className="flex-1 space-y-4 px-2 pb-4">
                                           {columnTasks.map(task => (
                                             <div 
                                               key={task.id} 
                                               draggable
                                               onClick={() => setSelectedTaskId(task.id)}
                                               onDragStart={(e) => handleDragStart(e, task.id)}
                                               onDragEnd={handleDragEnd}
                                               className={`bg-white p-5 rounded-xl cursor-grab active:cursor-grabbing card-3d ${selectedTaskId === task.id ? 'ring-2 ring-primary' : ''}`}
                                             >
                                               <div className="flex justify-between items-start mb-3">
                                                 <Badge variant="outline" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider bg-slate-50">#{task.id}</Badge>
                                                 {task.priority === 'HIGH' && <Badge variant="danger" className="badge-3d text-[10px] py-0 px-1.5 uppercase font-bold tracking-wider">HIGH</Badge>}
                                                 {task.priority === 'MED' && <Badge variant="warning" className="badge-3d text-[10px] py-0 px-1.5 uppercase font-bold tracking-wider">MED</Badge>}
                                                 {task.priority === 'LOW' && <Badge variant="default" className="text-[10px] py-0 px-1.5 uppercase font-bold tracking-wider">LOW</Badge>}
                                               </div>
                                               
                                               <h4 className="font-bold text-slate-900 text-base mb-2 title-3d">{task.title}</h4>
                                               <p className="text-sm text-slate-500 mb-4 line-clamp-2">{task.description}</p>
                                               
                                               <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                                                 <Avatar src={task.assignedToUser.avatarUrl} alt={task.assignedToUser.name} className="w-8 h-8 ring-2 ring-white" />
                                                 <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                                                   <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                                   {format(new Date(task.dueDate), 'MMM dd')}
                                                 </div>
                                               </div>
                                             </div>
                                           ))}
                                           {columnTasks.length === 0 && (
                                             <div className="border-2 border-dashed border-slate-200 rounded-xl h-24 flex items-center justify-center text-sm font-medium text-slate-400">
                                               Drop tasks here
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

      {selectedTaskId && selectedTask && (
        <div className="fixed inset-y-0 right-0 w-96 bg-white shadow-2xl border-l border-slate-200 p-6 flex flex-col z-50 overflow-y-auto animate-in slide-in-from-right duration-300">
           <div className="flex items-center justify-between mb-6">
              <Badge variant="outline" className="font-bold tracking-wider">#{selectedTask.id}</Badge>
              <button onClick={() => setSelectedTaskId(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-900">
                 <X className="w-5 h-5" />
              </button>
           </div>
           
           <h2 className="text-xl font-bold text-slate-900 title-3d mb-2">{selectedTask.title}</h2>
           <p className="text-slate-600 mb-6">{selectedTask.description}</p>
           
           <div className="flex items-center gap-4 mb-6">
              <div className="flex-1">
                 <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Priority</div>
                 {selectedTask.priority === 'HIGH' && <Badge variant="danger" className="badge-3d text-[10px] tracking-wider font-bold w-full justify-center">HIGH</Badge>}
                 {selectedTask.priority === 'MED' && <Badge variant="warning" className="badge-3d text-[10px] tracking-wider font-bold w-full justify-center">MED</Badge>}
                 {selectedTask.priority === 'LOW' && <Badge variant="default" className="text-[10px] tracking-wider font-bold w-full justify-center">LOW</Badge>}
              </div>
              <div className="flex-1">
                 <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Status</div>
                 <Badge variant="outline" className="w-full justify-center text-slate-700 bg-slate-50">{selectedTask.status}</Badge>
              </div>
           </div>

           <div className="border-t border-slate-100 pt-6 mb-6">
             <div className="text-sm font-semibold text-slate-900 mb-4">Assignee</div>
             <div className="flex items-center gap-3">
               <Avatar src={selectedTask.assignedToUser.avatarUrl} className="w-10 h-10 shadow-sm" />
               <div>
                  <div className="font-bold text-slate-900">{selectedTask.assignedToUser.name}</div>
                  <div className="text-xs text-slate-500 font-medium">{selectedTask.assignedToUser.role}</div>
               </div>
             </div>
           </div>

           {linkedCustomer && (
             <Card className="card-3d bg-slate-50 border-slate-200 mt-auto">
                <CardContent className="p-5">
                   <div className="flex items-center justify-between mb-4">
                     <div className="text-sm font-bold text-slate-900">Linked Customer</div>
                     <button onClick={() => navigate(`/customers/${linkedCustomer.id}`)} className="text-primary hover:text-blue-700">
                        <ExternalLink className="w-4 h-4" />
                     </button>
                   </div>
                   
                   <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center shrink-0">
                         <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                         <div className="font-bold text-slate-900 line-clamp-1">{linkedCustomer.companyName}</div>
                         <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3" /> {linkedCustomer.address}
                         </div>
                      </div>
                   </div>

                   <div className="space-y-2 pt-4 border-t border-slate-200">
                      <div className="flex items-center gap-2 text-sm">
                         <Avatar src={linkedCustomer.managerAvatar} fallback={linkedCustomer.managerName[0]} className="w-5 h-5 flex-shrink-0" />
                         <span className="text-slate-600 font-medium">Mgr: {linkedCustomer.managerName}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                         <span className="text-slate-600 font-medium flex items-center gap-1"><Phone className="w-3.5 h-3.5"/> Contact</span>
                         <span className="text-slate-900 font-semibold">{linkedCustomer.primaryContactName}</span>
                      </div>
                   </div>
                </CardContent>
             </Card>
           )}
        </div>
      )}

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Create New Task">
        <EntityForm
          fields={taskFields}
          onSubmit={handleAddTask}
          onCancel={() => setIsAddModalOpen(false)}
          submitLabel="Create Task"
        />
      </Modal>
    </div>
  );
}
