import React, { useEffect, useState, type FormEvent } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { getPublicProfileForEmployee } from '../api/profileApi';
import { getFeedbackForEmployee, createFeedbackForEmployee } from '../api/feedbackApi';

interface EmployeeProfilePublicDto {
    employeeId: number;
    firstName: string;
    lastName: string;
    jobTitle?: string;
    department?: string;
    skills?: string;
    bio?: string;
    avatarUrl?: string;
}

type FeedbackVisibility = 'EMPLOYEE_AND_MANAGER' | 'MANAGER_ONLY';

interface FeedbackDto {
    id: number;
    employeeId: number;
    authorId: number;
    authorFirstName: string;
    authorLastName: string;
    text: string;
    visibility: FeedbackVisibility;
    createdAt: string;
}

const EmployeeDetailsPage: React.FC = () => {
    const { employeeId: routeEmployeeId } = useParams<{ employeeId: string }>();
    const { employeeId: currentEmployeeId } = useAuth();

    const [profile, setProfile] = useState<EmployeeProfilePublicDto | null>(null);
    const [feedback, setFeedback] = useState<FeedbackDto[]>([]);
    const [loadingProfile, setLoadingProfile] = useState(true);
    const [loadingFeedback, setLoadingFeedback] = useState(true);
    const [errorProfile, setErrorProfile] = useState<string | null>(null);
    const [errorFeedback, setErrorFeedback] = useState<string | null>(null);

    const [newFeedbackText, setNewFeedbackText] = useState('');
    const [newFeedbackVisibility, setNewFeedbackVisibility] =
        useState<FeedbackVisibility>('EMPLOYEE_AND_MANAGER');
    const [submittingFeedback, setSubmittingFeedback] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const numericEmployeeId = routeEmployeeId ? parseInt(routeEmployeeId, 10) : NaN;
    const isSelf = currentEmployeeId != null && currentEmployeeId === numericEmployeeId;

    // Load profile
    useEffect(() => {
        const loadProfile = async () => {
            if (!routeEmployeeId) return;

            try {
                setLoadingProfile(true);
                setErrorProfile(null);

                const data = await getPublicProfileForEmployee(Number(routeEmployeeId));
                setProfile(data);
            } catch (e: any) {
                setErrorProfile(e.message || 'Failed to load profile');
            } finally {
                setLoadingProfile(false);
            }
        };

        loadProfile();
    }, [routeEmployeeId]);


    // Load feedback
    useEffect(() => {
        const loadFeedback = async () => {
            if (!routeEmployeeId) return;

            try {
                setLoadingFeedback(true);
                setErrorFeedback(null);

                const data = await getFeedbackForEmployee(Number(routeEmployeeId));
                setFeedback(data);
            } catch (e: any) {
                setErrorFeedback(e.message || 'Failed to load feedback');
            } finally {
                setLoadingFeedback(false);
            }
        };

        loadFeedback();
    }, [routeEmployeeId]);

    const handleSubmitFeedback = async (e: FormEvent) => {
        e.preventDefault();
        if (!routeEmployeeId) return; // token no longer needed here if apiClient adds it

        if (!newFeedbackText.trim()) {
            setSubmitError('Feedback text cannot be empty.');
            return;
        }

        setSubmittingFeedback(true);
        setSubmitError(null);

        try {
            const created = await createFeedbackForEmployee(
                Number(routeEmployeeId),
                {
                    text: newFeedbackText.trim(),
                    visibility: newFeedbackVisibility,
                }
            );

            // Optimistically add to list
            setFeedback((prev) => [created, ...prev]);
            setNewFeedbackText('');
            setNewFeedbackVisibility('EMPLOYEE_AND_MANAGER');
        } catch (e: any) {
            // If you're using Axios, this will pick up backend error messages:
            const backendMessage =
                e?.response?.data?.message ||
                e?.response?.data?.error ||
                e?.message;

            setSubmitError(backendMessage || 'Failed to submit feedback');
        } finally {
            setSubmittingFeedback(false);
        }
    };

    return (
        <div className="page">
            {/* Profile section */}
            {loadingProfile ? (
                <p>Loading profile...</p>
            ) : errorProfile ? (
                <>
                    <h1>Employee profile</h1>
                    <p className="error">{errorProfile}</p>
                </>
            ) : profile ? (
                <>
                    <div className="page-header">
                        <div className="employee-header">
                            {profile.avatarUrl && (
                                <img
                                    src={profile.avatarUrl}
                                    alt={`${profile.firstName} ${profile.lastName}`}
                                    className="employee-avatar-large"
                                />
                            )}
                            <div>
                                <h1>
                                    {profile.firstName} {profile.lastName}
                                </h1>
                                <p className="employee-meta">
                                    {profile.jobTitle || 'Job title not set'}
                                    {profile.department ? ` · ${profile.department}` : ''}
                                </p>
                            </div>
                        </div>
                        {profile.bio && <p className="employee-bio">{profile.bio}</p>}
                        {profile.skills && (
                            <p className="employee-skills">
                                <strong>Skills:</strong> {profile.skills}
                            </p>
                        )}
                    </div>
                </>
            ) : (
                <>
                    <h1>Employee profile</h1>
                    <p>Profile not found.</p>
                </>
            )}

            {/* Feedback form (for other employees only) */}
            {!isSelf && profile && (
                <div className="card feedback-card">
                    <h2>Leave feedback for {profile.firstName}</h2>
                    <form onSubmit={handleSubmitFeedback}>
                        <div className="form-group">
                            <label htmlFor="feedbackText">Feedback</label>
                            <textarea
                                id="feedbackText"
                                className="form-control"
                                rows={4}
                                value={newFeedbackText}
                                onChange={(e) => setNewFeedbackText(e.target.value)}
                                disabled={submittingFeedback}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="visibility">Visibility</label>
                            <select
                                id="visibility"
                                className="form-control"
                                value={newFeedbackVisibility}
                                onChange={(e) =>
                                    setNewFeedbackVisibility(e.target.value as FeedbackVisibility)
                                }
                                disabled={submittingFeedback}
                            >
                                <option value="EMPLOYEE_AND_MANAGER">
                                    Employee and manager can see
                                </option>
                                <option value="MANAGER_ONLY">Only manager can see</option>
                            </select>
                        </div>

                        {submitError && <p className="error">{submitError}</p>}

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={submittingFeedback}
                        >
                            {submittingFeedback ? 'Submitting...' : 'Submit feedback'}
                        </button>
                    </form>
                </div>
            )}

            {isSelf && (
                <div className="info-box">
                    <p>
                        You are viewing your own profile. Feedback for yourself is not allowed.
                    </p>
                </div>
            )}

            {/* Feedback list */}
            <div className="card feedback-list-card">
                <h2>Feedback</h2>
                {loadingFeedback ? (
                    <p>Loading feedback...</p>
                ) : errorFeedback ? (
                    <p className="error">{errorFeedback}</p>
                ) : feedback.length === 0 ? (
                    <p>No feedback yet.</p>
                ) : (
                    <ul className="feedback-list">
                        {feedback.map((fb) => (
                            <li key={fb.id} className="feedback-item">
                                <div className="feedback-header">
                  <span className="feedback-author">
                    {fb.authorFirstName} {fb.authorLastName}
                  </span>
                                    <span className="feedback-meta">
                    {new Date(fb.createdAt).toLocaleString()} ·{' '}
                                        {fb.visibility === 'MANAGER_ONLY'
                                            ? 'Manager only'
                                            : 'Employee and manager'}
                  </span>
                                </div>
                                <p className="feedback-text">{fb.text}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default EmployeeDetailsPage;
