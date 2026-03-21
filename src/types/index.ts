export interface Employee {
    id: string;
    name: string;
    role: string;
    salary: number;
    status: 'Active' | 'Inactive';
    photo?: string; // base64
    score: number;
}

export interface Task {
    id: string;
    title: string;
    assignedTo?: string; // employee id
    status: 'Pending' | 'Completed';
}

export interface Attendance {
    date: string;
    present: number;
}

export interface Leave {
    id: string;
    name: string;
    reason?: string;
}

export interface SalaryRecord {
    employeeId: string;
    month: string;
    paid: boolean;
    amount: number;
}