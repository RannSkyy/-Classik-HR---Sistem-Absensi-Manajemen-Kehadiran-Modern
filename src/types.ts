export interface EmployeeProfile {
  name: string;
  fullName: string;
  role: string;
  employeeId: string;
  avatarUrl: string;
  companyName: string;
  locationName: string;
  locationAddress: string;
  clockInTime: string;
  clockOutTime: string | null;
  status: 'present' | 'not_clocked_in' | 'clocked_out';
}

export interface AppModuleItem {
  id: string;
  name: string;
  iconName: string;
  bgColor: string;
  iconColor: string;
  description: string;
  badge?: string;
  category: 'attendance' | 'finance' | 'operations' | 'hr';
  details: {
    title: string;
    summary: string;
    capabilities: string[];
    stats: { label: string; value: string }[];
  };
}

export interface AnnouncementItem {
  id: string;
  title: string;
  category: string;
  date: string;
  imageUrl: string;
  excerpt: string;
  content: string;
  author: string;
  likes: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  employeeCount: string;
  moduleInterest: string[];
  message: string;
}

export interface AttendanceRecord {
  id: string;
  employeeName: string;
  type: 'in' | 'out';
  timestamp: string;
  photoUrl: string;
  location: string;
  verifiedBiometric: boolean;
  notes?: string;
}
