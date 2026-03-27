import { useState } from "react";
function BasicValidationForm() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");


    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !email || !message) {
            setError("All fields are required.");
            return;
        } else {
            setError("");
            console.log('Name:', name);
            console.log('Email:', email);
            console.log('Message:', message);
            alert("Form submitted successfully!");
        }

    }

    return (
        <section className="form-card">
            <div className="form-card__header">
                <p className="form-card__badge">Client-side Checks</p>
                <h2>Basic Validation Form</h2>
                <p>Simple required-field validation with clear feedback.</p>
            </div>

            <form className="beautiful-form basic-validation-form" onSubmit={handleSubmit}>
                <label htmlFor="basic-name">Name</label>
                <input
                    id="basic-name"
                    type="text"
                    placeholder="Enter your full name"
                    
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label htmlFor="basic-email">Email</label>
                <input
                    id="basic-email"
                    type="email"
                    placeholder="abc@gmail.com"
                  
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label htmlFor="basic-message">Message</label>
                <textarea
                    id="basic-message"
                    placeholder="Write your message here..."
                    
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />

                {error && <p className="form-error">{error}</p>}

                <button type="submit">Submit Form</button>
            </form>
        </section>
    );
}

export default BasicValidationForm;