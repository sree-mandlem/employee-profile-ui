import React, { useEffect, useState } from 'react';
import { getMyProfile, updateProfile } from '../api/profileApi';
import type { EmployeeProfilePrivateDto, EmployeeProfileUpdateRequest } from '../types/apiTypes';
import { useAuth } from '../auth/AuthContext';

const MyProfilePage: React.FC = () => {
    const [profile, setProfile] = useState<EmployeeProfilePrivateDto | null>(null);
    const [form, setForm] = useState<EmployeeProfileUpdateRequest>({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { employeeId } = useAuth();

    useEffect(() => {
        const load = async () => {
            try {
                const data = await getMyProfile();
                setProfile(data);
                setForm({
                    jobTitle: data.jobTitle,
                    department: data.department,
                    skills: data.skills,
                    bio: data.bio,
                    avatarUrl: data.avatarUrl,
                    salary: data.salary,
                    performanceNotes: data.performanceNotes,
                    homeAddress: data.homeAddress,
                    personalPhone: data.personalPhone,
                });
            } catch (err: any) {
                setError(err?.response?.data?.message || 'Failed to load profile');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const handleChange = (field: keyof EmployeeProfileUpdateRequest, value: any) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSave = async () => {
        if (!employeeId) return;
        setSaving(true);
        setError(null);
        try {
            const updated = await updateProfile(employeeId, form);
            setProfile(updated);
        } catch (err: any) {
            setError(err?.response?.data?.message || 'Failed to save');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <p>Loading...</p>;
    if (!profile) return <p>No profile data.</p>;

    return (
        <div className="page-container">
            <h2>My Profile</h2>
            <p>
                <b>{profile.firstName} {profile.lastName}</b><br />
                {profile.email}
            </p>

            <div style={{ maxWidth: 600 }}>
                <div>
                    <label>Job Title</label>
                    <input
                        value={form.jobTitle || ''}
                        onChange={(e) => handleChange('jobTitle', e.target.value)}
                    />
                </div>
                <div>
                    <label>Department</label>
                    <input
                        value={form.department || ''}
                        onChange={(e) => handleChange('department', e.target.value)}
                    />
                </div>
                <div>
                    <label>Skills</label>
                    <input
                        value={form.skills || ''}
                        onChange={(e) => handleChange('skills', e.target.value)}
                    />
                </div>
                <div>
                    <label>Bio</label>
                    <textarea
                        value={form.bio || ''}
                        onChange={(e) => handleChange('bio', e.target.value)}
                    />
                </div>
                <div>
                    <label>Avatar URL</label>
                    <input
                        value={form.avatarUrl || ''}
                        onChange={(e) => handleChange('avatarUrl', e.target.value)}
                    />
                </div>
                <hr />
                <div>
                    <label>Salary</label>
                    <input
                        type="number"
                        value={form.salary ?? ''}
                        onChange={(e) => handleChange('salary', Number(e.target.value))}
                    />
                </div>
                <div>
                    <label>Performance Notes</label>
                    <textarea
                        value={form.performanceNotes || ''}
                        onChange={(e) => handleChange('performanceNotes', e.target.value)}
                    />
                </div>
                <div>
                    <label>Home Address</label>
                    <input
                        value={form.homeAddress || ''}
                        onChange={(e) => handleChange('homeAddress', e.target.value)}
                    />
                </div>
                <div>
                    <label>Personal Phone</label>
                    <input
                        value={form.personalPhone || ''}
                        onChange={(e) => handleChange('personalPhone', e.target.value)}
                    />
                </div>

                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button onClick={handleSave} disabled={saving}>
                    {saving ? 'Saving...' : 'Save'}
                </button>
            </div>
        </div>
    );
};

export default MyProfilePage;
