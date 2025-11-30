import React from "react";

const ReportFilterBar = ({ filters, setFilters, onGenerate }) => (
  <div style={{ marginBottom: 16 }}>
    <label>
      From:
      <input
        type="date"
        value={filters.from}
        onChange={e => setFilters(f => ({ ...f, from: e.target.value }))}
        style={{ marginLeft: 8, marginRight: 16 }}
      />
    </label>
    <label>
      To:
      <input
        type="date"
        value={filters.to}
        onChange={e => setFilters(f => ({ ...f, to: e.target.value }))}
        style={{ marginLeft: 8, marginRight: 16 }}
      />
    </label>
    <label>
      Class:
      <input
        type="text"
        value={filters.class}
        onChange={e => setFilters(f => ({ ...f, class: e.target.value }))}
        style={{ marginLeft: 8, marginRight: 16 }}
        placeholder="e.g. 1A1"
      />
    </label>
    <button onClick={onGenerate} style={{ marginLeft: 8 }}>Create Report</button>
  </div>
);

export default ReportFilterBar; 