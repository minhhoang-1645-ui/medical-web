import React from "react";

const ReportTable = ({ data, type }) => {
  if (type === "vaccination") {
    return (
      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        marginBottom: 24,
        background: "#fff"
      }}>
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Student</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Class</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Vaccine</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Date</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Status</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Category</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.name}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.class}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.vaccine}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.date || '-'}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.status}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>
                {row.status === "Đã tiêm" ? "Vaccinated" : "Not Vaccinated"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (type === "checkup") {
    return (
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 24, background: "#fff" }}>
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Student</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Class</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Status</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Notes</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.name}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.class}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.status}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (type === "medication") {
    return (
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 24, background: "#fff" }}>
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Student</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Class</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Medication</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Dosage</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Frequency</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.name}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.class}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.medication}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.dosage}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.frequency}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (type === "general") {
    return (
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 24, background: "#fff" }}>
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Student</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Class</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Gender</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Age</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Health Summary</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.name}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.class}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.gender}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.age}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{row.summary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return null;
};

export default ReportTable; 