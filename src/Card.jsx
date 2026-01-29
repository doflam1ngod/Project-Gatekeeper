const Card = ({ children }) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '2rem',
      maxWidth: '400px',
      margin: '2rem auto',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      {children}
    </div>
  );
};

export default Card;