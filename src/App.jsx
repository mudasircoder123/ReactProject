import React, { useState, useEffect, useMemo } from "react";

// Mock company data
const mockCompanies = [
  {
    id: 1,
    name: "TechCorp Solutions",
    industry: "Technology",
    location: "San Francisco, USA",
    employees: 250,
    founded: 2015,
    revenue: "$50M",
  },
  {
    id: 2,
    name: "Green Energy Inc",
    industry: "Energy",
    location: "Berlin, Germany",
    employees: 180,
    founded: 2018,
    revenue: "$35M",
  },
  {
    id: 3,
    name: "FinanceHub",
    industry: "Finance",
    location: "London, UK",
    employees: 450,
    founded: 2010,
    revenue: "$120M",
  },
  {
    id: 4,
    name: "HealthPlus Medical",
    industry: "Healthcare",
    location: "New York, USA",
    employees: 320,
    founded: 2012,
    revenue: "$80M",
  },
  {
    id: 5,
    name: "EduLearn Platform",
    industry: "Education",
    location: "Toronto, Canada",
    employees: 150,
    founded: 2019,
    revenue: "$25M",
  },
  {
    id: 6,
    name: "RetailMart Global",
    industry: "Retail",
    location: "Tokyo, Japan",
    employees: 560,
    founded: 2005,
    revenue: "$200M",
  },
  {
    id: 7,
    name: "AutoDrive Systems",
    industry: "Automotive",
    location: "Munich, Germany",
    employees: 400,
    founded: 2016,
    revenue: "$90M",
  },
  {
    id: 8,
    name: "CloudNet Services",
    industry: "Technology",
    location: "Seattle, USA",
    employees: 280,
    founded: 2017,
    revenue: "$65M",
  },
  {
    id: 9,
    name: "BioTech Innovations",
    industry: "Healthcare",
    location: "Boston, USA",
    employees: 200,
    founded: 2014,
    revenue: "$45M",
  },
  {
    id: 10,
    name: "FoodHub Delivery",
    industry: "Food & Beverage",
    location: "Paris, France",
    employees: 350,
    founded: 2019,
    revenue: "$55M",
  },
  {
    id: 11,
    name: "MediaStream Co",
    industry: "Entertainment",
    location: "Los Angeles, USA",
    employees: 220,
    founded: 2016,
    revenue: "$70M",
  },
  {
    id: 12,
    name: "SolarPower Ltd",
    industry: "Energy",
    location: "Sydney, Australia",
    employees: 190,
    founded: 2018,
    revenue: "$40M",
  },
  {
    id: 13,
    name: "TravelEase Agency",
    industry: "Travel & Tourism",
    location: "Dubai, UAE",
    employees: 130,
    founded: 2017,
    revenue: "$30M",
  },
  {
    id: 14,
    name: "SecureBank Corp",
    industry: "Finance",
    location: "Singapore",
    employees: 480,
    founded: 2008,
    revenue: "$150M",
  },
  {
    id: 15,
    name: "FashionTrend Store",
    industry: "Retail",
    location: "Milan, Italy",
    employees: 270,
    founded: 2015,
    revenue: "$60M",
  },
];

// Simulate API call
const fetchCompanies = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockCompanies);
    }, 800);
  });
};

function App() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState("table");

  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");

  // Sort state
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Fetch companies on mount
  useEffect(() => {
    const loadCompanies = async () => {
      try {
        setLoading(true);
        const data = await fetchCompanies();
        setCompanies(data);
        setError(null);
      } catch (err) {
        setError("Failed to load companies. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadCompanies();
  }, []);

  // Get unique industries and locations for filters
  const industries = useMemo(() => {
    return [...new Set(companies.map((c) => c.industry))].sort();
  }, [companies]);

  const locations = useMemo(() => {
    return [...new Set(companies.map((c) => c.location))].sort();
  }, [companies]);

  // Filter and sort companies
  const filteredAndSortedCompanies = useMemo(() => {
    let result = [...companies];

    // Apply filters
    if (searchTerm) {
      result = result.filter((company) =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedIndustry) {
      result = result.filter(
        (company) => company.industry === selectedIndustry
      );
    }

    if (selectedLocation) {
      result = result.filter(
        (company) => company.location === selectedLocation
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];

      if (sortBy === "employees" || sortBy === "founded") {
        aVal = Number(aVal);
        bVal = Number(bVal);
      } else {
        aVal = String(aVal).toLowerCase();
        bVal = String(bVal).toLowerCase();
      }

      if (sortOrder === "asc") {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    return result;
  }, [
    companies,
    searchTerm,
    selectedIndustry,
    selectedLocation,
    sortBy,
    sortOrder,
  ]);

  // Pagination
  const totalPages = Math.ceil(
    filteredAndSortedCompanies.length / itemsPerPage
  );
  const paginatedCompanies = filteredAndSortedCompanies.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedIndustry, selectedLocation]);

  const handleReset = () => {
    setSearchTerm("");
    setSelectedIndustry("");
    setSelectedLocation("");
    setSortBy("name");
    setSortOrder("asc");
    setCurrentPage(1);
  };

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loader}>
          <div style={styles.spinner}></div>
          <p style={styles.loadingText}>Loading companies...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>
          <h2>⚠️ Error</h2>
          <p>{error}</p>
          <button
            style={styles.button}
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>🏢 Companies Directory</h1>
        <p style={styles.subtitle}>
          Explore and filter through our company database
        </p>
      </header>

      <div style={styles.controls}>
        <div style={styles.filterSection}>
          <div style={styles.filterGroup}>
            <label style={styles.label}>Search by Name</label>
            <input
              type="text"
              placeholder="Search companies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.filterGroup}>
            <label style={styles.label}>Industry</label>
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              style={styles.select}
            >
              <option value="">All Industries</option>
              {industries.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.filterGroup}>
            <label style={styles.label}>Location</label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              style={styles.select}
            >
              <option value="">All Locations</option>
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={styles.actionRow}>
          <div style={styles.sortSection}>
            <label style={styles.label}>Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={styles.select}
            >
              <option value="name">Name</option>
              <option value="industry">Industry</option>
              <option value="location">Location</option>
              <option value="employees">Employees</option>
              <option value="founded">Founded Year</option>
            </select>
            <button style={styles.sortButton} onClick={toggleSortOrder}>
              {sortOrder === "asc" ? "↑" : "↓"}
            </button>
          </div>

          <div style={styles.viewToggle}>
            <button
              style={{
                ...styles.toggleButton,
                ...(viewMode === "table" ? styles.activeToggle : {}),
              }}
              onClick={() => setViewMode("table")}
            >
              Table
            </button>
            <button
              style={{
                ...styles.toggleButton,
                ...(viewMode === "card" ? styles.activeToggle : {}),
              }}
              onClick={() => setViewMode("card")}
            >
              Cards
            </button>
          </div>

          <button style={styles.resetButton} onClick={handleReset}>
            Reset Filters
          </button>
        </div>
      </div>

      <div style={styles.resultsInfo}>
        Showing {paginatedCompanies.length} of{" "}
        {filteredAndSortedCompanies.length} companies
      </div>

      {filteredAndSortedCompanies.length === 0 ? (
        <div style={styles.noResults}>
          <h3>No companies found</h3>
          <p>Try adjusting your filters</p>
        </div>
      ) : (
        <>
          {viewMode === "table" ? (
            <div style={styles.tableContainer}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Company Name</th>
                    <th style={styles.th}>Industry</th>
                    <th style={styles.th}>Location</th>
                    <th style={styles.th}>Employees</th>
                    <th style={styles.th}>Founded</th>
                    <th style={styles.th}>Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedCompanies.map((company) => (
                    <tr key={company.id} style={styles.tr}>
                      <td style={styles.td}>
                        <strong>{company.name}</strong>
                      </td>
                      <td style={styles.td}>
                        <span style={styles.badge}>{company.industry}</span>
                      </td>
                      <td style={styles.td}>{company.location}</td>
                      <td style={styles.td}>{company.employees}</td>
                      <td style={styles.td}>{company.founded}</td>
                      <td style={styles.td}>
                        <strong>{company.revenue}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={styles.cardGrid}>
              {paginatedCompanies.map((company) => (
                <div key={company.id} style={styles.card}>
                  <div style={styles.cardHeader}>
                    <h3 style={styles.cardTitle}>{company.name}</h3>
                    <span style={styles.badge}>{company.industry}</span>
                  </div>
                  <div style={styles.cardBody}>
                    <div style={styles.cardRow}>
                      <span style={styles.cardLabel}>📍 Location:</span>
                      <span>{company.location}</span>
                    </div>
                    <div style={styles.cardRow}>
                      <span style={styles.cardLabel}>👥 Employees:</span>
                      <span>{company.employees}</span>
                    </div>
                    <div style={styles.cardRow}>
                      <span style={styles.cardLabel}>📅 Founded:</span>
                      <span>{company.founded}</span>
                    </div>
                    <div style={styles.cardRow}>
                      <span style={styles.cardLabel}>💰 Revenue:</span>
                      <span>
                        <strong>{company.revenue}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div style={styles.pagination}>
              <button
                style={{
                  ...styles.pageButton,
                  ...(currentPage === 1 ? styles.disabledButton : {}),
                }}
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </button>

              <div style={styles.pageNumbers}>
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i + 1}
                    style={{
                      ...styles.pageNumber,
                      ...(currentPage === i + 1 ? styles.activePage : {}),
                    }}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <button
                style={{
                  ...styles.pageButton,
                  ...(currentPage === totalPages ? styles.disabledButton : {}),
                }}
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      <footer style={styles.footer}>
        <p>Built with React.js | Companies Directory © 2025</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f5f7fa",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  header: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    padding: "40px 20px",
    textAlign: "center",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  },
  title: {
    margin: "0 0 10px 0",
    fontSize: "36px",
    fontWeight: "700",
  },
  subtitle: {
    margin: 0,
    fontSize: "16px",
    opacity: 0.9,
  },
  controls: {
    maxWidth: "1200px",
    margin: "30px auto",
    padding: "0 20px",
  },
  filterSection: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginBottom: "20px",
  },
  filterGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
  },
  input: {
    padding: "12px 16px",
    border: "2px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "14px",
    transition: "all 0.2s",
    outline: "none",
  },
  select: {
    padding: "12px 16px",
    border: "2px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "14px",
    backgroundColor: "white",
    cursor: "pointer",
    outline: "none",
  },
  actionRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    alignItems: "flex-end",
  },
  sortSection: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    flex: "1",
    minWidth: "200px",
  },
  sortButton: {
    padding: "12px 20px",
    backgroundColor: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "18px",
    fontWeight: "bold",
    marginTop: "8px",
  },
  viewToggle: {
    display: "flex",
    gap: "0",
    border: "2px solid #e5e7eb",
    borderRadius: "8px",
    overflow: "hidden",
  },
  toggleButton: {
    padding: "12px 24px",
    border: "none",
    backgroundColor: "white",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    transition: "all 0.2s",
  },
  activeToggle: {
    backgroundColor: "#667eea",
    color: "white",
  },
  resetButton: {
    padding: "12px 24px",
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    transition: "all 0.2s",
  },
  resultsInfo: {
    maxWidth: "1200px",
    margin: "0 auto 20px",
    padding: "0 20px",
    fontSize: "14px",
    color: "#6b7280",
    fontWeight: "600",
  },
  tableContainer: {
    maxWidth: "1200px",
    margin: "0 auto 30px",
    padding: "0 20px",
    overflowX: "auto",
  },
  table: {
    width: "100%",
    backgroundColor: "white",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    borderCollapse: "collapse",
  },
  th: {
    padding: "16px",
    textAlign: "left",
    backgroundColor: "#f9fafb",
    fontWeight: "600",
    fontSize: "14px",
    color: "#374151",
    borderBottom: "2px solid #e5e7eb",
  },
  tr: {
    transition: "background-color 0.2s",
  },
  td: {
    padding: "16px",
    borderBottom: "1px solid #e5e7eb",
    fontSize: "14px",
    color: "#4b5563",
  },
  badge: {
    display: "inline-block",
    padding: "4px 12px",
    backgroundColor: "#ede9fe",
    color: "#7c3aed",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "600",
  },
  cardGrid: {
    maxWidth: "1200px",
    margin: "0 auto 30px",
    padding: "0 20px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
    gap: "24px",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  cardHeader: {
    marginBottom: "16px",
    paddingBottom: "16px",
    borderBottom: "2px solid #f3f4f6",
  },
  cardTitle: {
    margin: "0 0 8px 0",
    fontSize: "18px",
    fontWeight: "700",
    color: "#1f2937",
  },
  cardBody: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  cardRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "14px",
  },
  cardLabel: {
    fontWeight: "600",
    color: "#6b7280",
  },
  pagination: {
    maxWidth: "1200px",
    margin: "30px auto",
    padding: "0 20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "12px",
  },
  pageButton: {
    padding: "10px 20px",
    backgroundColor: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    transition: "all 0.2s",
  },
  disabledButton: {
    backgroundColor: "#d1d5db",
    cursor: "not-allowed",
    opacity: 0.6,
  },
  pageNumbers: {
    display: "flex",
    gap: "8px",
  },
  pageNumber: {
    padding: "10px 16px",
    backgroundColor: "white",
    border: "2px solid #e5e7eb",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
    transition: "all 0.2s",
  },
  activePage: {
    backgroundColor: "#667eea",
    color: "white",
    borderColor: "#667eea",
  },
  loader: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    gap: "20px",
  },
  spinner: {
    width: "50px",
    height: "50px",
    border: "4px solid #f3f4f6",
    borderTop: "4px solid #667eea",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
  loadingText: {
    fontSize: "16px",
    color: "#6b7280",
    fontWeight: "600",
  },
  error: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    gap: "20px",
    padding: "20px",
    textAlign: "center",
  },
  button: {
    padding: "12px 32px",
    backgroundColor: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
  },
  noResults: {
    maxWidth: "1200px",
    margin: "60px auto",
    padding: "40px 20px",
    textAlign: "center",
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  footer: {
    textAlign: "center",
    padding: "30px 20px",
    color: "#6b7280",
    fontSize: "14px",
    borderTop: "1px solid #e5e7eb",
    marginTop: "40px",
  },
};

// Add keyframes for spinner animation
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  table tr:hover {
    background-color: #f9fafb;
  }
  
  .card:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
  }
  
  input:focus, select:focus {
    border-color: #667eea;
  }
  
  button:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.15);
  }
`;
document.head.appendChild(styleSheet);

export default App;
