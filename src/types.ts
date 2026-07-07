export interface AuditLog {
  id: string;
  action: string;
  details: string;
  executor: string;
  timestamp: string;
}

export interface Project {
  id: string;
  nameThai: string;
  nameEng: string;
  code: string;
  budget: number;
  spent: number;
  deducted?: number; // New field for total deducted / cut-off budget
  status: 'completed' | 'ongoing' | 'not_started' | 'cancelled';
  department: string;
  manager: string;
  description: string;
  startDate: string;
  endDate: string;
  auditLogs?: AuditLog[];
}

export interface BudgetTransaction {
  id: string;
  projectId: string;
  projectCode: string;
  projectName: string;
  amount: number;
  type: 'deduct' | 'freeze' | 'reallocate' | 'add';
  reason: string;
  date: string;
  executor: string;
}

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  content: string;
  date: string;
  category: 'Announcement' | 'Policy' | 'Report';
  imageUrl: string;
  views: number;
}

export interface DocumentItem {
  id: string;
  title: string;
  description: string;
  category: 'policy' | 'strategy' | 'manual';
  version: string;
  downloadCount: number;
  fileSize: string;
  updateDate: string;
  fileUrl: string;
}

export interface Personnel {
  id: string;
  name: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  imageUrl: string;
  level: number; // For ordering hierarchy
}

export interface MenuItem {
  key: string;
  label: string;
  visible: boolean;
  iconName: string;
  isCustom?: boolean;
  customContent?: string;
}

