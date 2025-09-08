import React, { useState, useEffect } from 'react';
import { UserAuth } from '../../context/AuthContext';
import './Admin.css';

const Admin = () => {
    const { logout, user } = UserAuth();
    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingInterview, setEditingInterview] = useState(null);
    const [formData, setFormData] = useState({
        company: '',
        role: '',
        questions: [],
        type: ''
    });
    const [currentQuestion, setCurrentQuestion] = useState({
        question: '',
        answer: '',
        type: ''
    });

    // Fetch interviews on component mount
    useEffect(() => {
        fetchInterviews();
        document.title = 'Admin Dashboard';
    }, []);

    const fetchInterviews = async () => {
        try {
            const response = await fetch('/interview');
            if (response.ok) {
                const data = await response.json();
                setInterviews(data);
            }
        } catch (error) {
            console.error('Error fetching interviews:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.log(error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleQuestionChange = (e) => {
        const { name, value } = e.target;
        setCurrentQuestion(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const addQuestion = () => {
        if (currentQuestion.question && currentQuestion.answer && currentQuestion.type) {
            setFormData(prev => ({
                ...prev,
                questions: [...prev.questions, { ...currentQuestion }]
            }));
            setCurrentQuestion({ question: '', answer: '', type: '' });
        }
    };

    const removeQuestion = (index) => {
        setFormData(prev => ({
            ...prev,
            questions: prev.questions.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.questions.length < 10) {
            alert('Minimum 10 questions required');
            return;
        }

        try {
            const url = editingInterview ? `/interview/${editingInterview._id}/update` : '/interview';
            const method = editingInterview ? 'PUT' : 'POST';
            
            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setShowAddForm(false);
                setEditingInterview(null);
                resetForm();
                fetchInterviews();
                alert(editingInterview ? 'Interview updated successfully!' : 'Interview added successfully!');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred');
        }
    };

    const handleEdit = (interview) => {
        setEditingInterview(interview);
        setFormData({
            company: interview.company,
            role: interview.role,
            questions: interview.questions,
            type: interview.type
        });
        setShowAddForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this interview?')) {
            try {
                const response = await fetch(`/interview/${id}`, {
                    method: 'DELETE'
                });
                if (response.ok) {
                    fetchInterviews();
                    alert('Interview deleted successfully!');
                }
            } catch (error) {
                console.error('Error deleting interview:', error);
                alert('Error deleting interview');
            }
        }
    };

    const resetForm = () => {
        setFormData({
            company: '',
            role: '',
            questions: [],
            type: ''
        });
        setCurrentQuestion({ question: '', answer: '', type: '' });
    };

    const cancelForm = () => {
        setShowAddForm(false);
        setEditingInterview(null);
        resetForm();
    };

    if (loading) {
        return (
            <div className="admin-loading">
                <div className="spinner"></div>
                <p>Loading admin dashboard...</p>
            </div>
        );
    }

    return (
        <div className="admin-dashboard">
            {/* Header */}
            <div className="admin-header">
                <div className="admin-header-left">
                    <h1>Admin Dashboard</h1>
                    <p>Manage interviews and company data</p>
                </div>
                <div className="admin-header-right">
                    <div className="admin-user-info">
                        <span>{user?.email}</span>
                        {user?.photoURL && (
                            <img src={user.photoURL} alt={user.displayName || 'admin'} />
                        )}
                    </div>
                    <button className="btn-logout" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-content">
                        <h3>{interviews.length}</h3>
                        <p>Total Interviews</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">🏢</div>
                    <div className="stat-content">
                        <h3>{new Set(interviews.map(i => i.company)).size}</h3>
                        <p>Companies</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">💼</div>
                    <div className="stat-content">
                        <h3>{new Set(interviews.map(i => i.role)).size}</h3>
                        <p>Roles</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">❓</div>
                    <div className="stat-content">
                        <h3>{interviews.reduce((acc, i) => acc + i.questions.length, 0)}</h3>
                        <p>Total Questions</p>
                    </div>
                </div>
            </div>

            {/* Action Bar */}
            <div className="action-bar">
                <button 
                    className="btn-primary"
                    onClick={() => setShowAddForm(true)}
                >
                    + Add New Interview
                </button>
            </div>

            {/* Interviews Table */}
            <div className="table-container">
                <h2>Interviews Management</h2>
                <div className="table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Company</th>
                                <th>Role</th>
                                <th>Questions</th>
                                <th>Type</th>
                                <th>Count</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {interviews.map((interview) => (
                                <tr key={interview._id}>
                                    <td>{interview.company}</td>
                                    <td>{interview.role}</td>
                                    <td>{interview.questions.length}</td>
                                    <td>{interview.type}</td>
                                    <td>{interview.count || 0}</td>
                                    <td className="action-buttons">
                                        <button 
                                            className="btn-edit"
                                            onClick={() => handleEdit(interview)}
                                        >
                                            Edit
                                        </button>
                                        <button 
                                            className="btn-delete"
                                            onClick={() => handleDelete(interview._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add/Edit Form Modal */}
            {showAddForm && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>{editingInterview ? 'Edit Interview' : 'Add New Interview'}</h2>
                            <button className="modal-close" onClick={cancelForm}>×</button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="interview-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Company</label>
                                    <input
                                        type="text"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Enter company name"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Role</label>
                                    <input
                                        type="text"
                                        name="role"
                                        value={formData.role}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Enter role/position"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Type</label>
                                <select 
                                    name="type" 
                                    value={formData.type}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="">Select type</option>
                                    <option value="DBMS">DBMS</option>
                                    <option value="Operating System">Operating System</option>
                                    <option value="System Software">System Software</option>
                                    <option value="Computer Networks">Computer Networks</option>
                                    <option value="HR">HR</option>
                                </select>
                            </div>

                            <div className="questions-section">
                                <h3>Questions ({formData.questions.length}/10 minimum)</h3>
                                
                                <div className="question-inputs">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Question</label>
                                            <input
                                                type="text"
                                                name="question"
                                                value={currentQuestion.question}
                                                onChange={handleQuestionChange}
                                                placeholder="Enter question"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Answer</label>
                                            <input
                                                type="text"
                                                name="answer"
                                                value={currentQuestion.answer}
                                                onChange={handleQuestionChange}
                                                placeholder="Enter answer"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Topic</label>
                                            <select 
                                                name="type" 
                                                value={currentQuestion.type}
                                                onChange={handleQuestionChange}
                                            >
                                                <option value="">Select topic</option>
                                                <option value="DBMS">DBMS</option>
                                                <option value="Operating System">Operating System</option>
                                                <option value="System Software">System Software</option>
                                                <option value="Computer Networks">Computer Networks</option>
                                                <option value="HR">HR</option>
                                            </select>
                                        </div>
                                        <button 
                                            type="button" 
                                            className="btn-add-question"
                                            onClick={addQuestion}
                                        >
                                            Add Question
                                        </button>
                                    </div>
                                </div>

                                <div className="questions-list">
                                    {formData.questions.map((q, index) => (
                                        <div key={index} className="question-item">
                                            <span className="question-text">{q.question}</span>
                                            <span className="question-topic">{q.type}</span>
                                            <button 
                                                type="button"
                                                className="btn-remove-question"
                                                onClick={() => removeQuestion(index)}
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="button" className="btn-secondary" onClick={cancelForm}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    {editingInterview ? 'Update Interview' : 'Create Interview'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Admin;


