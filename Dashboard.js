import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const fetchUsers = async (q = "") => {
    const res = await axios.get(
      `http://localhost:5000/api/users?search=${q}`
    );
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ➕ ADD USER
  const addUser = async () => {
    const name = prompt("Name");
    const profession = prompt("Profession");
    const location = prompt("Location");
    const skills = prompt("Skills (comma separated)");

    await axios.post("http://localhost:5000/api/users", {
      name,
      profession,
      location,
      skills
    });

    fetchUsers();
  };

  // 🗑 DELETE
  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:5000/api/users/${id}`);
    fetchUsers();
  };

  // ✏ EDIT
  const editUser = async (user) => {
    const name = prompt("Name", user.name);
    const profession = prompt("Profession", user.profession);

    await axios.put(`http://localhost:5000/api/users/${user.id}`, {
      name,
      profession,
      location: user.location,
      skills: user.skills.join(",")
    });

    fetchUsers();
  };

  // 📄 PDF EXPORT
  const exportPDF = async (id) => {
    const el = document.getElementById(`card-${id}`);

    const canvas = await html2canvas(el);
    const img = canvas.toDataURL("image/png");

    const pdf = new jsPDF();
    pdf.addImage(img, "PNG", 10, 10, 180, 160);
    pdf.save("id-card.pdf");
  };

  // 📊 CHART DATA
  const barData = users.map(u => ({
    name: u.name,
    trust: u.trustScore
  }));

  const skillMap = {};
  users.forEach(u => {
    u.skills?.forEach(s => {
      skillMap[s] = (skillMap[s] || 0) + 1;
    });
  });

  const pieData = Object.keys(skillMap).map(k => ({
    name: k,
    value: skillMap[k]
  }));

  const COLORS = ["#2563eb", "#22c55e", "#f59e0b", "#ef4444"];

  return (
    <div className="wrapper">

      <h1 className="title">🪪 Identity System (Clean)</h1>

      {/* SEARCH + ADD */}
      <div className="topbar">
        <input
          placeholder="Search user..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            fetchUsers(e.target.value);
          }}
        />

        <button onClick={addUser}>➕ Add User</button>
      </div>

      {/* CARDS */}
      <div className="grid">

        {users.map(u => (
          <div className="card" id={`card-${u.id}`} key={u.id}>

            <h2>{u.name}</h2>
            <p>💼 {u.profession}</p>
            <p>📍 {u.location}</p>

            <div className="trust">
              Trust: {u.trustScore}
            </div>

            <div className="skills">
              {u.skills?.map((s, i) => (
                <span key={i}>{s}</span>
              ))}
            </div>

            <div className="btns">

              <button onClick={() => editUser(u)}>✏ Edit</button>
              <button onClick={() => deleteUser(u.id)}>🗑 Delete</button>
              <button onClick={() => exportPDF(u.id)}>📄 PDF</button>

            </div>

          </div>
        ))}

      </div>

      {/* CHARTS */}
      <h2>📊 Trust Analytics</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={barData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="trust" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>

      <h2>🥧 Skills Distribution</h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={100}>
            {pieData.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>

    </div>
  );
}
