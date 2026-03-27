import { useRef } from 'react';
function UncontrolledForm() {

    const nameRef = useRef("");
    const emailRef = useRef("");
    const messageRef = useRef("");

     const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Name:', nameRef.current.value);
        console.log('Email:', emailRef.current.value);
        console.log('Message:', messageRef.current.value);
        
    }

    return (
        <section className="form-card">
            <div className="form-card__header">
                <p className="form-card__badge">Beginner Friendly</p>
                <h2>Uncontrolled  Form</h2>
                <p>Clean single-state inputs for quick contact collection.</p>
            </div>

            <form className="beautiful-form" onSubmit={handleSubmit}>
                <label htmlFor="simple-name">Name</label>
                <input
                    id="simple-name"
                    type="text"
                    placeholder="Enter your full name"
                        ref={nameRef}
                   
                />

                <label htmlFor="simple-email">Email</label>
                <input
                    id="simple-email"
                    type="email"
                    placeholder="you@example.com"
                    ref={emailRef}
                    
                />

                <label htmlFor="simple-message">Message</label>
                <textarea
                    id="simple-message"
                    placeholder="Write your message here..."
                    ref={messageRef}
                    
                />

                <button type="submit">Submit Form</button>
            </form>
        </section>
    );
}

export default UncontrolledForm;