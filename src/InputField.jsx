const InputField = ({ label, type, value, onChange, error }) => {
  // distinct style if error is present
  const borderStyle = error ? '2px solid red' : '1px solid #ccc';

  return (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        style={{
          width: '100%',
          padding: '8px',
          borderRadius: '4px',
          border: borderStyle, // Dynamic styling applied here
          outline: 'none'
        }}
      />
      {error && <small style={{ color: 'red' }}>{error}</small>}
    </div>
  );
};

export default InputField;