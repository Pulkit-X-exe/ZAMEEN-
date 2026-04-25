import React from 'react';

function Dashboard({ properties }) {
  const totalCount = properties.length;
  

  const totalPrice = properties.reduce((sum, p) => sum + Number(p.price), 0);
  const avgPrice = totalCount > 0 ? (totalPrice / totalCount).toFixed(0) : 0;

  
  const apartmentCount = properties.filter(p => p.type === "Apartment").length;
  const villaCount = properties.filter(p => p.type === "Villa").length;
  const cabinCount = properties.filter(p => p.type === "Cabin").length;

  return (
    <div>
      <h1>Admin Dashboard</h1>
      
      <div className="stats">
        <div className="stat-box">
          <h3>Total Properties</h3>
          <p style={{ fontSize: '30px', fontWeight: 'bold' }}>{totalCount}</p>
        </div>
        <div className="stat-box">
          <h3>Portfolio Value</h3>
          <p style={{ fontSize: '30px', fontWeight: 'bold' }}>₹{totalPrice.toLocaleString('en-IN')}</p>
        </div>
      </div>

      <div className="stat-box" style={{ marginTop: '20px', textAlign: 'left' }}>
        <h3>Property Type Distribution</h3>
        <div style={{ marginTop: '20px' }}>
          <p>Apartments ({apartmentCount})</p>
          <div style={{ background: '#007bff', height: '20px', width: `${(apartmentCount / totalCount) * 100}%`, borderRadius: '4px' }}></div>
          
          <p style={{ marginTop: '15px' }}>Villas ({villaCount})</p>
          <div style={{ background: '#28a745', height: '20px', width: `${(villaCount / totalCount) * 100}%`, borderRadius: '4px' }}></div>
          
          <p style={{ marginTop: '15px' }}>Cabins ({cabinCount})</p>
          <div style={{ background: '#ffc107', height: '20px', width: `${(cabinCount / totalCount) * 100}%`, borderRadius: '4px' }}></div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
