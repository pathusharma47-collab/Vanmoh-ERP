import { Building2, MapPin, Search, Mail, Phone, Plus, Filter } from 'lucide-react';
import { Badge, Avatar, Button } from '../lib/ui';
import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import { Modal } from '../components/Modal';
import { useData } from '../store/DataContext';
import { EntityForm, FieldConfig } from '../components/EntityForm';

const customerFields: FieldConfig[] = [
  { name: 'companyName', label: 'Company Name', type: 'text', required: true },
  { name: 'industry', label: 'Industry', type: 'select', options: ['Technology', 'Finance', 'Healthcare', 'Retail', 'Other'] },
  { name: 'primaryContactName', label: 'Primary Contact Name', type: 'text', required: true },
  { name: 'primaryContactEmail', label: 'Primary Contact Email', type: 'email', required: true },
  { name: 'primaryContactPhone', label: 'Primary Contact Phone', type: 'text' },
  { name: 'address', label: 'Address', type: 'text' },
];

export function CustomersList() {
  const { data, addEntity } = useData();
  const customers = data.customers;

  const navigate = useNavigate();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAddCustomer = (formData: any) => {
    addEntity('customers', {
      ...formData,
      status: 'Active',
      healthScore: 100,
      managerName: 'Unassigned',
      managerAvatar: ''
    });
    setIsAddModalOpen(false);
  };

  return (
    <div className="pl-6 pr-8 py-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-900 title-3d">Customer Database</h1>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search customers..." 
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-[250px] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
          <Button variant="outline" className="gap-2"><Filter className="w-4 h-4"/> Filters</Button>
          <Button className="gap-2" onClick={() => setIsAddModalOpen(true)}><Plus className="w-4 h-4"/> New Customer</Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider font-semibold text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Company Name</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Primary Contact</th>
                <th className="px-6 py-4">Industry</th>
                <th className="px-6 py-4">Health</th>
                <th className="px-6 py-4 text-right">Account Manager</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customers.map((customer) => (
                <tr 
                  key={customer.id} 
                  className="hover:bg-slate-50 transition-colors cursor-pointer"
                  onClick={() => navigate(`/customers/${customer.id}`)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 title-3d">{customer.companyName}</div>
                        <div className="text-xs text-slate-500 font-medium flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3" /> {customer.address}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={customer.status === 'Active' ? 'success' : 'warning'} className="badge-3d font-bold">
                      {customer.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-slate-900">{customer.primaryContactName}</div>
                    <div className="text-xs text-slate-500">{customer.primaryContactEmail}</div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 font-medium">
                    {customer.industry}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <div className="text-sm font-bold text-slate-900">{customer.healthScore}%</div>
                       <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                         <div className="bg-emerald-500 h-full" style={{width: `${customer.healthScore}%`}}></div>
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <span className="text-xs font-semibold text-slate-700">{customer.managerName}</span>
                      <Avatar src={customer.managerAvatar} className="w-8 h-8 ring-2 ring-white shadow-sm" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Customer">
        <EntityForm
          fields={customerFields}
          onSubmit={handleAddCustomer}
          onCancel={() => setIsAddModalOpen(false)}
          submitLabel="Create Customer"
        />
      </Modal>
    </div>
  );
}
