import { TrendingUp, AlertTriangle, Clock, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, Badge, Button } from '../lib/ui';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, Legend } from 'recharts';

const revenueData = [
  { name: 'Week 1', value: 400000 },
  { name: 'Week 2', value: 550000 },
  { name: 'Week 3', value: 380000 },
  { name: 'Week 4', value: 720000 },
  { name: 'Week 5', value: 650000 },
  { name: 'Week 6', value: 850000 },
];

const conversionData = [
  { name: 'Jan', rate: 12 },
  { name: 'Feb', rate: 14 },
  { name: 'Mar', rate: 13.5 },
  { name: 'Apr', rate: 16 },
  { name: 'May', rate: 17.5 },
  { name: 'Jun', rate: 18.5 },
];

const escalationData = [
  { name: 'Week 1', resolved: 15, escalated: 6 },
  { name: 'Week 2', resolved: 22, escalated: 8 },
  { name: 'Week 3', resolved: 18, escalated: 5 },
  { name: 'Week 4', resolved: 25, escalated: 4 },
  { name: 'Week 5', resolved: 30, escalated: 6 },
  { name: 'Week 6', resolved: 28, escalated: 3 },
];

export function Dashboard() {
  return (
    <div className="pl-6 pr-8 py-8 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <TrendingUp className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-semibold text-slate-800">Vital Performance Indices</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">Total Leads</div>
              <Badge variant="success" className="gap-1"><TrendingUp className="w-3 h-3"/> +12%</Badge>
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">2,842</div>
            <div className="text-sm text-slate-500">Active pipeline volume</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">Conversion Rate</div>
              <Badge variant="success" className="gap-1"><TrendingUp className="w-3 h-3"/> 3.4%</Badge>
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">18.5%</div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-4 overflow-hidden">
              <div className="bg-primary h-full rounded-full w-[18.5%]"></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 border-l-4 border-l-red-500">
            <div className="flex justify-between items-start mb-4">
              <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">Overdue Tasks</div>
              <Badge variant="danger" className="gap-1"><AlertTriangle className="w-3 h-3"/> Critical</Badge>
            </div>
            <div className="text-3xl font-bold text-red-600 mb-1">42</div>
            <div className="text-sm text-slate-500">Requires immediate action</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 border-l-4 border-l-amber-400">
            <div className="flex justify-between items-start mb-4">
              <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">SLA Breaches</div>
              <Badge variant="warning">Within Limits</Badge>
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">03</div>
            <div className="text-sm text-slate-500">Last 24 hours</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between border-none pb-0">
            <div>
              <CardTitle>Revenue Pipeline</CardTitle>
              <div className="text-sm text-slate-500 mt-1">Projected vs Realized Revenue (Q3)</div>
            </div>
            <div className="flex bg-slate-100 rounded-lg p-1">
              <button className="px-4 py-1.5 text-sm font-medium bg-white rounded-md shadow-sm border border-slate-200">Monthly</button>
              <button className="px-4 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-900">Weekly</button>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <Bar dataKey="value" fill="#4B7BDE" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative pl-6 border-l-2 border-slate-100 space-y-6">
              
              <div className="relative">
                <div className="absolute -left-[29px] top-1 rounded-full bg-primary p-1 border-4 border-white">
                  <TrendingUp className="w-3 h-3 text-white" />
                </div>
                <div className="font-medium text-sm text-slate-900">New Lead Converted</div>
                <div className="text-sm text-slate-500 mt-0.5">Reliance Tech signed Tier 3 contract.</div>
                <div className="text-xs text-slate-400 mt-1">14 mins ago</div>
              </div>

              <div className="relative">
                <div className="absolute -left-[29px] top-1 rounded-full bg-red-100 p-1 border-4 border-white">
                  <AlertTriangle className="w-3 h-3 text-red-600" />
                </div>
                <div className="font-medium text-sm text-slate-900">Escalation Raised</div>
                <div className="text-sm text-slate-500 mt-0.5">Payment gateway timeout reported by Finance.</div>
                <div className="text-xs text-slate-400 mt-1">2 hours ago</div>
              </div>

              <div className="relative">
                <div className="absolute -left-[29px] top-1 rounded-full bg-slate-100 p-1 border-4 border-white">
                  <Clock className="w-3 h-3 text-slate-600" />
                </div>
                <div className="font-medium text-sm text-slate-900">Inventory Sync</div>
                <div className="text-sm text-slate-500 mt-0.5">Global warehouse SKU audit completed.</div>
                <div className="text-xs text-slate-400 mt-1">5 hours ago</div>
              </div>

            </div>
            <Button variant="outline" className="w-full">View All Activity</Button>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Conversion Rate Trends</CardTitle>
            <div className="text-sm text-slate-500 mt-1">Lead to Customer (%)</div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={conversionData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dx={-10} domain={['dataMin - 2', 'dataMax + 2']} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => [`${value}%`, 'Conversion Rate']}
                  />
                  <Line type="monotone" dataKey="rate" stroke="#0A43B0" strokeWidth={3} dot={{ r: 4, fill: '#0A43B0', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Escalation Resolution Efficiency</CardTitle>
            <div className="text-sm text-slate-500 mt-1">Resolved vs New Escalations</div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={escalationData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <defs>
                    <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorEscalated" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dx={-10} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#64748B' }} />
                  <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorResolved)" />
                  <Area type="monotone" dataKey="escalated" name="New Escalations" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#colorEscalated)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
