import React from "react";

const options = [
  { value: "vaccination", label: "Vaccination" },
  { value: "checkup", label: "Health Check-up" },
  { value: "medication", label: "Medication" },
  { value: "general", label: "General Health" },
];

const ReportTypeSelector = ({ value, onChange }) => (
  <div style={{ marginBottom: 16 }}>
    <label>
      Report Type:
      <select value={value} onChange={e => onChange(e.target.value)} style={{ marginLeft: 8 }}>
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </label>
  </div>
);

export default ReportTypeSelector; 