export type Role = 'EMPLOYEE' | 'MANAGER' | 'ADMIN';

export interface LoginRequest {
    username: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    userId: number;
    employeeId: number;
    username: string;
    roles: Role[];
}

export interface EmployeeProfilePrivateDto {
    employeeId: number;
    firstName: string;
    lastName: string;
    email: string;
    jobTitle?: string;
    department?: string;
    skills?: string;
    bio?: string;
    avatarUrl?: string;
    salary?: number;
    performanceNotes?: string;
    homeAddress?: string;
    personalPhone?: string;
}

export interface EmployeeProfilePublicDto {
    employeeId: number;
    firstName: string;
    lastName: string;
    jobTitle?: string;
    department?: string;
    skills?: string;
    bio?: string;
    avatarUrl?: string;
}

export interface EmployeeProfileUpdateRequest {
    jobTitle?: string;
    department?: string;
    skills?: string;
    bio?: string;
    avatarUrl?: string;
    salary?: number;
    performanceNotes?: string;
    homeAddress?: string;
    personalPhone?: string;
}

export type AbsenceType = 'VACATION' | 'SICK' | 'UNPAID';
export type AbsenceStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';

export interface AbsenceRequestCreateRequest {
    fromDate: string; // YYYY-MM-DD
    toDate: string;   // YYYY-MM-DD
    type: AbsenceType;
}

export interface AbsenceRequestDto {
    id: number;
    employeeId: number;
    employeeFirstName: string;
    employeeLastName: string;
    managerId?: number;
    fromDate: string;
    toDate: string;
    type: AbsenceType;
    status: AbsenceStatus;
    decisionAt?: string;
}

export type FeedbackVisibility = 'EMPLOYEE_AND_MANAGER' | 'MANAGER_ONLY';

export interface FeedbackCreateRequest {
    text: string;
    visibility: FeedbackVisibility;
}

export interface FeedbackDto {
    id: number;
    employeeId: number;
    authorId: number;
    authorFirstName: string;
    authorLastName: string;
    text: string;
    visibility: FeedbackVisibility;
    createdAt: string;
}

export interface ErrorResponse {
    timestamp: string;
    status: number;
    error: string;
    message: string;
    path: string;
}
