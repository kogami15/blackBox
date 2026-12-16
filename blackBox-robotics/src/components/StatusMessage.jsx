function StatusMessage({ type = 'loading', children }) {
  const label = type === 'error' ? 'ARCHIVE ERROR' : type === 'empty' ? 'NO MATCHING RECORDS' : 'RETRIEVING RECORDS';
  return (
    <div className={`status-message status-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <span className="status-symbol">{type === 'error' ? '!' : type === 'empty' ? '∅' : '···'}</span>
      <div><small>{label}</small><p>{children}</p></div>
    </div>
  );
}

export default StatusMessage;