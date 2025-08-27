import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from "firebase/firestore";

function Registration() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleNameChange = (e) => setName(e.target.value.toUpperCase());
  const handlePhoneChange = (e) => setPhone(e.target.value.replace(/[^0-9]/g, ''));

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    // Validation
    if(trimmedName.length < 3){
      alert("Name must be at least 3 characters");
      return;
    }
    if(!trimmedEmail.includes("@")){
      alert("Invalid email");
      return;
    }
    if(trimmedPhone.length !== 10){
      alert("Phone must be 10 digits");
      return;
    }

    try {
      setLoading(true);
      await addDoc(collection(db, "users"), {
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        timestamp: new Date()
      });
      setName('');
      setEmail('');
      setPhone('');
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error("Error adding document: ", err);
      alert("Error submitting form. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={handleNameChange}
            className="form-control"
            style={{ borderColor: name && name.length < 3 ? 'red' : name ? 'green' : '' }}
          />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="form-control"
          />
        </div>
        <div className="mb-3">
          <label>Phone</label>
          <input
            type="text"
            value={phone}
            onChange={handlePhoneChange}
            className="form-control"
            maxLength={10}
          />
        </div>
        <button type="submit" className="btn btn-success" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>

      {success && <div className="alert alert-success mt-3">Registration successful!</div>}
    </div>
  );
}

export default Registration;
