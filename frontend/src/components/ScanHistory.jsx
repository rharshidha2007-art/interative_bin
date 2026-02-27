// src/components/ScanHistory.jsx

export default function ScanHistory({ history }) {
  if (!history || history.length === 0) {
    return (
      <div style={{ color: "#64748b", textAlign: "center", padding: "40px 20px" }}>
        <div style={{ fontSize: "40px", marginBottom: "12px" }}>📭</div>
        <p style={{ margin: 0 }}>No scans yet. Capture an image to start!</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "16px" }}>
      <h3 style={{ color: "#e2e8f0", marginBottom: "12px" }}>
        📋 Scan History ({history.length})
      </h3>
      {history.map((scan, index) => (
        <div key={index} style={{
          background: "#1e293b",
          borderRadius: "10px",
          padding: "12px",
          marginBottom: "10px",
          display: "flex",
          alignItems: "center",
          gap: "12px"
        }}>
          {/* Thumbnail */}
          <img
            src={scan.image}
            alt="scan"
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "8px",
              objectFit: "cover",
              flexShrink: 0
            }}
          />

          {/* Info */}
          <div style={{ flex: 1, overflow: "hidden" }}>
            <div style={{ color: "#e2e8f0", fontSize: "14px", fontWeight: "bold" }}>
              {scan.result.items.length} item(s) detected
            </div>
            <div style={{ color: "#64748b", fontSize: "12px", marginTop: "2px" }}>
              {scan.timestamp}
            </div>
            <div style={{
              color: "#94a3b8",
              fontSize: "12px",
              marginTop: "4px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }}>
              {scan.result.items.map((i) => i.name).join(", ")}
            </div>
          </div>

          {/* Item count badge */}
          <div style={{
            background: "#4ade80",
            color: "#000",
            borderRadius: "20px",
            padding: "4px 10px",
            fontSize: "12px",
            fontWeight: "bold",
            flexShrink: 0
          }}>
            {scan.result.items.length}
          </div>
        </div>
      ))}
    </div>
  );
}
