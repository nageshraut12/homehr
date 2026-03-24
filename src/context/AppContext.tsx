import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type {
    AdminProfile,
    AttendanceRecord,
    AttendanceStatus,
    CompanyMetric,
    Employee,
    SalaryRecord,
    Task,
    UploadedDocument,
} from '../types';

interface DashboardState {
    adminProfile: AdminProfile;
    adminDocuments: UploadedDocument[];
    employees: Employee[];
    tasks: Task[];
    attendance: AttendanceRecord[];
    salaries: SalaryRecord[];
    companyMetrics: CompanyMetric[];
}

interface MarkAttendanceInput {
    date: string;
    employeeId: string;
    status: AttendanceStatus;
    note?: string;
}

interface AppContextType extends DashboardState {
    updateAdminProfile: (profile: Partial<AdminProfile>) => void;
    addAdminDocument: (document: Omit<UploadedDocument, 'id' | 'uploadedAt' | 'uploadedBy'>) => void;
    addEmployee: (employee: Omit<Employee, 'id' | 'documents'> & { documents?: UploadedDocument[] }) => void;
    updateEmployee: (id: string, employee: Partial<Employee>) => void;
    deleteEmployee: (id: string) => void;
    addEmployeeDocument: (employeeId: string, document: Omit<UploadedDocument, 'id' | 'uploadedAt' | 'uploadedBy'>) => void;
    addTask: (task: Omit<Task, 'id'>) => void;
    updateTask: (id: string, task: Partial<Task>) => void;
    markAttendance: (record: MarkAttendanceInput) => void;
    toggleSalaryPaid: (employeeId: string, month: string) => void;
    logout: () => void;
}

const STORAGE_KEY = 'techichro-dashboard-state';

const AppContext = createContext<AppContextType | undefined>(undefined);

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const createDocument = (
    values: Omit<UploadedDocument, 'id' | 'uploadedAt' | 'uploadedBy'>,
    uploadedBy: string,
): UploadedDocument => ({
    ...values,
    id: createId(),
    uploadedAt: new Date().toISOString(),
    uploadedBy,
});

const seedState = (): DashboardState => {
    const employees: Employee[] = [
        {
            id: 'emp-1',
            name: 'Aarav Mehta',
            role: 'Frontend Lead',
            department: 'Engineering',
            email: 'aarav@techichro.com',
            phone: '+91 98765 11111',
            salary: 92000,
            status: 'Active',
            joinDate: '2024-01-15',
            location: 'Bengaluru',
            manager: 'Priya Sharma',
            score: 92,
            attendanceRate: 96,
            documents: [
                {
                    id: 'doc-1',
                    name: 'Aarav Resume.pdf',
                    type: 'Resume',
                    fileUrl: 'data:text/plain;base64,UmVzdW1lIERhdGE=',
                    uploadedAt: '2026-03-01T10:00:00.000Z',
                    sizeLabel: '240 KB',
                    uploadedBy: 'Aarav Mehta',
                    verified: true,
                },
                {
                    id: 'doc-2',
                    name: 'Offer Letter.pdf',
                    type: 'Offer Letter',
                    fileUrl: 'data:text/plain;base64,T2ZmZXIgTGV0dGVy',
                    uploadedAt: '2026-03-02T11:00:00.000Z',
                    sizeLabel: '180 KB',
                    uploadedBy: 'Aarav Mehta',
                    verified: true,
                },
            ],
        },
        {
            id: 'emp-2',
            name: 'Sana Khan',
            role: 'HR Executive',
            department: 'Human Resources',
            email: 'sana@techichro.com',
            phone: '+91 98765 22222',
            salary: 68000,
            status: 'Active',
            joinDate: '2024-06-03',
            location: 'Pune',
            manager: 'Priya Sharma',
            score: 88,
            attendanceRate: 91,
            documents: [
                {
                    id: 'doc-3',
                    name: 'Salary Receipt.pdf',
                    type: 'Salary Receipt',
                    fileUrl: 'data:text/plain;base64,U2FsYXJ5IFJlY2VpcHQ=',
                    uploadedAt: '2026-03-04T08:00:00.000Z',
                    sizeLabel: '120 KB',
                    uploadedBy: 'Sana Khan',
                    verified: true,
                },
            ],
        },
        {
            id: 'emp-3',
            name: 'Rohan Iyer',
            role: 'Data Analyst',
            department: 'Strategy',
            email: 'rohan@techichro.com',
            phone: '+91 98765 33333',
            salary: 76000,
            status: 'Onboarding',
            joinDate: '2025-11-21',
            location: 'Hyderabad',
            manager: 'Kabir Nanda',
            score: 81,
            attendanceRate: 86,
            documents: [
                {
                    id: 'doc-4',
                    name: 'Certificate.pdf',
                    type: 'Certificate',
                    fileUrl: 'data:text/plain;base64,Q2VydGlmaWNhdGU=',
                    uploadedAt: '2026-03-05T13:30:00.000Z',
                    sizeLabel: '320 KB',
                    uploadedBy: 'Rohan Iyer',
                    verified: false,
                },
            ],
        },
        {
            id: 'emp-4',
            name: 'Neha Verma',
            role: 'Operations Manager',
            department: 'Operations',
            email: 'neha@techichro.com',
            phone: '+91 98765 44444',
            salary: 84000,
            status: 'Active',
            joinDate: '2023-09-12',
            location: 'Delhi',
            manager: 'Priya Sharma',
            score: 90,
            attendanceRate: 94,
            documents: [
                {
                    id: 'doc-5',
                    name: 'Company ID.png',
                    type: 'Company ID Card',
                    fileUrl: 'data:text/plain;base64,Q29tcGFueSBJRA==',
                    uploadedAt: '2026-03-03T09:15:00.000Z',
                    sizeLabel: '98 KB',
                    uploadedBy: 'Neha Verma',
                    verified: true,
                },
            ],
        },
    ];

    const attendance: AttendanceRecord[] = [
        { id: 'att-1', date: '2026-03-24', employeeId: 'emp-1', status: 'Present', note: 'On site' },
        { id: 'att-2', date: '2026-03-24', employeeId: 'emp-2', status: 'Absent', note: 'Family emergency' },
        { id: 'att-3', date: '2026-03-24', employeeId: 'emp-3', status: 'Leave', note: 'Planned leave' },
        { id: 'att-4', date: '2026-03-24', employeeId: 'emp-4', status: 'Present', note: 'Client visit' },
        { id: 'att-5', date: '2026-03-23', employeeId: 'emp-1', status: 'Present' },
        { id: 'att-6', date: '2026-03-23', employeeId: 'emp-2', status: 'Present' },
        { id: 'att-7', date: '2026-03-23', employeeId: 'emp-3', status: 'Present' },
        { id: 'att-8', date: '2026-03-23', employeeId: 'emp-4', status: 'Present' },
        { id: 'att-9', date: '2026-03-22', employeeId: 'emp-1', status: 'Present' },
        { id: 'att-10', date: '2026-03-22', employeeId: 'emp-2', status: 'Present' },
        { id: 'att-11', date: '2026-03-22', employeeId: 'emp-3', status: 'Absent', note: 'Sick leave extension' },
        { id: 'att-12', date: '2026-03-22', employeeId: 'emp-4', status: 'Present' },
    ];

    return {
        adminProfile: {
            name: 'Priya Sharma',
            role: 'Admin Director',
            company: 'TECHICHRO',
            email: 'admin@techichro.com',
            phone: '+91 98765 00000',
            location: 'Bengaluru HQ',
            bio: 'Leading Techichro workforce operations, hiring pipeline, payroll governance, and company growth analytics.',
        },
        adminDocuments: [
            {
                id: 'admin-doc-1',
                name: 'Company Policy.pdf',
                type: 'Policy',
                fileUrl: 'data:text/plain;base64,Q29tcGFueSBQb2xpY3k=',
                uploadedAt: '2026-03-01T07:00:00.000Z',
                sizeLabel: '420 KB',
                uploadedBy: 'Priya Sharma',
                verified: true,
            },
        ],
        employees,
        tasks: [
            {
                id: 'task-1',
                title: 'Launch employee self-service portal',
                assignedTo: 'emp-1',
                status: 'Running',
                priority: 'High',
                dueDate: '2026-03-30',
                progress: 72,
            },
            {
                id: 'task-2',
                title: 'Complete onboarding pack audit',
                assignedTo: 'emp-2',
                status: 'Pending',
                priority: 'Medium',
                dueDate: '2026-03-28',
                progress: 30,
            },
            {
                id: 'task-3',
                title: 'Revenue forecasting deck',
                assignedTo: 'emp-3',
                status: 'Completed',
                priority: 'High',
                dueDate: '2026-03-18',
                progress: 100,
            },
            {
                id: 'task-4',
                title: 'Branch staffing optimization',
                assignedTo: 'emp-4',
                status: 'Running',
                priority: 'Low',
                dueDate: '2026-04-02',
                progress: 58,
            },
        ],
        attendance,
        salaries: [
            { employeeId: 'emp-1', month: '2026-03', paid: true },
            { employeeId: 'emp-2', month: '2026-03', paid: false },
            { employeeId: 'emp-3', month: '2026-03', paid: false },
            { employeeId: 'emp-4', month: '2026-03', paid: true },
        ],
        companyMetrics: [
            { month: 'Oct', revenue: 12.4, profit: 4.1, loss: 1.2, growth: 12 },
            { month: 'Nov', revenue: 13.1, profit: 4.5, loss: 1.1, growth: 15 },
            { month: 'Dec', revenue: 14.7, profit: 5.0, loss: 0.9, growth: 17 },
            { month: 'Jan', revenue: 15.4, profit: 5.6, loss: 0.8, growth: 18 },
            { month: 'Feb', revenue: 16.3, profit: 6.2, loss: 0.7, growth: 21 },
            { month: 'Mar', revenue: 17.2, profit: 6.8, loss: 0.6, growth: 24 },
        ],
    };
};

const loadState = (): DashboardState => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
        return seedState();
    }

    try {
        return JSON.parse(saved) as DashboardState;
    } catch {
        return seedState();
    }
};

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within AppProvider');
    }
    return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, setState] = useState<DashboardState>(loadState);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [state]);

    const value = useMemo<AppContextType>(() => ({
        ...state,
        updateAdminProfile: (profile) => {
            setState((current) => ({
                ...current,
                adminProfile: { ...current.adminProfile, ...profile },
            }));
        },
        addAdminDocument: (document) => {
            setState((current) => ({
                ...current,
                adminDocuments: [
                    createDocument(document, current.adminProfile.name),
                    ...current.adminDocuments,
                ],
            }));
        },
        addEmployee: (employee) => {
            const newEmployee: Employee = {
                ...employee,
                id: createId(),
                documents: employee.documents ?? [],
            };

            setState((current) => ({
                ...current,
                employees: [newEmployee, ...current.employees],
            }));
        },
        updateEmployee: (id, employee) => {
            setState((current) => ({
                ...current,
                employees: current.employees.map((item) =>
                    item.id === id ? { ...item, ...employee } : item,
                ),
            }));
        },
        deleteEmployee: (id) => {
            setState((current) => ({
                ...current,
                employees: current.employees.filter((item) => item.id !== id),
                attendance: current.attendance.filter((record) => record.employeeId !== id),
                salaries: current.salaries.filter((record) => record.employeeId !== id),
                tasks: current.tasks.map((task) =>
                    task.assignedTo === id ? { ...task, assignedTo: undefined } : task,
                ),
            }));
        },
        addEmployeeDocument: (employeeId, document) => {
            setState((current) => ({
                ...current,
                employees: current.employees.map((employee) =>
                    employee.id === employeeId
                        ? {
                              ...employee,
                              documents: [
                                  createDocument(document, employee.name),
                                  ...employee.documents,
                              ],
                          }
                        : employee,
                ),
            }));
        },
        addTask: (task) => {
            setState((current) => ({
                ...current,
                tasks: [{ ...task, id: createId() }, ...current.tasks],
            }));
        },
        updateTask: (id, task) => {
            setState((current) => ({
                ...current,
                tasks: current.tasks.map((item) =>
                    item.id === id ? { ...item, ...task } : item,
                ),
            }));
        },
        markAttendance: (record) => {
            setState((current) => {
                const existing = current.attendance.find(
                    (item) => item.date === record.date && item.employeeId === record.employeeId,
                );

                return {
                    ...current,
                    attendance: existing
                        ? current.attendance.map((item) =>
                              item.id === existing.id ? { ...item, ...record } : item,
                          )
                        : [{ ...record, id: createId() }, ...current.attendance],
                };
            });
        },
        toggleSalaryPaid: (employeeId, month) => {
            setState((current) => {
                const existing = current.salaries.find(
                    (item) => item.employeeId === employeeId && item.month === month,
                );

                return {
                    ...current,
                    salaries: existing
                        ? current.salaries.map((item) =>
                              item.employeeId === employeeId && item.month === month
                                  ? { ...item, paid: !item.paid }
                                  : item,
                          )
                        : [...current.salaries, { employeeId, month, paid: true }],
                };
            });
        },
        logout: () => {
            localStorage.removeItem(STORAGE_KEY);
            setState(seedState());
        },
    }), [state]);

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
