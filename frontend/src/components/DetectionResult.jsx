// src/components/DetectionResult.jsx

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const CATEGORY_COLORS = {
  Recyclable: "#4ade80",
  Organic: "#facc15",
  Hazardous: "#f87171",
  General: "#94a3b8",
};

const CATEGORY_ICONS = {
  Recyclable: "♻️",
  Organic: "🌿",
  Hazardous: "⚠️",
  General: "🗑️",
};

export default function DetectionResult({ result }) {
  if (!result) return null;

  // Build chart data from items
  const chartData = result.items.reduce((acc, item) => {
    const existing = acc.find((d) => d.name === item.category);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: item.category, value: 1 });
    }
    return acc;
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>

      {/* Summary */}
      <div style={{
        background: "#1e293b",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "20px",
        color: "#e2e8f0"
      }}>
        <h3 style={{ margin: "0 0 8px", color: "#4ade80" }}>🔍 Analysis Summary</h3>
        <p style={{ margin: 0 }}>{result.summary}</p>
      </div>

      {/* Detected Items */}
      <h3 style={{ color: "#e2e8f0", marginBottom: "12px" }}>Detected Items</h3>
      {result.items.map((item, index) => (
        <div key={index} style={{
          background: "#1e293b",
          borderRadius: "10px",
          padding: "14px",
          marginBottom: "12px",
          borderLeft: `4px solid ${CATEGORY_COLORS[item.category] || "#94a3b8"}`
        }}>

          {/* Item name and category */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "#f1f5f9", fontWeight: "bold", fontSize: "16px" }}>
              {CATEGORY_ICONS[item.category]} {item.name}
            </span>
            <span style={{
              background: CATEGORY_COLORS[item.category],
              color: "#000",
              borderRadius: "20px",
              padding: "2px 10px",
              fontSize: "12px",
              fontWeight: "bold"
            }}>
              {item.category}
            </span>
          </div>

          {/* Confidence bar */}
          <div style={{ marginTop: "10px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
              <span style={{ color: "#94a3b8", fontSize: "12px" }}>Confidence</span>
              <span style={{ color: "#e2e8f0", fontSize: "12px", fontWeight: "bold" }}>
                {item.confidence}%
              </span>
            </div>
            <div style={{ background: "#334155", borderRadius: "10px", height: "8px" }}>
              <div style={{
                width: `${item.confidence}%`,
                height: "100%",
                borderRadius: "10px",
                background: item.confidence > 75
                  ? "#4ade80"
                  : item.confidence > 50
                  ? "#facc15"
                  : "#f87171",
                transition: "width 0.6s ease"
              }} />
            </div>
          </div>

          {/* Disposal tip */}
          <p style={{ color: "#64748b", fontSize: "13px", marginTop: "8px", marginBottom: 0 }}>
            💡 {item.disposal}
          </p>
        </div>
      ))}

      {/* Pie Chart - Category Breakdown */}
      {chartData.length > 0 && (
        <div style={{ marginTop: "24px" }}>
          <h3 style={{ color: "#e2e8f0", marginBottom: "12px" }}>Category Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={CATEGORY_COLORS[entry.name] || "#94a3b8"}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: "#1e293b", border: "none", color: "#e2e8f0" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
