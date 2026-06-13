import { User, Lead, Task, Customer, Project, Interaction, Escalation } from '../types';

export const currentUser: User = {
  id: 'u1',
  name: 'Rajesh Sharma',
  email: 'rajesh.sharma@vanmoh.com',
  role: 'Manager',
  avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d'
};

export const mockUsers: User[] = [
  currentUser,
  {
    id: 'u2',
    name: 'Priya Patel',
    email: 'priya.p@vanmoh.com',
    role: 'Employee',
    avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026705d'
  },
  {
    id: 'u3',
    name: 'Amit Kumar',
    email: 'amit.k@vanmoh.com',
    role: 'Employee',
    avatarUrl: 'https://i.pravatar.cc/150?u=a04258114e29026702d'
  },
  {
    id: 'u4',
    name: 'Neha Gupta',
    email: 'neha.g@vanmoh.com',
    role: 'Sales Executive',
    avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026024d'
  }
];

export const mockLeads: Lead[] = [
  {
    id: 'L-1001',
    companyName: 'Tata Motors',
    contactPerson: 'Vikesh Singh',
    phone: '+91 98765 43210',
    email: 'vsingh@tatamotors.com',
    source: 'Website',
    industry: 'Manufacturing',
    value: 1200000,
    assignedExecutiveId: 'u4',
    assignedExecutiveName: 'Neha Gupta',
    lastFollowUp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    nextFollowUp: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Looking for a complete ERP solution for their new plant in Pune.',
    stage: 'New',
    priority: 'HIGH'
  },
  {
    id: 'L-1002',
    companyName: 'Infosys',
    contactPerson: 'Anjali Desai',
    phone: '+91 98765 12345',
    email: 'anjali@infosys.com',
    source: 'Referral',
    industry: 'Technology',
    value: 2430000,
    assignedExecutiveId: 'u4',
    assignedExecutiveName: 'Neha Gupta',
    lastFollowUp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    nextFollowUp: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
    notes: 'Interested in the escalation management module for the Bangalore office.',
    stage: 'Contacted',
    priority: 'HIGH'
  },
  {
    id: 'L-1003',
    companyName: 'Wipro',
    contactPerson: 'Ravi Verma',
    phone: '+91 91234 56789',
    email: 'ravi.v@wipro.com',
    source: 'Event',
    industry: 'Technology',
    value: 5000000,
    assignedExecutiveId: 'u4',
    assignedExecutiveName: 'Neha Gupta',
    lastFollowUp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    nextFollowUp: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Meeting scheduled for next week to discuss pricing.',
    stage: 'Qualified',
    priority: 'LOW'
  },
  {
    id: 'L-1004',
    companyName: 'Mahindra',
    contactPerson: 'Anand Prakash',
    phone: '+91 99887 76655',
    email: 'anand@mahindra.com',
    source: 'Inbound',
    industry: 'Automotive',
    value: 12000000,
    assignedExecutiveId: 'u1',
    assignedExecutiveName: 'Rajesh Sharma',
    lastFollowUp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    nextFollowUp: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Strong interest, moving to proposal stage.',
    stage: 'Proposal Sent',
    priority: 'CRITICAL'
  },
  {
    id: 'L-1005',
    companyName: 'HCL Technologies',
    contactPerson: 'Sunita Rao',
    phone: '+91 98765 55555',
    email: 'sunita@hcl.com',
    source: 'Outbound',
    industry: 'IT Services',
    value: 850000,
    assignedExecutiveId: 'u3',
    assignedExecutiveName: 'Amit Kumar',
    lastFollowUp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    nextFollowUp: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Followed up via email, waiting for response.',
    stage: 'New',
    priority: 'MED'
  }
];

export const mockTasks: Task[] = [
  {
    id: 'TSK-8821',
    title: 'Q4 Revenue Audit Follow-up',
    description: 'Review the finalized numbers from the Q4 audit with the accounting team.',
    department: 'Finance',
    linkedCustomerName: 'Reliance Tech',
    linkedCustomerId: 'C-001',
    assignedBy: 'u1',
    assignedToUser: mockUsers[0],
    priority: 'HIGH',
    dueDate: '2023-10-24T00:00:00Z',
    status: 'In Progress'
  },
  {
    id: 'TSK-8825',
    title: 'Draft Partnership Proposal',
    description: 'Create the initial draft for the TCS partnership agreement.',
    department: 'Sales',
    linkedCustomerName: 'TCS',
    assignedBy: 'u1',
    assignedToUser: mockUsers[1],
    priority: 'MED',
    dueDate: '2023-10-28T00:00:00Z',
    status: 'Open'
  },
  {
    id: 'TSK-8901',
    title: 'Server Migration Verification',
    description: 'Ensure all Tech Mahindra databases are successfully migrated to the new cluster.',
    department: 'Engineering',
    linkedCustomerName: 'Tech Mahindra',
    assignedBy: 'u1',
    assignedToUser: mockUsers[3],
    priority: 'LOW',
    dueDate: '2023-11-02T00:00:00Z',
    status: 'Done'
  },
  {
    id: 'TSK-8914',
    title: 'Weekly KPI Dashboard Update',
    description: 'Update the Reliance Tech dedicated dashboard with the latest weekly metrics.',
    department: 'Operations',
    linkedCustomerName: 'Reliance Tech',
    linkedCustomerId: 'C-001',
    assignedBy: 'u1',
    assignedToUser: mockUsers[2],
    priority: 'HIGH',
    dueDate: '2023-10-24T00:00:00Z',
    status: 'In Progress'
  }
];

export const mockCustomers: Customer[] = [
  {
    id: 'C-001',
    companyName: 'Reliance Tech',
    status: 'Active',
    industry: 'Telecommunications & Infrastructure',
    managerName: 'Neha Gupta',
    managerAvatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    healthScore: 88,
    primaryContactName: 'Priya Patel',
    primaryContactRole: 'CTO',
    primaryContactEmail: 'priya.p@reliance.com',
    primaryContactPhone: '+91 98765 01234',
    taxId: 'GSTIN-9921-001',
    address: 'Mumbai, Maharashtra'
  }
];

export const mockProjects: Project[] = [
  {
    id: 'P-101',
    title: 'Phase 2: Cloud Migration',
    status: 'IN PROGRESS',
    progress: 65,
    startDate: '2023-09-01T00:00:00Z',
    endDate: '2023-12-15T00:00:00Z',
    customerId: 'C-001'
  },
  {
    id: 'P-102',
    title: 'Infra Security Audit',
    status: 'PLANNING',
    progress: 12,
    startDate: '2023-11-01T00:00:00Z',
    endDate: '2024-01-10T00:00:00Z',
    customerId: 'C-001'
  }
];

export const mockInteractions: Interaction[] = [
  {
    id: 'I-001',
    type: 'Email',
    title: 'Email Sent',
    description: 'Follow-up on migration phase 1 completion and next steps.',
    date: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'I-002',
    type: 'Call',
    title: 'Outgoing Call',
    description: 'Discussed Q4 resourcing requirements in Mumbai.',
    duration: '12m 45s',
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  }
];

export const mockEscalations: Escalation[] = [
  {
    id: 'E-401',
    customerId: 'C-001',
    category: 'Technical',
    department: 'Engineering',
    priority: 'CRITICAL',
    raisedBy: 'Priya Patel',
    assignedTeam: 'Tier 3 Support India',
    slaDueDate: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    status: 'Investigation',
    description: 'Server cluster #04 in Pune not responding since 04:00 AM.'
  }
];
