import React, { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import axios from "../api/axios";

const Calendar = ({ refresh }) => {
  const [events, setEvents] = useState([]);

  const fetchTrainings = async () => {
    const res = await axios.get("trainings/");
    const mapped = res.data.map(t => ({
      id: t.id,
      title: `${t.title} (${t.available_slots})`,
      start: t.start_time,
      end: t.end_time,
      color: t.available_slots === 0 ? "red" : "green",
    }));
    setEvents(mapped);
  };

  useEffect(() => {
    fetchTrainings();
  }, [refresh]);

  const handleEventClick = async (info) => {
    try {
      await axios.post("reservations/", {
        training_id: info.event.id
      });
      fetchTrainings();
      alert("Zarezerwowano!");
    } catch {
      alert("Brak miejsc");
    }
  };

  return (
    <FullCalendar
      plugins={[timeGridPlugin, interactionPlugin]}
      initialView="timeGridWeek"
      events={events}
      eventClick={handleEventClick}
    />
  );
};

export default Calendar;