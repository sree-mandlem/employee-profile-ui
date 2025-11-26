import apiClient from './client';
import type { FeedbackCreateRequest, FeedbackDto } from '../types/apiTypes';

export async function getFeedbackForEmployee(employeeId: number): Promise<FeedbackDto[]> {
    const res = await apiClient.get<FeedbackDto[]>(`/employees/${employeeId}/feedback`);
    return res.data;
}

export async function createFeedbackForEmployee(
    employeeId: number,
    payload: FeedbackCreateRequest
): Promise<FeedbackDto> {
    const res = await apiClient.post<FeedbackDto>(
        `/employees/${employeeId}/feedback`,
        payload
    );
    return res.data;
}
