const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

const FILE = "./users.json";

// helpers
const getUsers = () => {
  if (!fs.existsSync(FILE)) fs.writeFileSync(FILE, "[]");
  return JSON.parse(fs.readFileSync(FILE, "utf-8"));
};

const saveUsers = (data) => {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
};

// GET
app.get("/api/users", (req, res) => {
  let users = getUsers();

  const search = req.query.search;

  if (search) {
    users = users.filter(u =>
      u.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(users);
});

// CREATE (🔥 FULL FIXED SAFE VERSION)
app.post("/api/users", (req, res) => {
  try {
    const users = getUsers();

    // ✅ SAFE skills handling (IMPORTANT FIX)
    let skillsArray = [];

    if (Array.isArray(req.body.skills)) {
      skillsArray = req.body.skills;
    } else if (typeof req.body.skills === "string") {
      skillsArray = req.body.skills.split(",").map(s => s.trim());
    }

    const newUser = {
      id: Date.now(),
      name: req.body.name || "",
      profession: req.body.profession || "",
      experience: req.body.experience || "",
      location: req.body.location || "",
      skills: skillsArray,
      trustScore: Math.floor(Math.random() * 30) + 70
    };

    users.push(newUser);
    saveUsers(users);

    res.json(newUser);

  } catch (err) {
    console.log("🔥 SERVER ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
app.put("/api/users/:id", (req, res) => {
  let users = getUsers();

  const id = Number(req.params.id);

  users = users.map(u =>
    u.id === id ? { ...u, ...req.body } : u
  );

  saveUsers(users);

  res.json({ message: "Updated" });
});

// DELETE
app.delete("/api/users/:id", (req, res) => {
  let users = getUsers();

  const id = Number(req.params.id);

  users = users.filter(u => u.id !== id);

  saveUsers(users);

  res.json({ message: "Deleted" });
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});