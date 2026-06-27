function StatCard({ title, value, change, icon, type }) {
  return (
    
    <div className={`stat-card ${type}`}>
      <div className="stat-top">
        <div className="stat-icon">{icon}</div>
        <div className="stat-badge">{change}</div>
      </div>

      <div className="stat-body">
        <h3>{value}</h3>
        <p>{title}</p>
      </div>
    </div>
    
  );
}

export default StatCard;