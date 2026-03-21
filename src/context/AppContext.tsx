import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Employee, Task, Attendance, Leave, SalaryRecord } from '../types';

interface AppContextType {
    employees: Employee[];
    tasks: Task[];
    attendance: Attendance[];
    leaves: Leave[];
    salaries: SalaryRecord[];
    addEmployee: (emp: Omit<Employee, 'id'>) => void;
    updateEmployee: (id: string, emp: Partial<Employee>) => void;
    deleteEmployee: (id: string) => void;
    addTask: (task: Omit<Task, 'id'>) => void;
    updateTask: (id: string, task: Partial<Task>) => void;
    markAttendance: (date: string) => void;
    applyLeave: (leave: Omit<Leave, 'id'>) => void;
    updateSalary: (record: SalaryRecord) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) throw new Error('useApp must be used within AppProvider');
    return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [attendance, setAttendance] = useState<Attendance[]>([]);
    const [leaves, setLeaves] = useState<Leave[]>([]);
    const [salaries, setSalaries] = useState<SalaryRecord[]>([]);

    const addEmployee = (emp: Omit<Employee, 'id'>) => {
        const newEmp: Employee = { ...emp, id: Date.now().toString() };
        setEmployees([...employees, newEmp]);
    };

    const updateEmployee = (id: string, updates: Partial<Employee>) => {
        setEmployees(employees.map(e => e.id === id ? { ...e, ...updates } : e));
    };

    const deleteEmployee = (id: string) => {
        setEmployees(employees.filter(e => e.id !== id));
    };

    const addTask = (task: Omit<Task, 'id'>) => {
        const newTask: Task = { ...task, id: Date.now().toString() };
        setTasks([...tasks, newTask]);
    };

    const updateTask = (id: string, updates: Partial<Task>) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, ...updates } : t));
    };

    const markAttendance = (date: string) => {
        const existing = attendance.find(a => a.date === date);
        if (existing) {
            setAttendance(attendance.map(a => a.date === date ? { ...a, present: a.present + 1 } : a));
        } else {
            setAttendance([...attendance, { date, present: 1 }]);
        }
    };

    const applyLeave = (leave: Omit<Leave, 'id'>) => {
        const newLeave: Leave = { ...leave, id: Date.now().toString() };
        setLeaves([...leaves, newLeave]);
    };

    const updateSalary = (record: SalaryRecord) => {
        setSalaries([...salaries.filter(s => !(s.employeeId === record.employeeId && s.month === record.month)), record]);
    };

    return (
        <AppContext.Provider value={{
            employees,
            tasks,
            attendance,
            leaves,
            salaries,
            addEmployee,
            updateEmployee,
            deleteEmployee,
            addTask,
            updateTask,
            markAttendance,
            applyLeave,
            updateSalary,
        }}>
            {children}
        </AppContext.Provider>
    );
};