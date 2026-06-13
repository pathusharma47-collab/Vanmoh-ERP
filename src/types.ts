export type Role = 'Founder' | 'Admin' | 'Manager' | 'Team Lead' | 'Employee' | 'Sales Executive' | 'Support Executive' | 'Vendor';

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl: string;
};

export type LeadStage = 'New' | 'Contacted' | 'Qualified' | 'Proposal Sent' | 'Negotiation' | 'Won' | 'Lost';
export type LeadSource = 'Inbound' | 'Outbound' | 'Referral' | 'Event' | 'Website';
export type Priority = 'LOW' | 'MED' | 'HIGH' | 'CRITICAL';
export type TaskStatus = 'Open' | 'Assigned' | 'In Progress' | 'Pending Input' | 'Completed' | 'Closed' | 'Done';

export interface Lead {
  id: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  source: LeadSource;
  industry: string;
  value: number;
  assignedExecutiveId: string;
  assignedExecutiveName?: string;
  lastFollowUp: string;
  nextFollowUp: string;
  notes: string;
  stage: LeadStage;
  priority: Priority;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  department: string;
  linkedCustomerId?: string;
  linkedCustomerName?: string;
  linkedLeadId?: string;
  assignedBy: string;
  assignedToUser: User;
  priority: Priority;
  dueDate: string;
  status: TaskStatus;
}

export interface Customer {
  id: string;
  companyName: string;
  status: 'Active' | 'Churned' | 'At Risk';
  industry: string;
  managerName: string;
  managerAvatar: string;
  healthScore: number;
  primaryContactName: string;
  primaryContactRole: string;
  primaryContactEmail: string;
  primaryContactPhone: string;
  taxId: string;
  address: string;
}

export interface Escalation {
  id: string;
  customerId: string;
  relatedTaskId?: string;
  category: string;
  department: string;
  priority: Priority;
  raisedBy: string;
  assignedTeam: string;
  slaDueDate: string;
  status: 'Raised' | 'Assigned' | 'Investigation' | 'Resolution Pending' | 'Resolved' | 'Closed';
  description: string;
}

export interface Project {
  id: string;
  title: string;
  status: 'PLANNING' | 'IN PROGRESS' | 'ON HOLD' | 'COMPLETED';
  progress: number;
  startDate: string;
  endDate: string;
  customerId: string;
}

export interface Interaction {
  id: string;
  type: 'Email' | 'Call' | 'Meeting' | 'Note';
  title: string;
  description: string;
  date: string;
  duration?: string;
}
