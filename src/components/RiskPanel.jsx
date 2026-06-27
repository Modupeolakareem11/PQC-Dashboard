function RiskPanel() {
  const reports = [
    {
      title: "Legacy RSA Certificates",
      severity: "High",
      detail:
        "48 externally exposed RSA certificates remain active across payment and portal systems.",
    },
    {
      title: "ECC Signing Dependency",
      severity: "Medium",
      detail:
        "ML-DSA replacement pending for internal signing services in 2 business units.",
    },
    {
      title: "PQC Coverage Gap",
      severity: "Critical",
      detail:
        "Customer mobile API cluster has not completed hybrid TLS testing for PQC transition.",
    },
  ];

  return (
    <section className="panel risk-panel">
      <div className="panel-header">
        <div>
          <h3>Risk Reports</h3>
          <p>Critical and pending quantum migration risks</p>
        </div>
      </div>

      <div className="risk-list">
        {reports.map((report, index) => (
          <article className="risk-item" key={index}>
            <div className="risk-top">
              <h4>{report.title}</h4>
              <span className={`severity ${report.severity.toLowerCase()}`}>
                {report.severity}
              </span>
            </div>
            <p>{report.detail}</p>
          </article>
        ))}
      </div>

      <div className="migration-box">
        <div className="migration-head">
          <h3>Migration Progress</h3>
          <span className="migration-target">Target: 100%</span>
        </div>

        <div className="progress-line">
          <div className="progress-fill" style={{ width: "68%" }}></div>
        </div>

        <div className="progress-meta">
          <span>68% completed</span>
          <span>On track</span>
        </div>
      </div>
    </section>
  );
}

export default RiskPanel;