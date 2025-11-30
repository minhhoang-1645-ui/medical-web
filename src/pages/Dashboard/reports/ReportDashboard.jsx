import React, { useState } from "react";
import ReportTypeSelector from "./ReportTypeSelector";
import ReportFilterBar from "./ReportFilterBar";
import ReportTable from "./ReportTable";
import ReportChart from "./ReportChart";
import ReportExportButtons from "./ReportExportButtons";
import ReportHistory from "./ReportHistory";

// Mock data for demonstration
const mockReports = {
  vaccination: [
    { name: "Nguyễn A", class: "1A1", vaccine: "Sởi-Rubella", date: "2025-02-01", status: "Đã tiêm" },
    { name: "Trần B", class: "1A2", vaccine: "Sởi-Rubella", date: "", status: "Chưa tiêm" },
  ],
  checkup: [
    { name: "Nguyễn A", class: "1A1", status: "Good Health", notes: "No issues" },
    { name: "Trần B", class: "1A2", status: "Mild Illness", notes: "Cough" },
    { name: "Lê C", class: "1A1", status: "Needs Monitoring", notes: "Asthma" },
  ],
  medication: [
    { name: "Nguyễn A", class: "1A1", medication: "Paracetamol", dosage: "500mg", frequency: "2x/day", status: "Ongoing" },
    { name: "Trần B", class: "1A2", medication: "Amoxicillin", dosage: "250mg", frequency: "3x/day", status: "Completed" },
  ],
  general: [
    { name: "Nguyễn A", class: "1A1", gender: "Male", age: 7, summary: "Healthy" },
    { name: "Trần B", class: "1A2", gender: "Female", age: 8, summary: "Needs monitoring" },
    { name: "Lê C", class: "1A1", gender: "Male", age: 7, summary: "Healthy" },
  ],
};

const ReportDashboard = () => {
  const [reportType, setReportType] = useState("vaccination");
  const [filters, setFilters] = useState({ from: "", to: "", class: "" });
  const [reportData, setReportData] = useState(mockReports[reportType]);

  // Update data when reportType changes
  React.useEffect(() => {
    setReportData(mockReports[reportType]);
  }, [reportType]);

  // Simulate report generation
  const handleGenerate = () => {
    setReportData(mockReports[reportType]);
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Reports</h1>
      <ReportTypeSelector value={reportType} onChange={setReportType} />
      <ReportFilterBar filters={filters} setFilters={setFilters} onGenerate={handleGenerate} />
      <ReportExportButtons data={reportData} />
      <ReportChart data={reportData} type={reportType} />
      <ReportTable data={reportData} type={reportType} />
      <ReportHistory />
    </div>
  );
};

export default ReportDashboard; 