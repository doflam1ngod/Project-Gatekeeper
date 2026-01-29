const Button = ({ type = "button", onClick, children }) => {
  return (
    <button 
      type={type} 
      onClick={onClick}
      style={{
        width: '100%',
        padding: '10px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '1rem',
        marginTop: '10px'
      }}
    >
      {children}
    </button>
  );
};

export default Button;