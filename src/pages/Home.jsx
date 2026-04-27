import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [form, setForm] = useState({ name: "", age: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setMessage("✅ Person added successfully!");
        setForm({ name: "", age: "" });
        setTimeout(() => {
          navigate("/details");
        }, 1000);
      }
    } catch (err) {
      setMessage("❌ Error adding person");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Add Person</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          placeholder="Enter Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          style={styles.input}
          placeholder="Enter Age"
          type="number"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
          required
        />
        <button style={styles.button} type="submit">
          Add Person
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "0 auto",
    padding: "30px",
    fontFamily: "Arial",
  },
  form: { display: "flex", flexDirection: "column" },
  input: {
    marginBottom: "10px",
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    backgroundColor: "#333",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "5px",
    border: "none",
  },
};

export default Home;
