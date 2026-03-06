import React, { useState, useEffect, createContext, useContext } from "react";
import { Routes, Route, Link, useParams, useNavigate } from "react-router-dom";
import { MdSearch, MdBadge, MdPeople, MdClose, MdRefresh } from "react-icons/md";
import OrganizationalChart from "./components/orgChart";
import IDCard from "./components/IDCard";
import EmployeeDirectory from "./components/EmployeeDirectory";
import fetchEmployees from "./utils/fetchSheetData";

// Context to share employee data across components
const EmployeeContext = createContext();

const styles = {
  title: {
    backgroundColor: "#404e7c",
    color: "#fef9ef",
    textAlign: "center",
    padding: "1rem",
    fontSize: "1.5em",
    zIndex: "1",
    margin: 0,
  },
  nav: {
    backgroundColor: "#404e7c",
    padding: "0 1rem 1rem",
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    flexWrap: "wrap",
  },
  navLink: {
    color: "#fef9ef",
    textDecoration: "none",
    padding: "0.5rem 1rem",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: "0.5rem",
    fontSize: "0.9rem",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  searchButton: {
    color: "#fef9ef",
    padding: "0.5rem 1rem",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: "0.5rem",
    fontSize: "0.9rem",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    border: "none",
    cursor: "pointer",
  },
  searchOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.7)",
    zIndex: 1000,
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: "5rem",
  },
  searchModal: {
    backgroundColor: "#fff",
    borderRadius: "1rem",
    width: "90%",
    maxWidth: "500px",
    maxHeight: "70vh",
    overflow: "hidden",
    boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
  },
  searchHeader: {
    display: "flex",
    alignItems: "center",
    padding: "1rem",
    borderBottom: "1px solid #eee",
    gap: "0.75rem",
  },
  searchInput: {
    flex: 1,
    border: "none",
    outline: "none",
    fontSize: "1rem",
    padding: "0.5rem",
  },
  searchClose: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "0.5rem",
    color: "#666",
  },
  searchResults: {
    maxHeight: "calc(70vh - 70px)",
    overflowY: "auto",
  },
  searchResultItem: {
    display: "flex",
    alignItems: "center",
    padding: "1rem",
    borderBottom: "1px solid #eee",
    cursor: "pointer",
    textDecoration: "none",
    color: "inherit",
  },
  searchResultPhoto: {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    marginRight: "1rem",
    objectFit: "cover",
  },
  searchResultInfo: {
    flex: 1,
  },
  searchResultName: {
    fontWeight: "bold",
    fontSize: "1rem",
    color: "#333",
  },
  searchResultPosition: {
    fontSize: "0.85rem",
    color: "#666",
  },
  noResults: {
    padding: "2rem",
    textAlign: "center",
    color: "#666",
  },
};

// Wrapper component to get URL params
const IDCardPage = () => {
  const { employeeId } = useParams();
  const { employees } = useContext(EmployeeContext);
  const employee = employees.find((emp) => emp.id === employeeId);
  // Use full URL including hash for GitHub Pages
  const baseUrl = window.location.origin + window.location.pathname;

  return (
    <IDCard
      employee={employee}
      employees={employees}
      baseUrl={baseUrl}
    />
  );
};

const OrgChartPage = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const { employees, refreshData } = useContext(EmployeeContext);

  // Get saved employee ID from localStorage
  const myEmployeeId = localStorage.getItem("myEmployeeId");

  // Filter employees for search (exclude team nodes)
  const filteredEmployees = employees
    .filter((emp) => emp.name && emp.name.trim() !== "")
    .filter(
      (emp) =>
        emp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.positionName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.functionalTeam?.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const handleResultClick = (empId) => {
    setShowSearch(false);
    setSearchTerm("");
    navigate(`/id/${empId}`);
  };

  return (
    <>
      <h1 style={styles.title}>Organization Chart</h1>
      <nav style={styles.nav}>
        {myEmployeeId && (
          <Link to={`/id/${myEmployeeId}`} style={styles.navLink}>
            <MdBadge size={18} />
            My ID Card
          </Link>
        )}
        <Link to="/directory" style={styles.navLink}>
          <MdPeople size={18} />
          Directory
        </Link>
        <button style={styles.searchButton} onClick={() => setShowSearch(true)}>
          <MdSearch size={18} />
          Search
        </button>
        <button style={styles.searchButton} onClick={refreshData}>
          <MdRefresh size={18} />
          Refresh
        </button>
      </nav>
      <OrganizationalChart data={employees} />

      {/* Search Modal */}
      {showSearch && (
        <div style={styles.searchOverlay} onClick={() => setShowSearch(false)}>
          <div style={styles.searchModal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.searchHeader}>
              <MdSearch size={24} color="#666" />
              <input
                type="text"
                placeholder="Search by name, position, department..."
                style={styles.searchInput}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
              <button style={styles.searchClose} onClick={() => setShowSearch(false)}>
                <MdClose size={24} />
              </button>
            </div>
            <div style={styles.searchResults}>
              {searchTerm.length > 0 ? (
                filteredEmployees.length > 0 ? (
                  filteredEmployees.map((emp) => (
                    <div
                      key={emp.id}
                      style={styles.searchResultItem}
                      onClick={() => handleResultClick(emp.id)}
                    >
                      <img
                        src={emp.imageUrl}
                        alt={emp.name}
                        style={styles.searchResultPhoto}
                      />
                      <div style={styles.searchResultInfo}>
                        <div style={styles.searchResultName}>{emp.name}</div>
                        <div style={styles.searchResultPosition}>
                          {emp.positionName}
                          {emp.department && ` • ${emp.department}`}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div style={styles.noResults}>No employees found</div>
                )
              ) : (
                <div style={styles.noResults}>Start typing to search...</div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const loadingStyles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#eaeaea",
  },
  text: {
    fontSize: "1.2rem",
    color: "#404e7c",
  },
};

const EmployeeDirectoryWrapper = () => {
  const { employees } = useContext(EmployeeContext);
  return <EmployeeDirectory employees={employees} />;
};

const App = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    console.log("Starting data load...");
    setLoading(true);
    const data = await fetchEmployees();
    console.log("Data loaded:", data);
    setEmployees(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <div style={loadingStyles.container}>
        <div style={loadingStyles.text}>Loading organization data...</div>
      </div>
    );
  }

  if (employees.length === 0) {
    return (
      <div style={loadingStyles.container}>
        <div style={loadingStyles.text}>No data found. Check console for errors.</div>
      </div>
    );
  }

  return (
    <EmployeeContext.Provider value={{ employees, refreshData: loadData }}>
      <Routes>
        <Route path="/" element={<OrgChartPage />} />
        <Route path="/directory" element={<EmployeeDirectoryWrapper />} />
        <Route path="/id/:employeeId" element={<IDCardPage />} />
      </Routes>
    </EmployeeContext.Provider>
  );
};

export default App;
