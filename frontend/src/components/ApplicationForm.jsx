import React, { useState } from 'react';
import axios from 'axios';

const ApplicationForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        applicationText: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess(false);

        try {
            const response = await axios.post('/api/apply', formData);
            if (response.data.success) {
                setSuccess(true);
                setFormData({ name: '', email: '', applicationText: '' });
            } else {
                setError('There was an error with your application.');
            }
        } catch (err) {
            setError('Failed to submit application. Please try again later.');
        }
    };

    return (
        <div className="application-form">
            <h2>Application Form</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div>
                    <label>Email:</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div>
                    <label>Application Text:</label>
                    <textarea name="applicationText" value={formData.applicationText} onChange={handleChange} required />
                </div>
                <button type="submit">Submit</button>
            </form>
            {error && <p className="error">{error}</p>}
            {success && <p className="success">Application submitted successfully!</p>}
        </div>
    );
};

export default ApplicationForm;