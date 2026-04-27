import { useState, useEffect } from "react";

function ViewDetails() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.log("Error fetching users", err);
    }
  };

  const deleteUser = async (id) => {
    await fetch(`http://localhost:5000/api/users/${id}`, { method: "DELETE" });
    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={styles.container}>
      <h2>All People</h2>
      {users.length === 0 && <p>No people added yet!</p>}
      {users.map((user) => (
        <div key={user._id} style={styles.card}>
          <div style={styles.info}>
            <h3 style={{ margin: 0 }}>{user.name}</h3>
            <p style={{ margin: 0 }}>Age: {user.age}</p>
            <p style={styles.date}>
              Added: {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>
          <button onClick={() => deleteUser(user._id)} style={styles.deleteBtn}>
            Delete
          </button>
        </div>
      ))}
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
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    marginBottom: "15px",
  },
  info: { display: "flex", flexDirection: "column", gap: "5px" },
  date: { margin: 0, color: "#888", fontSize: "12px" },
  deleteBtn: {
    padding: "8px 15px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default ViewDetails;
