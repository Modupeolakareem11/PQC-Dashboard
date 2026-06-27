function SystemHealth() {
  const systems = [
    {
      name: "API Gateway",
      status: "Healthy",
      color: "#2ecc71",
    },
    {
      name: "Database",
      status: "Healthy",
      color: "#2ecc71",
    },
    {
      name: "Firewall",
      status: "Protected",
      color: "#2ecc71",
    },
    {
      name: "PKI Server",
      status: "Healthy",
      color: "#2ecc71",
    },
    {
      name: "SIEM",
      status: "Connected",
      color: "#f1c40f",
    },
    {
      name: "Backup Server",
      status: "Online",
      color: "#2ecc71",
    },
  ];

  return (
    <div className="panel system-health">
      <h3>System Health</h3>

      {systems.map((system, index) => (
        <div className="health-row" key={index}>
          <div className="health-left">
            <span
              className="health-dot"
              style={{ background: system.color }}
            ></span>

            <span>{system.name}</span>
          </div>

          <span className="health-status">
            {system.status}
          </span>
        </div>
      ))}
    </div>
  );
}

export default SystemHealth;