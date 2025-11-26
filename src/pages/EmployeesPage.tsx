import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllPublicProfiles } from '../api/profileApi';
import { useAuth } from '../auth/AuthContext';

export interface EmployeePublicProfile {
    employeeId: number;
    firstName: string;
    lastName: string;
    jobTitle?: string;
    department?: string;
    skills?: string;
    bio?: string;
    avatarUrl?: string;
}

const EmployeesPage: React.FC = () => {
    const { token } = useAuth();
    const [employees, setEmployees] = useState<EmployeePublicProfile[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadEmployees = async () => {
            try {
                setLoading(true);
                setError(null);

                const data = await getAllPublicProfiles();
                setEmployees(data);
            } catch (e: any) {
                setError(e.message || 'Failed to load employees');
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            loadEmployees();
        }
    }, [token]);

    if (loading) {
        return <div className="page"><p>Loading employees...</p></div>;
    }

    if (error) {
        return (
            <div className="page">
                <h1>Employees</h1>
                <p className="error">{error}</p>
            </div>
        );
    }

    return (
        <div className="page">
            <div className="page-header">
                <h1>Employees</h1>
                <p className="page-subtitle">
                    Browse non-sensitive (public) profiles of your colleagues.
                </p>
            </div>

            {employees.length === 0 ? (
                <p>No employees found.</p>
            ) : (
                <div className="card-list">
                    {employees.map((emp) => (
                        <div key={emp.employeeId} className="card employee-card">
                            <div className="employee-card-header">
                                {emp.avatarUrl && (
                                    <img
                                        src={emp.avatarUrl}
                                        alt={`${emp.firstName} ${emp.lastName}`}
                                        className="employee-avatar"
                                    />
                                )}
                                <div>
                                    <h2 className="employee-name">
                                        {emp.firstName} {emp.lastName}
                                    </h2>
                                    <p className="employee-meta">
                                        {emp.jobTitle || 'Job title not set'}
                                        {emp.department ? ` · ${emp.department}` : ''}
                                    </p>
                                </div>
                            </div>
                            {emp.bio && <p className="employee-bio">{emp.bio}</p>}
                            <div className="card-actions">
                                <Link to={`/employees/${emp.employeeId}`} className="btn btn-primary">
                                    View profile &amp; feedback
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default EmployeesPage;
