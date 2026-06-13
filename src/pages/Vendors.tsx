import { Store, Star, Phone, ExternalLink } from 'lucide-react';
import { Button, Badge } from '../lib/ui';
import React, { useState } from 'react';
import { Modal } from '../components/Modal';
import { useData } from '../store/DataContext';
import { EntityForm, FieldConfig } from '../components/EntityForm';

const vendorFields: FieldConfig[] = [
  { name: 'name', label: 'Vendor Name', type: 'text', required: true },
  { name: 'category', label: 'Category', type: 'select', options: ['Infrastructure', 'Supply Chain', 'Marketing', 'Security', 'Other'] },
  { name: 'contactPerson', label: 'Contact Person', type: 'text', required: true },
  { name: 'contactEmail', label: 'Contact Email', type: 'email', required: true },
];

export function Vendors() {
  const { data, addEntity } = useData();
  const vendors = data.vendors;
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAddVendor = (formData: any) => {
    addEntity('vendors', {
      ...formData,
      status: 'Active',
      rating: 5.0,
      spent: '₹0'
    });
    setIsAddModalOpen(false);
  };

  return (
    <div className="pl-6 pr-8 py-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 title-3d flex items-center gap-2">
            <Store className="w-6 h-6 text-primary" /> Vendor Management
          </h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">Manage third-party suppliers and contractors.</p>
        </div>
        <Button className="gap-2 shadow-[2px_2px_0px_rgba(10,67,176,0.3)]" onClick={() => setIsAddModalOpen(true)}>Add Vendor</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {vendors.map(vendor => (
          <div key={vendor.id} className="bg-white rounded-xl border border-slate-200 p-6 card-3d flex items-start justify-between">
            <div className="flex gap-4">
               <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200">
                 <Store className="w-6 h-6 text-slate-500" />
               </div>
               <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-bold text-lg text-slate-900 title-3d">{vendor.name}</h3>
                    <Badge variant={vendor.status === 'Active' ? 'success' : 'warning'} className="badge-3d uppercase tracking-wider text-[10px]">{vendor.status}</Badge>
                  </div>
                  <div className="text-sm text-slate-500 font-medium mb-4">{vendor.category}</div>
                  
                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> {vendor.rating} / 5.0
                    </div>
                    <div className="font-semibold text-slate-700">YTD Spent: <span className="text-primary">{vendor.spent}</span></div>
                  </div>
               </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <Button variant="outline" size="sm" className="font-semibold gap-2"><Phone className="w-3.5 h-3.5" /> Contact</Button>
              <Button variant="ghost" size="sm" className="font-semibold gap-1 text-slate-500">Details <ExternalLink className="w-3.5 h-3.5"/></Button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Vendor">
        <EntityForm
          fields={vendorFields}
          onSubmit={handleAddVendor}
          onCancel={() => setIsAddModalOpen(false)}
          submitLabel="Create Vendor"
        />
      </Modal>
    </div>
  );
}
