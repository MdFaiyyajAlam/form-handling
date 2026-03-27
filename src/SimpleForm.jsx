import { useState } from 'react';
function SimpleForm() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Name:', name);
        console.log('Email:', email);
        console.log('Message:', message);
    }

    return (
        <section className="form-card">
            <div className="form-card__header">
                <p className="form-card__badge">Beginner Friendly</p>
                <h2>Simple Form</h2>
                <p>Clean single-state inputs for quick contact collection.</p>
            </div>

            <form className="beautiful-form" onSubmit={handleSubmit}>
                <label htmlFor="simple-name">Name</label>
                <input
                    id="simple-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label htmlFor="simple-email">Email</label>
                <input
                    id="simple-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label htmlFor="simple-message">Message</label>
                <textarea
                    id="simple-message"
                    placeholder="Write your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />

                <button type="submit">Submit Form</button>
            </form>
        </section>
    );
}

export default SimpleForm;