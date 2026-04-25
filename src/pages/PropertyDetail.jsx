import { useParams, Link } from 'react-router-dom';

function PropertyDetail({ properties }) {
  const { id } = useParams();
  
  const property = properties.find(p => p.id === id);

  if (!property) {
    return <h2>Property not found! <Link to="/">Go Back</Link></h2>;
  }

  return (
      <div>
          <h1>{property.title}</h1>
          <p><strong>Location:</strong> {property.location}</p>
          <p><strong>Type:</strong> {property.type}</p>
          <p style={{ color: '#28a745', fontSize: '24px', fontWeight: 'bold' }}>Price: ₹{property.price.toLocaleString('en-IN')}</p>
          <p><strong>Description:</strong> {property.description}</p>
          
          <div style={{ marginTop: '20px' }}>
            <p><strong>Details:</strong></p>
            <ul>
              <li>Bedrooms: {property.bedrooms}</li>
              <li>Bathrooms: {property.bathrooms}</li>
              <li>Area: {property.area} sqft</li>
            </ul>
          </div>
      </div>
  );
}

export default PropertyDetail;
