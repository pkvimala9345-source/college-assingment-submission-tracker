import React, { useState, useEffect } from "react";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [dark, setDark] = useState(false);

  // ✅ SAMPLE DATA (No more 0 problem)
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: "Math Assignment",
      subject: "Math",
      dueDate: "2026-06-25",
      faculty: "Sir A",
      createdDate: "2026-06-20",
      priority: "High",
      status: "Pending"
    },
    {
      id: 2,
      title: "React Project",
      subject: "CS",
      dueDate: "2026-06-15",
      faculty: "Madam B",
      createdDate: "2026-06-10",
      priority: "Medium",
      status: "Submitted"
    }
  ]);

  // FORM
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [faculty, setFaculty] = useState("");
  const [priority, setPriority] = useState("Medium");

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // ---------------- ADD ----------------
  const addAssignment = () => {
    if (!title || !subject || !dueDate || !faculty) {
      alert("Fill all fields");
      return;
    }

    const today = new Date().toISOString().split("T")[0];

    const newData = {
      id: Date.now(),
      title,
      subject,
      dueDate,
      faculty,
      createdDate: today,
      priority,
      status: "Pending"
    };

    setAssignments([...assignments, newData]);

    setTitle("");
    setSubject("");
    setDueDate("");
    setFaculty("");

    setPage("view");
  };

  // ---------------- STATUS ----------------
  const checkStatus = (a) => {
    const today = new Date().toISOString().split("T")[0];
    if (a.status === "Submitted") return "Submitted";
    if (a.dueDate < today) return "Late";
    return "Pending";
  };

  const updateStatus = (id, status) => {
    setAssignments(assignments.map(a =>
      a.id === id ? { ...a, status } : a
    ));
  };

  const deleteAssignment = (id) => {
    setAssignments(assignments.filter(a => a.id !== id));
  };

  // ---------------- COUNTS ----------------
  const submitted = assignments.filter(a => checkStatus(a) === "Submitted").length;
  const pending = assignments.filter(a => checkStatus(a) === "Pending").length;
  const late = assignments.filter(a => checkStatus(a) === "Late").length;
  const total = assignments.length;

  // ---------------- ANIMATION ----------------
  const [count, setCount] = useState(0);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      if (i <= total) setCount(i);
      else clearInterval(interval);
    }, 80);
  }, [total]);

  // ---------------- FILTER ----------------
  const subjects = [...new Set(assignments.map(a => a.subject))];

  const filtered = assignments.filter(a =>
    (filter === "All" || a.subject === filter) &&
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  // ---------------- PROGRESS ----------------
  const progress = total === 0 ? 0 : (submitted / total) * 100;

  // ---------------- STYLE ----------------
  const pageStyle = {
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "Segoe UI",
    background: dark
      ? "linear-gradient(135deg,#1e1e1e,#2c3e50)"
      : "linear-gradient(135deg,#ff9a9e,#fad0c4)",
    color: dark ? "white" : "black"
  };

  const card = {
    background: dark ? "#2c2c2c" : "#fff",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "15px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.2)"
  };

  const btn = {
    padding: "8px 12px",
    margin: "5px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  };

  return (
    <div style={pageStyle}>
      <h1 style={{ textAlign: "center" }}>📚 Assignment Tracker</h1>

      {/* DARK MODE */}
      <button onClick={() => setDark(!dark)} style={btn}>
        {dark ? "☀️ Light" : "🌙 Dark"}
      </button>

      {/* NAV */}
      <div style={{ textAlign: "center" }}>
        <button style={btn} onClick={() => setPage("dashboard")}>Dashboard</button>
        <button style={btn} onClick={() => setPage("add")}>Add</button>
        <button style={btn} onClick={() => setPage("view")}>View</button>
      </div>

      {/* DASHBOARD */}
      {page === "dashboard" && (
        <div style={card}>
          <h2>🏠 Dashboard</h2>

          <h3>📊 Total (Animated): {count}</h3>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <div style={{ ...card, flex: 1, background: "#d4edda" }}>
              <h3>✅ Submitted</h3>
              <h1>{submitted}</h1>
            </div>

            <div style={{ ...card, flex: 1, background: "#fff3cd" }}>
              <h3>🕒 Pending</h3>
              <h1>{pending}</h1>
            </div>

            <div style={{ ...card, flex: 1, background: "#f8d7da" }}>
              <h3>⚠️ Late</h3>
              <h1>{late}</h1>
            </div>
          </div>

          {/* PROGRESS */}
          <div style={{
            height: "25px",
            background: "#ccc",
            borderRadius: "10px",
            marginTop: "10px",
            overflow: "hidden"
          }}>
            <div style={{
              width: progress + "%",
              height: "100%",
              background: "green",
              transition: "0.5s"
            }} />
          </div>

          <p>{Math.round(progress)}% Completed</p>
        </div>
      )}

      {/* ADD */}
      {page === "add" && (
        <div style={card}>
          <h2>➕ Add Assignment</h2>

          <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} /><br /><br />
          <input placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} /><br /><br />
          <input placeholder="Faculty" value={faculty} onChange={e => setFaculty(e.target.value)} /><br /><br />

          <select value={priority} onChange={e => setPriority(e.target.value)}>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select><br /><br />

          <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} /><br /><br />

          <button style={btn} onClick={addAssignment}>Add</button>
        </div>
      )}

      {/* VIEW */}
      {page === "view" && (
        <div>
          <div style={card}>
            <h2>📋 Assignments</h2>

            <input
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            /><br /><br />

            <select value={filter} onChange={e => setFilter(e.target.value)}>
              <option>All</option>
              {subjects.map((s, i) => (
                <option key={i}>{s}</option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <p style={{ textAlign: "center" }}>No assignments</p>
          ) : (
            filtered.map(a => (
              <div key={a.id} style={card}>
                <h3>{a.title}</h3>
                <p>📘 {a.subject}</p>
                <p>👨‍🏫 {a.faculty}</p>
                <p>⚡ {a.priority}</p>
                <p>📅 {a.dueDate}</p>
                <p>Status: <b>{checkStatus(a)}</b></p>

                <button style={btn} onClick={() => updateStatus(a.id, "Submitted")}>✔</button>
                <button style={btn} onClick={() => updateStatus(a.id, "Pending")}>⏳</button>
                <button style={btn} onClick={() => deleteAssignment(a.id)}>🗑️</button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}