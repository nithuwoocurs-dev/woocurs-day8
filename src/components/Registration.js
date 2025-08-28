import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

function Registration({ onUserAdded }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (name.trim().length < 3) return alert("Name must be at least 3 characters");
    if (!email.includes("@")) return alert("Invalid email");
    if (phone.trim().length !== 10) return alert("Phone must be 10 digits");

    try {
      setLoading(true);
      const docRef = await addDoc(collection(db, "users"), {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        timestamp: new Date(),
      });

      // Notify parent
      if (onUserAdded) {
        onUserAdded({ id: docRef.id, name, email, phone });
      }

      setName("");
      setEmail("");
      setPhone("");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert("Error submitting form");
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
            onChange={(e) => setName(e.target.value.toUpperCase())}
            className="form-control"
            placeholder="Enter your name"
          />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="form-control"
            placeholder="Enter your email"
          />
        </div>
        <div className="mb-3">
          <label>Phone</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ""))}
            maxLength={10}
            className="form-control"
            placeholder="Enter 10-digit phone number"
          />
        </div>
        <button className="btn btn-success" type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>

      {success && <div className="alert alert-success mt-3">Registration Successful!</div>}
    </div>
  );
}

export default Registration;
