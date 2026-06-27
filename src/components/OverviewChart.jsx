import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function OverviewChart() {
  const migrationData = [
    { name: "RSA", assets: 246 },
    { name: "ECC", assets: 118 },
    { name: "PQC", assets: 94 },
  ];

  const keyData = [
    { name: "ML-KEM", value: 57 },
    { name: "ML-DSA", value: 49 },
  ];

  const COLORS = ["#ffd54a", "#ffb703"];

  return (
    <section className="panel chart-panel">
      <div className="panel-header">
        <div>
          <h3>Migration & Asset Overview</h3>
          <p>Legacy cryptography exposure vs PQC adoption status</p>
        </div>
      </div>

      <div className="chart-grid">
        {/* Left Chart */}
        <div className="chart-box">
          <div className="chart-box-header">
            <h4>Cryptographic Asset Distribution</h4>
          </div>

          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={migrationData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#2f2f2f" />
                <XAxis
                  dataKey="name"
                  stroke="#bdbdbd"
                  tick={{ fill: "#d7d7d7", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  stroke="#666"
                  tick={{ fill: "#999", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "#111",
                    border: "1px solid #333",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                  labelStyle={{ color: "#ffd54a" }}
                />
                <Bar
                  dataKey="assets"
                  fill="#ffd54a"
                  radius={[10, 10, 0, 0]}
                  barSize={42}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Chart */}
        <div className="chart-box">
          <div className="chart-box-header">
            <h4>PQC Key Inventory</h4>
          </div>

          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={keyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={78}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ value }) => value}
                  labelLine={false}
                >
                  {keyData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "#111",
                    border: "1px solid #333",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                  labelStyle={{ color: "#ffd54a" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-legend">
            {keyData.map((item, index) => (
              <div className="legend-item" key={item.name}>
                <span
                  className="legend-dot"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></span>
                <span>{item.name}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OverviewChart;