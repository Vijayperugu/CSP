import React, { useState } from 'react';
import '../../style/TrackComplaint.css'; 

const TrackComplaint = () => {
    const [complaintId, setComplaintId] = useState('');
    const [result, setResult] = useState(null);

    const handleSearch = () => {
        // Logic to fetch complaint data would go here
        // Setting static data for now as per your requirement
        setResult({
            status: "In Progress",
            issue: "Broken Road",
            date: "2024-04-20",
            remarks: "Repair work underway."
        });
    };

    return (
        <main className="track-complaint-container">
            <section className="track-complaint__header">
                <h2 className="track-complaint__title">Track Your Complaint Status</h2>
            </section>

            {/* SEARCH SECTION */}
            <section className="track-complaint__search">
                <input
                    type="text"
                    className="track-complaint__input"
                    placeholder="Enter Complaint ID"
                    value={complaintId}
                    onChange={(e) => setComplaintId(e.target.value)}
                />
                <button 
                    className="track-complaint__submit-btn"
                    onClick={handleSearch}
                >
                    Submit
                </button>
            </section>

            {/* RESULT CARD (Conditional Rendering) */}
            {result && (
                <section className="complaint-status-card">
                    <p className="complaint-status-card__status">
                        Complaint Status: 
                        <span className={`status-text status-text--progress`}>
                             {result.status}
                        </span>
                    </p>

                    <div className="complaint-status-card__item">
                        <strong>Issue:</strong> {result.issue}
                    </div>

                    <div className="complaint-status-card__item">
                        <strong>Submitted On:</strong> {result.date}
                    </div>

                    <div className="complaint-status-card__remarks">
                        <strong>Admin Remarks:</strong>
                        <span> “{result.remarks}”</span>
                    </div>
                </section>
            )}
        </main>
    );
};

export default TrackComplaint;
