import { useState } from 'react';
function MultiInputForm() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Data:', formData);
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    return (
        <section className="form-card">
            <div className="form-card__header">
                <p className="form-card__badge">Reusable Pattern</p>
                <h2>Multi Input Form</h2>
                <p>Efficient object-based state handling for scalable forms.</p>
            </div>

            <form className="beautiful-form" onSubmit={handleSubmit}>
                <label htmlFor="multi-name">Name</label>
                <input
                    id="multi-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <label htmlFor="multi-email">Email</label>
                <input
                    id="multi-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                />

                <label htmlFor="multi-message">Message</label>
                <textarea
                    id="multi-message"
                    name="message"
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                />

                <button type="submit">Submit Form</button>
            </form>
        </section>
    );
}

export default MultiInputForm;