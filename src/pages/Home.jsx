import React, { useState, useEffect } from 'react';
import PropertyCard from '../components/property/PropertyCard';

function Home({ properties }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [cities, setCities] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const propertiesPerPage = 9;

  // Fetch Cities from GeoDB API
  useEffect(() => {
    fetch('http://geodb-free-service.wirefreethought.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: "{ cities(first: 5) { edges { node { name } } } }" })
    })
    .then(res => res.json())
    .then(data => {
      if (data.data && data.data.cities && data.data.cities.edges) {
        setCities(data.data.cities.edges.map(e => e.node.name));
      }
    })
    .catch(err => console.error("GeoDB Error:", err));
  }, []);

  // Filtering logic
  const filteredProperties = properties.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "All" || item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  // Pagination logic
  const indexOfLastProperty = currentPage * propertiesPerPage;
  const indexOfFirstProperty = indexOfLastProperty - propertiesPerPage;
  const currentProperties = filteredProperties.slice(indexOfFirstProperty, indexOfLastProperty);
  const totalPages = Math.ceil(filteredProperties.length / propertiesPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  // Reset to page 1 when searching or filtering
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleTypeChange = (e) => {
    setTypeFilter(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div>
      <h1>Our Properties</h1>
      
      <div className="search-section">
        <h2>Find Your Next Home</h2>
        <div className="filter-grid">
          <input 
            type="text" 
            placeholder="Search by title or city..." 
            value={searchTerm}
            onChange={handleSearchChange}
          />
          
          <select value={typeFilter} onChange={handleTypeChange}>
            <option value="All">All Types</option>
            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa</option>
            <option value="Cabin">Cabin</option>
            <option value="Townhouse">Townhouse</option>
          </select>
        </div>

        <div style={{ marginTop: '15px', fontSize: '14px', opacity: 0.8 }}>
          Trending Locations: {cities.length > 0 ? cities.join(", ") : "Loading..."}
        </div>
      </div>

      <div className="property-list">
        {currentProperties.length > 0 ? (
          currentProperties.map(p => <PropertyCard key={p.id} property={p} />)
        ) : (
          <p>No properties found.</p>
        )}
      </div>

      {/* Pagination Buttons */}
      <div className="pagination">
        <button 
          onClick={handlePrev} 
          disabled={currentPage === 1}
          className="page-btn"
        >
          ← Previous
        </button>
        
        <span style={{ fontWeight: 'bold' }}>
          Page {currentPage} of {totalPages}
        </span>

        <button 
          onClick={handleNext} 
          disabled={currentPage === totalPages}
          className="page-btn"
        >
          Next Page →
        </button>
      </div>
    </div>
  );
}

export default Home;
