import apiClient from './client';
import type { AbsenceRequestCreateRequest, AbsenceRequestDto } from '../types/apiTypes';

export async function getMyAbsences(): Promise<AbsenceRequestDto[]> {
    const res = await apiClient.get<AbsenceRequestDto[]>('/me/absences');
    return res.data;
}

export async function requestAbsence(
    payload: AbsenceRequestCreateRequest
): Promise<AbsenceRequestDto> {
    const res = await apiClient.post<AbsenceRequestDto>('/me/absences', payload);
    return res.data;
}

export async function getPendingAbsencesForMyTeam(): Promise<AbsenceRequestDto[]> {
    const res = await apiClient.get<AbsenceRequestDto[]>('/managers/me/absences');
    return res.data;
}

export async function approveAbsence(id: number): Promise<AbsenceRequestDto> {
    const res = await apiClient.post<AbsenceRequestDto>(`/absences/${id}/approve`);
    return res.data;
}

export async function rejectAbsence(id: number): Promise<AbsenceRequestDto> {
    const res = await apiClient.post<AbsenceRequestDto>(`/absences/${id}/reject`);
    return res.data;
}
