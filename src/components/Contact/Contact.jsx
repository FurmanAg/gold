import { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <section className="contact">
      <h2 className="contact-title">CONTACT US</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-left">
          <input className="form-input" name="name" placeholder="YOUR NAME *" value={form.name} onChange={handleChange} required />
          <input className="form-input" name="email" type="email" placeholder="YOUR E-MAIL *" value={form.email} onChange={handleChange} required />
          <input className="form-input" name="subject" placeholder="SUBJECT" value={form.subject} onChange={handleChange} />
        </div>
        <div className="form-right">
          <textarea className="form-textarea" name="message" placeholder="YOUR MESSAGE *" value={form.message} onChange={handleChange} required />
        </div>
        <div className="form-button">
          <button type="submit" className="submit-btn">SEND MESSAGE</button>
        </div>
      </form>
    </section>
  );
};

export default Contact;
