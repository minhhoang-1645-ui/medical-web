import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

const ReportChart = ({ data, type }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    let chart;
    if (type === "vaccination") {
      const vaccinated = data.filter(d => d.status === "Đã tiêm").length;
      const notVaccinated = data.filter(d => d.status !== "Đã tiêm").length;
      chart = new Chart(canvasRef.current, {
        type: "doughnut",
        data: {
          labels: ["Vaccinated", "Not Vaccinated"],
          datasets: [
            {
              data: [vaccinated, notVaccinated],
              backgroundColor: ["#4caf50", "#f44336"],
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: false,
          plugins: {
            legend: { display: false },
            title: { display: true, text: "Vaccination Completion Rate" },
          },
          cutout: "70%",
        },
      });
    } else if (type === "checkup") {
      const statusCounts = { "Good Health": 0, "Mild Illness": 0, "Needs Monitoring": 0 };
      data.forEach(d => { if (statusCounts[d.status] !== undefined) statusCounts[d.status]++; });
      chart = new Chart(canvasRef.current, {
        type: "bar",
        data: {
          labels: Object.keys(statusCounts),
          datasets: [
            {
              label: "Number of Students",
              data: Object.values(statusCounts),
              backgroundColor: ["#4caf50", "#ff9800", "#f44336"],
            },
          ],
        },
        options: {
          responsive: false,
          plugins: {
            legend: { display: false },
            title: { display: true, text: "Health Status Distribution" },
          },
        },
      });
    } else if (type === "medication") {
      const medCounts = {};
      data.forEach(d => { medCounts[d.medication] = (medCounts[d.medication] || 0) + 1; });
      chart = new Chart(canvasRef.current, {
        type: "bar",
        data: {
          labels: Object.keys(medCounts),
          datasets: [
            {
              label: "Number of Students",
              data: Object.values(medCounts),
              backgroundColor: "#2196f3",
            },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: false,
          plugins: {
            legend: { display: false },
            title: { display: true, text: "Most Used Medications" },
          },
        },
      });
    } else if (type === "general") {
      const genderCounts = { Male: 0, Female: 0 };
      data.forEach(d => { if (genderCounts[d.gender] !== undefined) genderCounts[d.gender]++; });
      chart = new Chart(canvasRef.current, {
        type: "pie",
        data: {
          labels: Object.keys(genderCounts),
          datasets: [
            {
              data: Object.values(genderCounts),
              backgroundColor: ["#42a5f5", "#f06292"],
            },
          ],
        },
        options: {
          responsive: false,
          plugins: {
            legend: { position: "bottom" },
            title: { display: true, text: "Gender Distribution" },
          },
        },
      });
    }
    return () => { if (chart) chart.destroy(); };
  }, [data, type]);

  if (!data.length) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: 24 }}>
      <canvas ref={canvasRef} width={220} height={220} />
      {type === "vaccination" && (
        <div style={{ marginLeft: 24 }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
            <span style={{ width: 16, height: 16, background: "#4caf50", display: "inline-block", marginRight: 8 }}></span>
            Vaccinated
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ width: 16, height: 16, background: "#f44336", display: "inline-block", marginRight: 8 }}></span>
            Not Vaccinated
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportChart; 