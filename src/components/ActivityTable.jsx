function ActivityTable() {
  const logs = [
    {
      id: "LOG-1001",
      action: "ML-KEM key pair generated",
      asset: "Banking API Gateway",
      status: "Success",
      time: "09:15 AM",
    },
    {
      id: "LOG-1002",
      action: "ECC certificate detected",
      asset: "Customer Portal",
      status: "Warning",
      time: "09:42 AM",
    },
    {
      id: "LOG-1003",
      action: "Migration report exported",
      asset: "Retail Banking Cluster",
      status: "Success",
      time: "10:10 AM",
    },
    {
      id: "LOG-1004",
      action: "Risk assessment escalated",
      asset: "Legacy Payment Node",
      status: "Critical",
      time: "11:03 AM",
    },
    {
      id: "LOG-1005",
      action: "ML-DSA signing policy updated",
      asset: "Core Transactions",
      status: "Success",
      time: "11:40 AM",
    },
  ];

  return (
    <section className="panel activity-panel">
      <div className="panel-header">
        <div>
          <h3>Audit Logs</h3>
          <p>Recent PQC migration and cryptographic security events</p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="activity-table">
          <thead>
            <tr>
              <th>Log ID</th>
              <th>Action</th>
              <th>Asset</th>
              <th>Status</th>
              <th>Time</th>
            </tr>
          </thead>

          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td className="log-id">{log.id}</td>
                <td>{log.action}</td>
                <td>{log.asset}</td>
                <td>
                  <span className={`status-pill ${log.status.toLowerCase()}`}>
                    {log.status}
                  </span>
                </td>
                <td className="log-time">{log.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ActivityTable;
