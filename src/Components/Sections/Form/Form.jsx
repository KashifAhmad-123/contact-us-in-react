import React, { useState } from "react";
import "./Form.css";
import Header from "./FormHeader/Header";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    tel: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault(); // stop page reload

    console.log("Form submitted successfully!");
    console.log("Form Data:", formData);
  };

  return (
    <div className="form-container">
      <Header />

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          required
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email Address"
          required
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={formData.tel}
          onChange={(e) =>
            setFormData({ ...formData, tel: e.target.value })
          }
        />

        <textarea
          placeholder="Your Message..."
          rows="4"
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
        />

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default Form;