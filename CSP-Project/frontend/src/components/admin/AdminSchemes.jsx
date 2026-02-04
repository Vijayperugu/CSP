import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './AdminSchemes.css';

const AdminSchemes = () => {
    const navigate = useNavigate();

    // 1. State for Schemes Data
    const [schemes, setSchemes] = useState([
        { id: 1, category: 'Housing', name: 'PM Awas Yojana' },
        { id: 2, category: 'Health', name: 'Janani Suraksha Yojana' },
    ]);

    // 2. State for Modal & Search
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [selectedScheme, setSelectedScheme] = useState(null);

    // Filter logic for Search
    const filteredSchemes = schemes.filter(s => 
        s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Open Modal
    const confirmDelete = (scheme) => {
        setSelectedScheme(scheme);
        setShowModal(true);
    };

    // Actual Delete Logic
    const handleDelete = () => {
        setSchemes(schemes.filter(s => s.id !== selectedScheme.id));
        setShowModal(false);
    };

    return (
        <main className="admin-schemes">
            {/* HEADER */}
            <div className="schemes-header">
                <h2 className="schemes-title">Manage Government Schemes</h2>
                <Link to="/admin/schemes/add" className="add-scheme-btn">+ Add New Scheme</Link>
            </div>

            {/* SEARCH */}
            <div className="schemes-search">
                <input 
                    type="text"
                    placeholder="Search Schemes..."
                    className="schemes-search__input"
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* TABLE */}
            <div className="schemes-table-card">
                <table className="schemes-table">
                    <thead>
                        <tr>
                            <th>Category</th>
                            <th>Scheme Name</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredSchemes.map((scheme) => (
                            <tr key={scheme.id}>
                                {<td>{scheme.category}</td>}
                                {<td>{scheme.name}</td>}
                                <td>
                                    <button 
                                        className="edit-btn" 
                                        onClick={() => navigate(`/admin/schemes/edit/${scheme.id}`)}
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        className="delete-btn" 
                                        onClick={() => confirmDelete(scheme)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* DELETE MODAL (Conditional Rendering) */}
            {showModal && (
                <div className="delete-modal">
                    <div className="delete-modal__content">
                        <div className="delete-modal__icon">⚠️</div>
                        <h3 className="delete-modal__title">Delete Scheme?</h3>
                        <p className="delete-modal__text">
                            Are you sure you want to delete the <strong>{selectedScheme?.name}</strong> scheme? This action cannot be undone.
                        </p>
                        <div className="delete-modal__actions">
                            <button className="delete-modal__confirm" onClick={handleDelete}>Delete</button>
                            <button className="delete-modal__cancel" onClick={() => setShowModal(false)}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
};

export default AdminSchemes;
