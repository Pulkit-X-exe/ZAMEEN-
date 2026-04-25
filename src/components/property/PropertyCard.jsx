import { Link } from 'react-router-dom';

function PropertyCard({ property }) {
  return (
    <div className="property-card">
      <img src={property.image} alt={property.title} />
      <div className="property-info">
        <h3>{property.title}</h3>
        <div className="property-meta">
          📍 {property.location} • 🏠 {property.type}
        </div>
        <p className="property-price">₹{property.price.toLocaleString('en-IN')}</p>
        <Link to={`/property/${property.id}`} className="view-btn">View Details</Link>
      </div>
    </div>
  );
}

export default PropertyCard;
