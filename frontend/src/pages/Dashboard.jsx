import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import LeadForm from '../components/LeadForm';
import { FaEdit, FaTrash, FaPlus, FaFilter } from 'react-icons/fa';

const Dashboard = () => {
    const [leads, setLeads] = useState([]);
    const [filteredLeads, setFilteredLeads] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingLead, setEditingLead] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const { user } = useAuth();

    const fetchLeads = async () => {
        try {
            const response = await api.get('/leads');
            setLeads(response.data);
            setFilteredLeads(response.data);
        } catch (error) {
            console.error('Error fetching leads:', error);
        }
    };

    useEffect(() => {
        fetchLeads();
    }, []);

    useEffect(() => {
        let result = leads;
        if (searchTerm) {
            result = result.filter(lead =>
                lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                lead.contact_info.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        if (statusFilter !== 'All') {
            result = result.filter(lead => lead.status === statusFilter);
        }
        setFilteredLeads(result);
    }, [leads, searchTerm, statusFilter]);

    const handleAdd = () => {
        setEditingLead(null);
        setShowForm(true);
    };

    const handleEdit = (lead) => {
        setEditingLead(lead);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this lead?')) {
            try {
                await api.delete(`/leads/${id}`);
                fetchLeads();
            } catch (error) {
                console.error('Error deleting lead:', error);
            }
        }
    };

    const handleFormSuccess = () => {
        setShowForm(false);
        fetchLeads();
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1>Leads Dashboard ({filteredLeads.length})</h1>
                <button onClick={handleAdd} className="btn-primary">
                    <FaPlus /> Add Lead
                </button>
            </div>

            <div className="filters-bar">
                <input
                    type="text"
                    placeholder="Search by name or contact..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
                <div className="filter-group">
                    <FaFilter />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Status</option>
                        <option value="New">New</option>
                        <option value="In Discussion">In Discussion</option>
                        <option value="Closed">Closed</option>
                    </select>
                </div>
            </div>

            <div className="leads-grid">
                {filteredLeads.map((lead) => (
                    <div key={lead.id} className="lead-card">
                        <div className="lead-header">
                            <h3>{lead.name}</h3>
                            <span className={`status-badge status-${lead.status.toLowerCase().replace(' ', '-')}`}>
                                {lead.status}
                            </span>
                        </div>
                        <p><strong>Contact:</strong> {lead.contact_info}</p>
                        <p><strong>Requirement:</strong> {lead.requirement}</p>
                        <div className="lead-actions">
                            {(user.role === 'admin' || user.id === lead.created_by) && (
                                <>
                                    <button onClick={() => handleEdit(lead)} className="btn-icon edit">
                                        <FaEdit />
                                    </button>
                                    <button onClick={() => handleDelete(lead.id)} className="btn-icon delete">
                                        <FaTrash />
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {showForm && (
                <LeadForm
                    initialData={editingLead}
                    onSuccess={handleFormSuccess}
                    onCancel={() => setShowForm(false)}
                />
            )}
        </div>
    );
};

export default Dashboard;
