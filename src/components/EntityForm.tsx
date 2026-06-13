import React, { useState, useEffect } from 'react';
import { Button } from '../lib/ui';

export type FieldConfig = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'number' | 'date' | 'select' | 'textarea';
  options?: string[]; // for select
  required?: boolean;
  min?: number;
};

export type EntityFormProps = {
  fields: FieldConfig[];
  initialData?: any;
  onSubmit: (data: any) => void;
  onCancel: () => void;
  submitLabel?: string;
};

export function EntityForm({ fields, initialData, onSubmit, onCancel, submitLabel = 'Save' }: EntityFormProps) {
  const [formData, setFormData] = useState<Record<string, any>>({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      const defaultData: Record<string, any> = {};
      fields.forEach(field => {
        if (field.type === 'select' && field.options && field.options.length > 0) {
          defaultData[field.name] = field.options[0];
        } else if (field.type === 'number') {
           defaultData[field.name] = field.min || 0;
        } else {
          defaultData[field.name] = '';
        }
      });
      setFormData(defaultData);
    }
  }, [initialData, fields]);

  const handleChange = (name: string, value: any) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      {fields.map(field => {
        return (
          <div key={field.name}>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </label>
            {field.type === 'select' ? (
              <select
                required={field.required}
                value={formData[field.name] || ''}
                onChange={e => handleChange(field.name, e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                {field.options?.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : field.type === 'textarea' ? (
              <textarea
                required={field.required}
                value={formData[field.name] || ''}
                onChange={e => handleChange(field.name, e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              ></textarea>
            ) : (
              <input
                type={field.type}
                required={field.required}
                min={field.min}
                value={formData[field.name] || ''}
                onChange={e => handleChange(field.name, field.type === 'number' ? Number(e.target.value) : e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            )}
          </div>
        );
      })}
      
      <div className="pt-4 flex justify-end gap-2">
        <Button variant="outline" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}
