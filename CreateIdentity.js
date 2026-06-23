import React, { useState } from "react";
import axios from "axios";

export default function CreateIdentity() {

  const [form, setForm] = useState({
    name: "",
    profession: "",
    experience: "",
    location: "",
    skills: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/users", {
        name: form.name,
        profession: form.profession,
        experience: form.experience,
        location: form.location,
        skills: form.skills
      });

      alert("Identity Created 🚀");

      setForm({
        name: "",
        profession: "",
        experience: "",
        location: "",
        skills: ""
      });

    } catch (err) {
      console.log(err);
      alert("Error creating identity");
    }
  };

  return (
    <div className="identity-wrapper">

      <h1 className="page-title">Create Identity</h1>

      <form onSubmit={handleSubmit} className="form-grid">

        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="profession"
          placeholder="Profession"
          value={form.profession}
          onChange={handleChange}
        />

        <input
          name="experience"
          placeholder="Experience"
          value={form.experience}
          onChange={handleChange}
        />

        <input
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
        />

        <textarea
          name="skills"
          placeholder="Skills (React, Node, AI)"
          value={form.skills}
          onChange={handleChange}
        />

        <button className="form-btn" type="submit">
          Generate Identity
        </button>

      </form>

    </div>
  );
}