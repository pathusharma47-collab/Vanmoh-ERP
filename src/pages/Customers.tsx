import { Building2, MapPin, ExternalLink, Mail, Phone, Edit, Plus, FileText, CheckCircle2, Circle, TrendingUp, AlertTriangle, ArrowLeft } from 'lucide-react';
import { mockCustomers, mockProjects, mockInteractions, mockTasks, mockEscalations } from '../data/mockData';
import { Card, CardContent, Button, Badge, Avatar } from '../lib/ui';
import { format } from 'date-fns';
import { useParams, useNavigate } from 'react-router-dom';

export function Customers() {
  const { id } = useParams();
  const navigate = useNavigate();
  // In a real app we'd fetch by ID. Here we default to the first mock if ID misses.
  const customer = mockCustomers.find(c => c.id === id) || mockCustomers[0];

  return (
    <div className="max-w-7xl mx-auto pl-6 pr-8 py-8 h-full flex flex-col space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-500 font-medium cursor-pointer hover:text-slate-900 w-fit" onClick={() => navigate('/customers')}>
        <ArrowLeft className="w-4 h-4" /> Back to Database
      </div>

      {/* Header Profile Card */}
      <div className="card-3d bg-white rounded-xl flex flex-col md:flex-row items-center p-6 gap-6 justify-between">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-primary text-white rounded-2xl flex items-center justify-center shadow-[4px_4px_0px_rgba(10,67,176,0.2)]">
            <Building2 className="w-10 h-10" />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-slate-900 title-3d">{customer.companyName}</h1>
              <Badge variant="success" className="gap-1 px-2.5 py-1 badge-3d">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Won
              </Badge>
            </div>
            <p className="text-slate-500 mb-3 font-medium">{customer.industry}</p>
            <div className="flex items-center gap-5 text-sm text-slate-600 font-medium">
              <div className="flex items-center gap-2">
                <Avatar src={customer.managerAvatar} className="w-5 h-5 shadow-sm" />
                <span>Manager: {customer.managerName}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span>{customer.address}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="text-center">
            <div className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-2">Customer Health</div>
            <div className="relative inline-flex items-center justify-center w-20 h-20">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-emerald-100" />
                <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="226.2" strokeDashoffset={226.2 - (226.2 * customer.healthScore) / 100} className="text-emerald-500 transition-all duration-1000 ease-out" />
              </svg>
              <div className="absolute font-bold text-xl text-slate-800">{customer.healthScore}%</div>
            </div>
          </div>
          <div className="flex flex-col gap-2 min-w-[140px]">
            <Button className="shadow-[2px_2px_0px_rgba(10,67,176,0.3)] transition-transform hover:-translate-y-px hover:shadow-[3px_3px_0px_rgba(10,67,176,0.3)]">Create Task</Button>
            <Button variant="outline">Edit Details</Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
        
        {/* Left Column */}
        <div className="lg:col-span-3 space-y-6">
          <Card className="card-3d">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-6 text-slate-900 font-semibold border-b border-slate-100 pb-4">
                <FileText className="w-5 h-5 text-primary" />
                Contact Details
              </div>
              <div className="space-y-6">
                <div>
                  <div className="text-sm text-slate-500 mb-2">Primary Contact</div>
                  <div className="flex items-center gap-3">
                    <Avatar fallback={customer.primaryContactName.split(' ').map(n => n[0]).join('')} className="w-10 h-10 bg-primary-light text-primary font-bold shadow-inner" />
                    <div>
                      <div className="font-semibold text-slate-900">{customer.primaryContactName}</div>
                      <div className="text-xs uppercase tracking-wider text-slate-500 font-medium mt-0.5">{customer.primaryContactRole}, {customer.companyName}</div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="text-sm text-slate-500 mb-1">Email Address</div>
                  <a href={`mailto:${customer.primaryContactEmail}`} className="text-primary font-medium hover:underline flex items-center justify-between">
                    {customer.primaryContactEmail}
                    <div className="p-1.5 bg-slate-100 rounded text-slate-500 hover:bg-slate-200 transition-colors"><Mail className="w-3.5 h-3.5" /></div>
                  </a>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Phone Number</div>
                  <a href={`tel:${customer.primaryContactPhone}`} className="text-slate-900 font-medium hover:underline flex items-center justify-between">
                    {customer.primaryContactPhone}
                    <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded hover:bg-emerald-100 transition-colors"><Phone className="w-3.5 h-3.5" /></div>
                  </a>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-0.5">Tax Identification</div>
                  <div className="text-slate-900 font-medium">{customer.taxId}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-3d">
             <CardContent className="p-6">
               <h3 className="font-semibold text-slate-900 mb-6 border-b border-slate-100 pb-4">Timeline</h3>
               <div className="relative pl-6 border-l-2 border-slate-100 space-y-8">
                 <div className="relative">
                   <div className="absolute -left-[29px] top-1 rounded-full bg-emerald-500 p-1 border-4 border-white w-4 h-4 shadow-sm"></div>
                   <div className="font-semibold text-sm text-slate-900">Contract Renewed</div>
                   <div className="text-xs text-slate-400 mt-0.5 uppercase tracking-wider font-medium">Oct 24, 2023 • 11:45 AM</div>
                   <div className="text-sm text-slate-600 mt-2 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">Subscription extended for 24 months with expansion pack.</div>
                 </div>
                 <div className="relative">
                   <div className="absolute -left-[29px] top-1 rounded-full bg-primary p-1 border-4 border-white w-4 h-4 shadow-sm"></div>
                   <div className="font-semibold text-sm text-slate-900">Meeting Completed</div>
                   <div className="text-xs text-slate-400 mt-0.5 uppercase tracking-wider font-medium">Oct 20, 2023 • 02:00 PM</div>
                 </div>
               </div>
             </CardContent>
          </Card>
        </div>

        {/* Center Column */}
        <div className="lg:col-span-6 space-y-6">
          <Card className="card-3d">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900 text-lg">Active Projects</h3>
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 font-bold">View All</Button>
            </div>
            <CardContent className="p-6 flex gap-4 overflow-x-auto">
              {mockProjects.map(project => (
                <div key={project.id} className="min-w-[280px] bg-white rounded-xl p-5 border border-slate-200 shadow-[2px_2px_0px_rgba(0,0,0,0.05)]">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-slate-50 shadow-sm rounded-lg border border-slate-100">
                      {project.status === 'IN PROGRESS' ? <TrendingUp className="w-5 h-5 text-primary" /> : <Building2 className="w-5 h-5 text-amber-500" />}
                    </div>
                    <Badge variant={project.status === 'IN PROGRESS' ? 'info' : 'default'} className="uppercase tracking-wider text-[10px] font-bold py-1 badge-3d">
                      {project.status}
                    </Badge>
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1 title-3d">{project.title}</h4>
                  <p className="text-xs text-slate-500 mb-6 font-medium uppercase tracking-wider">End Date: {format(new Date(project.endDate), 'MMM dd, yyyy')}</p>
                  
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-2">
                       <span>Progress</span>
                       <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden inset-shadow-sm">
                      <div className={`h-full rounded-full ${project.status === 'IN PROGRESS' ? 'bg-primary' : 'bg-slate-400'}`} style={{ width: `${project.progress}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="flex-1 card-3d">
             <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900 text-lg">Open Tasks</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">All Tasks</Button>
                <Button size="sm" className="shadow-[2px_2px_0px_rgba(10,67,176,0.3)]">Add New</Button>
              </div>
            </div>
            <CardContent className="p-0">
               <table className="w-full text-left text-sm text-slate-600 whitespace-nowrap">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider font-semibold text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Task Description</th>
                    <th className="px-4 py-4 text-center">Assignee</th>
                    <th className="px-4 py-4">Priority</th>
                    <th className="px-6 py-4">Due</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {mockTasks.slice(0,2).map(task => (
                    <tr 
                      key={task.id} 
                      onClick={() => navigate('/tasks')}
                      className="hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-normal">
                        <div className="font-bold text-slate-900 mb-1">{task.title}</div>
                        <div className="text-xs text-slate-500 font-medium">{customer.companyName} - Action item</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-center">
                          <Avatar src={task.assignedToUser.avatarUrl} className="w-7 h-7 shadow-sm" />
                        </div>
                      </td>
                      <td className="px-4 py-4">
                         {task.priority === 'HIGH' && <Badge variant="danger" className="badge-3d text-[10px] tracking-wider font-bold">HIGH</Badge>}
                         {task.priority === 'MED' && <Badge variant="warning" className="badge-3d text-[10px] tracking-wider font-bold">MED</Badge>}
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-700">
                        {format(new Date(task.dueDate), 'MMM dd')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-3 space-y-6 flex flex-col">
          <Card className="border-red-200 overflow-hidden shrink-0 card-3d">
            <div className="bg-red-50 p-6 flex justify-between items-center border-b border-red-100">
              <h3 className="font-semibold text-slate-900 text-lg">Escalations</h3>
              <div className="bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shadow-[2px_2px_0px_rgba(239,68,68,0.3)]">1</div>
            </div>
            <div className="space-y-0">
              {mockEscalations.map(esc => (
                <div key={esc.id} className="p-6 bg-white shrink-0">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-red-600 font-bold mb-2 title-3d">{esc.category} Issue</h4>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4 font-medium">{esc.description}</p>
                      <Button variant="outline" className="w-full font-bold bg-white text-red-600 border-red-200 hover:text-white hover:bg-red-600 shadow-sm">TAKE ACTION</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="flex-1 min-h-0 flex flex-col card-3d">
            <div className="p-6 border-b border-slate-100 shrink-0">
               <h3 className="font-semibold text-slate-900 text-lg">Recent Interactions</h3>
            </div>
            <CardContent className="p-6 overflow-y-auto space-y-5">
              {mockInteractions.map(int => (
                <div key={int.id} className="flex gap-4 group cursor-pointer">
                   <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
                     {int.type === 'Email' ? <Mail className="w-4 h-4" /> : <Phone className="w-4 h-4" />}
                   </div>
                   <div className="flex-1 pt-0.5">
                     <div className="flex justify-between items-baseline mb-1">
                       <h4 className="font-bold text-slate-900 text-sm group-hover:text-primary transition-colors">{int.title}</h4>
                       <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{int.type === 'Call' ? 'Yesterday' : '2h ago'}</span>
                     </div>
                     <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{int.description}</p>
                     {int.duration && <div className="text-[10px] text-primary mt-1.5 font-bold uppercase tracking-wider">Duration: {int.duration}</div>}
                   </div>
                </div>
              ))}
            </CardContent>
          </Card>
          
          <Card className="shrink-0 card-3d">
             <div className="p-6 border-b border-slate-100 shrink-0">
               <h3 className="font-semibold text-slate-900 text-lg">Documents</h3>
            </div>
            <CardContent className="p-4 space-y-2">
              <div className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-slate-100">
                <div className="bg-blue-50 p-2 rounded text-blue-600"><FileText className="w-4 h-4" /></div>
                <span className="text-sm font-bold text-slate-700">MSA_v4_Final.pdf</span>
              </div>
              <div className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-slate-100">
                <div className="bg-emerald-50 p-2 rounded text-emerald-600"><FileText className="w-4 h-4" /></div>
                <span className="text-sm font-bold text-slate-700">Pricing_Tiers.xlsx</span>
              </div>
            </CardContent>
          </Card>
        </div>
        
      </div>
    </div>
  );
}
