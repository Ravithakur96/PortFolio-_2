import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading...");

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbzp5g4ML-V5UA_F0fHfEbNavz3gf4aJFojwVMLzi0uMKsGlX3io7SqYbMUzaypy4wDv/exec",
        {
          method: "POST",
          mode: "no-cors", // Google Apps Script ke liye zaroori
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      // kyunki "no-cors" response text nahi deta, hum success assume karte hain
      setStatus("✅ Message Sent Successfully!");
      setFormData({ name: "", email: "", message: "" }); // form reset
    } catch (error) {
      console.error("Error:", error);
      setStatus("❌ Something went wrong!");
    }
  };

  return (
    <div className="container mt-5 m-xxl-*"  style={{ maxWidth: "600px" }}>
      <h2 className="text-center mb-4">Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea
            name="message"
            className="form-control"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Send
        </button>
      </form>
      {status && <p className="mt-3 text-center">{status}</p>}
    </div>
  );
}

export default Contact;
