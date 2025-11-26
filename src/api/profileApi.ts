import apiClient from './client';
import type {
    EmployeeProfilePrivateDto,
    EmployeeProfilePublicDto,
    EmployeeProfileUpdateRequest,
} from '../types/apiTypes';

export async function getMyProfile(): Promise<EmployeeProfilePrivateDto> {
    const res = await apiClient.get<EmployeeProfilePrivateDto>('/employees/me/profile');
    return res.data;
}

export async function getPublicProfileForEmployee(employeeId: number): Promise<EmployeeProfilePublicDto> {
    const res = await apiClient.get<EmployeeProfilePublicDto>(`/employees/${employeeId}/profile/public`);
    return res.data;
}

export async function getAllPublicProfiles(): Promise<EmployeeProfilePublicDto[]> {
    const res = await apiClient.get<EmployeeProfilePublicDto[]>('/employees/public');
    return res.data;
}

export async function updateProfile(
    employeeId: number,
    payload: EmployeeProfileUpdateRequest
): Promise<EmployeeProfilePrivateDto> {
    const res = await apiClient.put<EmployeeProfilePrivateDto>(
        `/employees/${employeeId}/profile`,
        payload
    );
    return res.data;
}
