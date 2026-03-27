import { useState } from 'react';
function AdvancedForm() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        gender: "",
        country: "UK",
        message: "",
        agree: false
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Data:', formData);
    }

    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    }

    return (
        <section className="form-card">
            <div className="form-card__header">
                <p className="form-card__badge">Pro Form UX</p>
                <h2>Advanced Form</h2>
                <p>Rich input controls with clean and structured interaction.</p>
            </div>

            <form className="beautiful-form advanced-form" onSubmit={handleSubmit}>
                <label htmlFor="advanced-name">Name</label>
                <input
                    id="advanced-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <label htmlFor="advanced-email">Email</label>
                <input
                    id="advanced-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                />

                <div className="field-group">
                    <p className="group-title">Gender</p>
                    <div className="choice-group">
                        <label className="choice-pill" htmlFor="advanced-gender-male">
                            <input
                                type="radio"
                                id="advanced-gender-male"
                                name="gender"
                                value="Male"
                                checked={formData.gender === "Male"}
                                onChange={handleChange}
                            />
                            <span>Male</span>
                        </label>

                        <label className="choice-pill" htmlFor="advanced-gender-female">
                            <input
                                type="radio"
                                id="advanced-gender-female"
                                name="gender"
                                value="Female"
                                checked={formData.gender === "Female"}
                                onChange={handleChange}
                            />
                            <span>Female</span>
                        </label>
                    </div>
                </div>

                <label htmlFor="advanced-country">Country</label>
                <div className="select-wrapper">
                    <select
                        id="advanced-country"
                        name="country"
                        value={formData.country || ""}
                        onChange={handleChange}
                    >
                        <option value="">Select your country</option>
                        <option value="USA">USA</option>
                        <option value="Canada">Canada</option>
                        <option value="UK">UK</option>
                    </select>
                </div>

                <label htmlFor="advanced-message">Message</label>
                <textarea
                    id="advanced-message"
                    name="message"
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                />

                <label className="checkbox-row" htmlFor="advanced-agree">
                    <input
                        type="checkbox"
                        id="advanced-agree"
                        name="agree"
                        checked={formData.agree}
                        onChange={handleChange}
                    />
                    <span>I agree to the terms and conditions</span>
                </label>

                <button type="submit">Submit Form</button>
            </form>
        </section>
    );
}

export default AdvancedForm;