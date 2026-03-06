import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MdSearch, MdBadge } from "react-icons/md";

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#eaeaea",
    padding: "2rem",
  },
  header: {
    backgroundColor: "#404e7c",
    color: "#fff",
    padding: "1.5rem",
    borderRadius: "1rem",
    marginBottom: "1.5rem",
    textAlign: "center",
  },
  title: {
    fontSize: "1.5rem",
    marginBottom: "0.5rem",
  },
  subtitle: {
    fontSize: "0.9rem",
    opacity: 0.8,
  },
  searchContainer: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: "0.5rem",
    padding: "0.75rem 1rem",
    marginBottom: "1.5rem",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  searchIcon: {
    color: "#666",
    marginRight: "0.75rem",
    fontSize: "1.2rem",
  },
  searchInput: {
    flex: 1,
    border: "none",
    outline: "none",
    fontSize: "1rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "1rem",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "1rem",
    padding: "1.25rem",
    display: "flex",
    alignItems: "center",
    textDecoration: "none",
    color: "inherit",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  cardHover: {
    transform: "translateY(-2px)",
    boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
  },
  photo: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    marginRight: "1rem",
    objectFit: "cover",
  },
  info: {
    flex: 1,
  },
  name: {
    fontWeight: "bold",
    fontSize: "1.1rem",
    color: "#333",
    marginBottom: "0.25rem",
  },
  position: {
    fontSize: "0.9rem",
    color: "#666",
  },
  department: {
    fontSize: "0.8rem",
    color: "#227c9d",
    marginTop: "0.25rem",
  },
  idBadge: {
    backgroundColor: "#404e7c",
    color: "#fff",
    padding: "0.5rem",
    borderRadius: "0.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  navLinks: {
    display: "flex",
    gap: "1rem",
    justifyContent: "center",
    marginTop: "1rem",
  },
  navLink: {
    color: "#fff",
    textDecoration: "none",
    padding: "0.5rem 1rem",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: "0.5rem",
    fontSize: "0.9rem",
  },
};

const EmployeeDirectory = ({ employees }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [hoveredCard, setHoveredCard] = useState(null);

  // Filter only actual employees (not teams)
  const actualEmployees = employees.filter((emp) => emp.name && emp.name.trim() !== "");

  const filteredEmployees = actualEmployees.filter(
    (emp) =>
      emp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.positionName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Employee Directory</h1>
        <p style={styles.subtitle}>Select your name to view your Digital ID Card</p>
        <div style={styles.navLinks}>
          <Link to="/" style={styles.navLink}>
            View Org Chart
          </Link>
        </div>
      </div>

      <div style={styles.searchContainer}>
        <MdSearch style={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search by name, position, or department..."
          style={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div style={styles.grid}>
        {filteredEmployees.map((emp) => (
          <Link
            key={emp.id}
            to={`/id/${emp.id}`}
            style={{
              ...styles.card,
              ...(hoveredCard === emp.id ? styles.cardHover : {}),
            }}
            onMouseEnter={() => setHoveredCard(emp.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <img
              src={emp.imageUrl}
              alt={emp.name}
              style={styles.photo}
            />
            <div style={styles.info}>
              <div style={styles.name}>{emp.name}</div>
              <div style={styles.position}>{emp.positionName}</div>
              {emp.department && (
                <div style={styles.department}>{emp.department}</div>
              )}
            </div>
            <div style={styles.idBadge}>
              <MdBadge size={24} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default EmployeeDirectory;
