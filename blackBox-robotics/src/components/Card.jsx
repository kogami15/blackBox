// A small wrapper that demonstrates the React children prop.
function Card({ children, className = '' }) {
  return <div className={`panel-card ${className}`}>{children}</div>;
}

export default Card;