import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { MdExpandMore, MdExpandLess, MdSchool, MdAccountTree, MdPeople } from "react-icons/md";

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#eaeaea",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "2rem",
  },
  card: {
    width: "100%",
    maxWidth: "400px",
    backgroundColor: "#fff",
    borderRadius: "1.5rem",
    boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
    overflow: "hidden",
  },
  header: {
    backgroundColor: "#404e7c",
    padding: "2rem",
    textAlign: "center",
    color: "#fff",
  },
  companyName: {
    fontSize: "0.9rem",
    letterSpacing: "2px",
    marginBottom: "1rem",
    opacity: 0.9,
  },
  photoContainer: {
    width: "120px",
    height: "120px",
    margin: "0 auto 1rem",
    borderRadius: "50%",
    border: "4px solid #fff",
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  photo: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  name: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "0.5rem",
  },
  position: {
    fontSize: "1.1rem",
    opacity: 0.9,
  },
  headerInfo: {
    marginTop: "0.5rem",
    fontSize: "0.9rem",
    opacity: 0.85,
  },
  qrSection: {
    textAlign: "center",
    padding: "2rem",
    backgroundColor: "#fff",
  },
  qrLabel: {
    fontSize: "0.85rem",
    color: "#666",
    marginBottom: "1rem",
  },
  hierarchyButton: {
    width: "100%",
    padding: "1rem",
    backgroundColor: "#227c9d",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    fontSize: "1rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
  },
  hierarchySection: {
    padding: "1rem",
    backgroundColor: "#f9f9f9",
  },
  hierarchyTitle: {
    fontSize: "0.85rem",
    color: "#666",
    marginBottom: "0.75rem",
    fontWeight: "bold",
  },
  managerCard: {
    display: "flex",
    alignItems: "center",
    padding: "0.75rem",
    backgroundColor: "#fff",
    borderRadius: "0.5rem",
    marginBottom: "0.5rem",
    border: "1px solid #ddd",
  },
  managerPhoto: {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    marginRight: "0.75rem",
    objectFit: "cover",
  },
  managerInfo: {
    flex: 1,
  },
  managerName: {
    fontWeight: "bold",
    fontSize: "0.95rem",
    color: "#333",
  },
  managerPosition: {
    fontSize: "0.8rem",
    color: "#666",
  },
  reportsList: {
    maxHeight: "300px",
    overflowY: "auto",
  },
  noData: {
    textAlign: "center",
    padding: "2rem",
    color: "#666",
  },
  trainingsButton: {
    width: "100%",
    padding: "1rem",
    backgroundColor: "#ffcb77",
    color: "#333",
    border: "none",
    cursor: "pointer",
    fontSize: "1rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
  },
  trainingsSection: {
    padding: "1rem",
    backgroundColor: "#fffbf0",
  },
  trainingsList: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  trainingItem: {
    display: "flex",
    alignItems: "center",
    padding: "0.75rem",
    backgroundColor: "#f0f7f4",
    borderRadius: "0.5rem",
    borderLeft: "4px solid #227c9d",
  },
  trainingName: {
    flex: 1,
    fontSize: "0.9rem",
    color: "#333",
  },
  trainingDate: {
    fontSize: "0.75rem",
    color: "#666",
  },
  noTrainings: {
    textAlign: "center",
    color: "#999",
    fontSize: "0.85rem",
    padding: "1rem",
  },
  navSection: {
    display: "flex",
    gap: "0.5rem",
    padding: "1rem",
    backgroundColor: "#404e7c",
  },
  navLink: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    padding: "0.75rem",
    backgroundColor: "rgba(255,255,255,0.15)",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "0.5rem",
    fontSize: "0.85rem",
    transition: "background-color 0.2s",
  },
};

const IDCard = ({ employee, employees, baseUrl }) => {
  const [showHierarchy, setShowHierarchy] = useState(false);
  const [showTrainings, setShowTrainings] = useState(false);

  // Store the current employee ID in localStorage for "Back to My ID" feature
  useEffect(() => {
    if (employee) {
      localStorage.setItem("myEmployeeId", employee.id);
    }
  }, [employee]);

  if (!employee) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.noData}>Employee not found</div>
        </div>
      </div>
    );
  }

  // Get direct manager
  const manager = employees.find((emp) => emp.id === employee.parentId);

  // Get all reports (recursive)
  const getAllReports = (empId) => {
    const directReports = employees.filter((emp) => emp.parentId === empId);
    let allReports = [...directReports];
    directReports.forEach((report) => {
      allReports = [...allReports, ...getAllReports(report.id)];
    });
    return allReports;
  };

  const reports = getAllReports(employee.id);
  const cardUrl = `${baseUrl}#/id/${employee.id}`;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.companyName}>COMPANY NAME</div>
          <div style={styles.photoContainer}>
            <img
              src={employee.imageUrl}
              alt={employee.name}
              style={styles.photo}
            />
          </div>
          <div style={styles.name}>{employee.name}</div>
          <div style={styles.position}>{employee.positionName}</div>
          {employee.functionalTeam && (
            <div style={styles.headerInfo}>{employee.functionalTeam}</div>
          )}
          {employee.location && (
            <div style={styles.headerInfo}>{employee.location}</div>
          )}
        </div>

        {/* QR Code Section */}
        <div style={styles.qrSection}>
          <div style={styles.qrLabel}>Scan to view digital ID</div>
          <QRCodeSVG value={cardUrl} size={120} />
        </div>

        {/* Hierarchy Toggle */}
        <button
          style={styles.hierarchyButton}
          onClick={() => setShowHierarchy(!showHierarchy)}
        >
          {showHierarchy ? "Hide" : "View"} Hierarchy
          {showHierarchy ? <MdExpandLess /> : <MdExpandMore />}
        </button>

        {/* Hierarchy Section */}
        {showHierarchy && (
          <div style={styles.hierarchySection}>
            {/* Manager */}
            {manager && (
              <>
                <div style={styles.hierarchyTitle}>REPORTS TO</div>
                <div style={styles.managerCard}>
                  <img
                    src={manager.imageUrl}
                    alt={manager.name}
                    style={styles.managerPhoto}
                  />
                  <div style={styles.managerInfo}>
                    <div style={styles.managerName}>{manager.name}</div>
                    <div style={styles.managerPosition}>{manager.positionName}</div>
                  </div>
                </div>
              </>
            )}

            {/* Reports */}
            {reports.length > 0 && (
              <>
                <div style={{ ...styles.hierarchyTitle, marginTop: "1rem" }}>
                  TEAM ({reports.length})
                </div>
                <div style={styles.reportsList}>
                  {reports.map((report) => (
                    <div key={report.id} style={styles.managerCard}>
                      <img
                        src={report.imageUrl || "https://via.placeholder.com/45"}
                        alt={report.name || report.team}
                        style={styles.managerPhoto}
                      />
                      <div style={styles.managerInfo}>
                        <div style={styles.managerName}>
                          {report.name || report.team}
                        </div>
                        <div style={styles.managerPosition}>
                          {report.positionName || "Team"}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {!manager && reports.length === 0 && (
              <div style={{ textAlign: "center", color: "#666", padding: "1rem" }}>
                No hierarchy data available
              </div>
            )}
          </div>
        )}

        {/* Trainings Toggle */}
        <button
          style={styles.trainingsButton}
          onClick={() => setShowTrainings(!showTrainings)}
        >
          <MdSchool size={20} />
          {showTrainings ? "Hide" : "View"} Trainings
          {employee.trainings && employee.trainings.length > 0 && ` (${employee.trainings.length})`}
          {showTrainings ? <MdExpandLess /> : <MdExpandMore />}
        </button>

        {/* Trainings Section */}
        {showTrainings && (
          <div style={styles.trainingsSection}>
            {employee.trainings && employee.trainings.length > 0 ? (
              <div style={styles.trainingsList}>
                {employee.trainings.map((training, index) => (
                  <div key={index} style={styles.trainingItem}>
                    <span style={styles.trainingName}>{training.name}</span>
                    <span style={styles.trainingDate}>{training.date}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div style={styles.noTrainings}>No trainings recorded</div>
            )}
          </div>
        )}

        {/* Navigation */}
        <div style={styles.navSection}>
          <Link to="/" style={styles.navLink}>
            <MdAccountTree size={18} />
            Org Chart
          </Link>
          <Link to="/directory" style={styles.navLink}>
            <MdPeople size={18} />
            Directory
          </Link>
        </div>
      </div>
    </div>
  );
};

export default IDCard;
