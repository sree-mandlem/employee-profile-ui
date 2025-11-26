import React, { useEffect, useState } from 'react';
import {
    getPendingAbsencesForMyTeam,
    approveAbsence,
    rejectAbsence,
} from '../api/absenceApi';
import type { AbsenceRequestDto } from '../types/apiTypes';

const ManagerTeamAbsencesPage: React.FC = () => {
    const [absences, setAbsences] = useState<AbsenceRequestDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const load = async () => {
        setLoading(true);
        try {
            const data = await getPendingAbsencesForMyTeam();
            setAbsences(data);
        } catch (err: any) {
            setError(err?.response?.data?.message || 'Failed to load pending requests');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const handleDecision = async (id: number, approve: boolean) => {
        try {
            const updated = approve ? await approveAbsence(id) : await rejectAbsence(id);
            setAbsences((prev) => prev.map((a) => (a.id === id ? updated : a)));
        } catch (err: any) {
            setError(err?.response?.data?.message || 'Failed to update request');
        }
    };

    return (
        <div className="page-container">
            <h2>Team Absence Requests</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {loading ? (
                <p>Loading...</p>
            ) : absences.length === 0 ? (
                <p>No pending requests.</p>
            ) : (
                <table>
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>Employee</th>
                        <th>From</th>
                        <th>To</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {absences.map((a) => (
                        <tr key={a.id}>
                            <td>{a.id}</td>
                            <td>
                                {a.employeeFirstName} {a.employeeLastName}
                            </td>
                            <td>{a.fromDate}</td>
                            <td>{a.toDate}</td>
                            <td>{a.type}</td>
                            <td>{a.status}</td>
                            <td>
                                {a.status === 'PENDING' && (
                                    <>
                                        <button onClick={() => handleDecision(a.id, true)}>Approve</button>{' '}
                                        <button onClick={() => handleDecision(a.id, false)}>Reject</button>
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ManagerTeamAbsencesPage;
