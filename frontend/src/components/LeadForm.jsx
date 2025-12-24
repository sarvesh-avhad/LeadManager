import { useState, useEffect } from 'react';
import api from '../api/axios';

const LeadForm = ({ initialData, onSuccess, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        contact_info: '',
        requirement: '',
        status: 'New'
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (initialData) {
                await api.put(`/leads/${initialData.id}`, formData);
            } else {
                await api.post('/leads', formData);
            }
            onSuccess();
        } catch (error) {
            console.error('Error saving lead:', error);
            alert('Failed to save lead');
        }
    };

    return (
        <div className="lead-form-overlay">
            <div className="lead-form-card">
                <h3>{initialData ? 'Edit Lead' : 'Add New Lead'}</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Contact Info</label>
                        <input
                            type="text"
                            name="contact_info"
                            value={formData.contact_info}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Requirement</label>
                        <textarea
                            name="requirement"
                            value={formData.requirement}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Status</label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="New">New</option>
                            <option value="In Discussion">In Discussion</option>
                            <option value="Closed">Closed</option>
                        </select>
                    </div>
                    <div className="form-actions">
                        <button type="submit" className="btn-primary">Save</button>
                        <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LeadForm;
