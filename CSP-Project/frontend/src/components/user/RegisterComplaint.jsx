import React, { useState } from 'react';
import '../../style/RegisterComplaint.css'; 

const RegisterComplaint = () => {
    // 1. State for form data
    const [formData, setFormData] = useState({
        category: '',
        description: '',
        location: '',
        file: null
    });

    // 2. State for success message
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData({
            ...formData,
            [name]: files ? files[0] : value
        });
    };

    const handleComplaintSubmit = (event) => {
        event.preventDefault();
        console.log("Form Data Submitted:", formData);
        
        // Simulate API call and show success box
        setSubmitted(true);
    };

    return (
        <main className="register-complaint">
            <h2 className="register-complaint__title">Register a Complaint</h2>

            <div className="complaint-form-card">
                {/* 3. Conditional Rendering: Hide form if submitted */}
                {!submitted ? (
                    <form className="complaint-form" onSubmit={handleComplaintSubmit}>
                        {/* Category */}
                        <div className="complaint-form__group">
                            <label className="complaint-form__label">Complaint Category:</label>
                            <select 
                                name="category"
                                className="complaint-form__input" 
                                required 
                                onChange={handleChange}
                            >
                                <option value="">Select Complaint</option>
                                <option>Road Damage</option>
                                <option>Water Supply</option>
                                <option>Street Light</option>
                                <option>Sanitation</option>
                                <option>Other</option>
                            </select>
                        </div>

                        {/* Description */}
                        <div className="complaint-form__group">
                            <label className="complaint-form__label">Description of Issue:</label>
                            <textarea 
                                name="description"
                                className="complaint-form__textarea" 
                                rows="4" 
                                required 
                                onChange={handleChange}
                            ></textarea>
                        </div>

                        {/* Location */}
                        <div className="complaint-form__group">
                            <label className="complaint-form__label">Location / Village:</label>
                            <input 
                                name="location"
                                type="text" 
                                className="complaint-form__input" 
                                required 
                                onChange={handleChange}
                            />
                        </div>

                        {/* Upload */}
                        <div className="complaint-form__group">
                            <label className="complaint-form__label">Upload Photo:</label>
                            <input 
                                name="file"
                                type="file" 
                                className="complaint-form__file" 
                                onChange={handleChange}
                            />
                        </div>

                        {/* Submit */}
                        <div className="complaint-form__actions">
                            <button type="submit" className="complaint-form__submit-btn">
                                Submit Complaint
                            </button>
                        </div>
                    </form>
                ) : (
                    /* SUCCESS MESSAGE (Shown only when submitted is true) */
                    <div className="complaint-id-box">
                        <p className="complaint-id-box__title">
                            Complaint Registered Successfully
                        </p>
                        <p className="complaint-id-box__text">
                            Your Complaint ID will be generated after submission.
                            Please save this ID to track your complaint status.
                        </p>
                        <button onClick={() => setSubmitted(false)} className="complaint-form__submit-btn">
                            Register Another
                        </button>
                    </div>
                )}
            </div>
        </main>
    );
};

export default RegisterComplaint;
