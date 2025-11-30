import React from "react";

function toCSV(data) {
  if (!data.length) return "";
  const keys = Object.keys(data[0]);
  const rows = [keys.join(",")];
  data.forEach(row => {
    rows.push(keys.map(k => row[k]).join(","));
  });
  return rows.join("\n");
}

const ReportExportButtons = ({ data }) => {
  const handleExportCSV = () => {
    const csv = toCSV(data);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <button onClick={handleExportCSV} style={{ marginRight: 8 }}>Export CSV</button>
      <button onClick={handlePrint}>Print</button>
    </div>
  );
};

export default ReportExportButtons; 