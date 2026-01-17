import React, { useState } from "react";
import Calendar from "../calendar/Calendar";
import MyReservations from "../reservations/MyReservations";
import "../index.css";

const Dashboard = () => {
  const [refresh, setRefresh] = useState(0);

  return (
    <div className="dashboard">
      <div className="calendar-section">
        <h1>Kalendarz treningów</h1>
        <Calendar refresh={refresh} />
      </div>

      <div className="sidebar">
        <MyReservations onChange={() => setRefresh(r => r + 1)} />
      </div>
    </div>
  );
};

export default Dashboard;