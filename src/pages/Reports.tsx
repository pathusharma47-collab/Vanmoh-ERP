import { PieChart as PieChartIcon, BarChart2, TrendingUp, Download, Briefcase, Users, FileText } from 'lucide-react';
import { Card, CardContent, Button, Badge } from '../lib/ui';
import { Modal } from '../components/Modal';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, Legend, PieChart, Pie, Cell } from 'recharts';
import React, { useState } from 'react';

const pipelineData = [
  { name: 'Jul', value: 4000000 },
  { name: 'Aug', value: 5500000 },
  { name: 'Sep', value: 7000000 },
  { name: 'Oct', value: 9500000 },
  { name: 'Nov', value: 12400000 },
];

const conversionData = [
  { name: 'Week 1', target: 50, actual: 42 },
  { name: 'Week 2', target: 55, actual: 48 },
  { name: 'Week 3', target: 60, actual: 56 },
  { name: 'Week 4', target: 65, actual: 64 },
  { name: 'Week 5', target: 70, actual: 68 },
];

const departmentRevenueData = [
  { name: 'Enterprise', value: 400 },
  { name: 'Mid-Market', value: 300 },
  { name: 'SMB', value: 300 },
];

const employeeProductivityData = [
  { name: 'Sales', completed: 120, pending: 30 },
  { name: 'Support', completed: 250, pending: 45 },
  { name: 'Engineering', completed: 80, pending: 15 },
  { name: 'Design', completed: 40, pending: 8 },
];

const COLORS = ['#0A43B0', '#10B981', '#F59E0B', '#EF4444'];

export function Reports() {
  const [selectedReport, setSelectedReport] = useState<{ title: string, data: any, records: any[] } | null>(null);

  const getGranularRecords = (title: string, data: any) => {
    if (!data) return [];
    let count = 5;
    if (data.value && typeof data.value === 'number') count = Math.max(3, Math.floor(data.value / 1000000) || 5);
    else if (data.completed) count = Math.max(2, Math.floor(data.completed / 20));
    
    const records = [];
    for (let i = 1; i <= Math.min(10, count); i++) {
       const statusOptions = ['Completed', 'Pending', 'In Progress', 'High Priority'];
       records.push({
          id: `REC-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
          description: `Associated record for ${data.name || 'Data Point'} - Item ${i}`,
          value: data.value ? `₹${(data.value / count).toLocaleString(undefined, {maximumFractionDigits: 0})}` : (data.actual ? `${data.actual} pts` : `Task ${i}`),
          status: statusOptions[Math.floor(Math.random() * statusOptions.length)],
       });
    }
    return records;
  };

  const handleChartClick = (title: string, data: any) => {
    let payloadData = data;
    if (data && data.activePayload && data.activePayload.length > 0) {
      payloadData = data.activePayload[0].payload;
    } else if (data && data.payload) {
      payloadData = data.payload;
    }

    if (!payloadData || !payloadData.name) return;

    setSelectedReport({
       title,
       data: payloadData,
       records: getGranularRecords(title, payloadData)
    });
  };

  return (
    <div className="pl-6 pr-8 py-8 h-full flex flex-col overflow-y-auto">
      <div className="flex items-center justify-between mb-8 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 title-3d flex items-center gap-2">
            <PieChartIcon className="w-6 h-6 text-primary" /> Reports & Analytics
          </h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">Comprehensive overviews of organizational performance.</p>
        </div>
        <Button className="gap-2 shadow-[2px_2px_0px_rgba(10,67,176,0.3)]"><Download className="w-4 h-4"/> Export CSV</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6 pb-6">
         <Card className="flex flex-col card-3d">
           <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
             <h3 className="font-bold text-slate-900 flex items-center gap-2"><BarChart2 className="w-5 h-5 text-primary" /> Sales Pipeline Velocity</h3>
           </div>
           <CardContent className="flex-1 p-6 flex flex-col items-center justify-center">
              <div className="w-full h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={pipelineData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }} onClick={(state) => handleChartClick('Sales Pipeline Velocity', state)}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748B', fontSize: 12 }} 
                      dx={-10}
                      tickFormatter={(val) => `₹${val / 100000}L`}
                    />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      formatter={(value: number) => [`₹${(value / 100000).toFixed(1)}L`, 'Projected Value']}
                      cursor={{ fill: '#F1F5F9' }}
                    />
                    <Bar dataKey="value" fill="#0A43B0" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
           </CardContent>
         </Card>
         
         <Card className="flex flex-col card-3d">
           <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
             <h3 className="font-bold text-slate-900 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-amber-500" /> Lead Conversion Targets</h3>
           </div>
           <CardContent className="flex-1 p-6 flex flex-col items-center justify-center">
              <div className="w-full h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={conversionData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }} onClick={(state) => handleChartClick('Lead Conversion Targets', state)}>
                    <defs>
                      <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dx={-10} domain={[0, 100]} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#64748B' }} />
                    <Area type="monotone" dataKey="actual" name="Actual Conversion (%)" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorActual)" />
                    <Line type="monotone" dataKey="target" name="Target (%)" stroke="#64748B" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
           </CardContent>
         </Card>

         <Card className="flex flex-col card-3d">
           <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
             <h3 className="font-bold text-slate-900 flex items-center gap-2"><Briefcase className="w-5 h-5 text-indigo-500" /> Revenue by Department</h3>
           </div>
           <CardContent className="flex-1 p-6 flex flex-col items-center justify-center">
              <div className="w-full h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={departmentRevenueData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                      onClick={(data) => handleChartClick('Revenue by Department', data)}
                    >
                      {departmentRevenueData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#64748B' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
           </CardContent>
         </Card>

         <Card className="flex flex-col card-3d">
           <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
             <h3 className="font-bold text-slate-900 flex items-center gap-2"><Users className="w-5 h-5 text-emerald-500" /> Employee Task Productivity</h3>
           </div>
           <CardContent className="flex-1 p-6 flex flex-col items-center justify-center">
              <div className="w-full h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={employeeProductivityData} layout="vertical" margin={{ top: 20, right: 30, left: 20, bottom: 5 }} onClick={(state) => handleChartClick('Employee Task Productivity', state)}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                    <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                    <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12, fontWeight: 500 }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      cursor={{ fill: '#F1F5F9' }}
                    />
                    <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#64748B' }} />
                    <Bar dataKey="completed" name="Completed Tasks" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} barSize={24} />
                    <Bar dataKey="pending" name="Pending Tasks" stackId="a" fill="#FDE68A" radius={[0, 4, 4, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
           </CardContent>
         </Card>
      </div>

      <Modal isOpen={!!selectedReport} onClose={() => setSelectedReport(null)} title={selectedReport?.title || 'Details'} className="max-w-3xl">
        {selectedReport && (
          <div className="space-y-6">
             <div className="flex items-center justify-between border-b border-slate-100 pb-4">
               <div>
                  <h3 className="text-xl font-bold text-slate-800">{selectedReport.data.name}</h3>
                  <p className="text-sm text-slate-500 font-medium mt-1">Showing sub-records that make up this aggregate point.</p>
               </div>
               <div className="text-right">
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Total Impact</div>
                  <div className="text-xl font-bold text-primary title-3d">{
                     selectedReport.data.value ? `₹${(selectedReport.data.value / 100000).toLocaleString(undefined, {maximumFractionDigits: 1})}L` 
                     : selectedReport.data.actual ? `${selectedReport.data.actual}%` 
                     : selectedReport.data.completed ? `${selectedReport.data.completed} Completed` : 'N/A'
                  }</div>
               </div>
             </div>

             <div className="overflow-x-auto">
               <table className="w-full text-sm text-left">
                 <thead className="text-xs text-slate-500 uppercase bg-slate-50 font-bold tracking-wider">
                   <tr>
                     <th className="px-4 py-3 rounded-l-lg">ID</th>
                     <th className="px-4 py-3">Description</th>
                     <th className="px-4 py-3">Value</th>
                     <th className="px-4 py-3 rounded-r-lg text-right">Status</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                   {selectedReport.records.map((record, idx) => (
                     <tr key={idx} className="hover:bg-slate-50 transition-colors">
                       <td className="px-4 py-4 font-mono font-medium text-slate-600">{record.id}</td>
                       <td className="px-4 py-4 text-slate-800">{record.description}</td>
                       <td className="px-4 py-4 font-semibold text-slate-700">{record.value}</td>
                       <td className="px-4 py-4 text-right">
                         <Badge variant={record.status === 'Completed' ? 'success' : record.status === 'High Priority' ? 'danger' : 'outline'} className={record.status === 'Pending' ? 'bg-slate-100 text-slate-600' : ''}>
                           {record.status}
                         </Badge>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
