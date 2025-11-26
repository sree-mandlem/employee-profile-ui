import React, { useEffect, useState } from 'react';
import { getMyAbsences, requestAbsence } from '../api/absenceApi';
import type {
    AbsenceRequestCreateRequest,
    AbsenceRequestDto,
    AbsenceType,
} from '../types/apiTypes';

const MyAbsencesPage: React.FC = () => {
    const [absences, setAbsences] = useState<AbsenceRequestDto[]>([]);
    const [form, setForm] = useState<AbsenceRequestCreateRequest>({
        fromDate: '',
        toDate: '',
        type: 'VACATION',
    });
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const load = async () => {
        setLoading(true);
        try {
            const data = await getMyAbsences();
            setAbsences(data);
        } catch (err) {
            const message =
                err && typeof err === 'object' && 'response' in err
                    ? (err as any).response?.data?.message
                    : 'Failed to load absences';

            setError(message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const handleChange = (field: keyof AbsenceRequestCreateRequest, value: any) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);
        try {
            const created = await requestAbsence(form);
            setAbsences((prev) => [created, ...prev]);
            setForm({ fromDate: '', toDate: '', type: 'VACATION' });
        } catch (err: any) {
            setError(err?.response?.data?.message || 'Failed to create request');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="page-container">
            <h2>My Absences</h2>

            <h3>Request absence</h3>
            <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
                <div>
                    <label>From</label>
                    <input
                        type="date"
                        value={form.fromDate}
                        onChange={(e) => handleChange('fromDate', e.target.value)}
                    />
                </div>
                <div>
                    <label>To</label>
                    <input
                        type="date"
                        value={form.toDate}
                        onChange={(e) => handleChange('toDate', e.target.value)}
                    />
                </div>
                <div>
                    <label>Type</label>
                    <select
                        value={form.type}
                        onChange={(e) => handleChange('type', e.target.value as AbsenceType)}
                    >
                        <option value="VACATION">Vacation</option>
                        <option value="SICK">Sick</option>
                        <option value="UNPAID">Unpaid</option>
                    </select>
                </div>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit" disabled={submitting}>
                    {submitting ? 'Submitting...' : 'Submit'}
                </button>
            </form>

            <h3>My requests</h3>
            {loading ? (
                <p>Loading...</p>
            ) : absences.length === 0 ? (
                <p>No requests yet.</p>
            ) : (
                <table>
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>From</th>
                        <th>To</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Decision At</th>
                    </tr>
                    </thead>
                    <tbody>
                    {absences.map((a) => (
                        <tr key={a.id}>
                            <td>{a.id}</td>
                            <td>{a.fromDate}</td>
                            <td>{a.toDate}</td>
                            <td>{a.type}</td>
                            <td>{a.status}</td>
                            <td>{a.decisionAt || '-'}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default MyAbsencesPage;
