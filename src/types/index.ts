export type EmployeeStatus = 'Active' | 'Inactive' | 'Onboarding';
export type TaskStatus = 'Running' | 'Pending' | 'Completed';
export type Priority = 'High' | 'Medium' | 'Low';
export type AttendanceStatus = 'Present' | 'Absent' | 'Leave';
export type DocumentType =
    | 'Resume'
    | 'Company ID Card'
    | 'Salary Receipt'
    | 'Aadhar Card'
    | 'Offer Letter'
    | 'Certificate'
    | 'Profile Photo'
    | 'Policy';

export interface UploadedDocument {
    id: string;
    name: string;
    type: DocumentType;
    fileUrl: string;
    uploadedAt: string;
    sizeLabel: string;
    uploadedBy: string;
    verified: boolean;
}

export interface Employee {
    id: string;
    name: string;
    role: string;
    department: string;
    email: string;
    phone: string;
    salary: number;
    status: EmployeeStatus;
    joinDate: string;
    location: string;
    manager: string;
    photo?: string;
    score: number;
    attendanceRate: number;
    documents: UploadedDocument[];
}

export interface AdminProfile {
    name: string;
    role: string;
    company: string;
    email: string;
    phone: string;
    location: string;
    photo?: string;
    bio: string;
}

export interface Task {
    id: string;
    title: string;
    assignedTo?: string;
    status: TaskStatus;
    priority: Priority;
    dueDate: string;
    progress: number;
}

export interface AttendanceRecord {
    id: string;
    date: string;
    employeeId: string;
    status: AttendanceStatus;
    note?: string;
}

export interface SalaryRecord {
    employeeId: string;
    month: string;
    paid: boolean;
}

export interface CompanyMetric {
    month: string;
    revenue: number;
    profit: number;
    loss: number;
    growth: number;
}
