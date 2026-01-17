import React, { useEffect, useState } from "react";
import axios from "../api/axios";

const MyReservations = ({ onChange }) => {
  const [reservations, setReservations] = useState([]);

  const fetchReservations = async () => {
    const res = await axios.get("reservations/");
    setReservations(res.data);
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const cancelReservation = async (id) => {
    await axios.delete(`reservations/${id}/`);
    fetchReservations();
    onChange();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString("pl-PL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div>
      <h2>Moje rezerwacje</h2>

      {reservations.length === 0 && <p>Brak rezerwacji</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {reservations.map(r => (
          <li
            key={r.id}
            style={{
              background: "#222",
              padding: "12px",
              borderRadius: "8px",
              marginBottom: "12px",
            }}
          >
            <strong>{r.training.title}</strong>
            <br />
            <span style={{ color: "#aaa", fontSize: "0.9rem" }}>
              {formatDate(r.training.start_time)}
            </span>
            <br />
            <button
              onClick={() => cancelReservation(r.id)}
              style={{
                marginTop: "8px",
                padding: "6px 10px",
                borderRadius: "6px",
                background: "#ef4444",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Anuluj
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyReservations;