import { useEffect, useState } from "react";
import API from "../api";

import "../styles/dashboard.css";
import "../styles/cards.css";

export default function Dashboard() {
  const role = localStorage.getItem("role");

  const [rides, setRides] = useState([]);
  const [search, setSearch] = useState({ origin: "", destination: "" });
  const [ride, setRide] = useState({
    origin: "",
    destination: "",
    pickup_lat: 17.385044,
    pickup_lng: 78.486671,
    ride_date: "",
    ride_time: "",
    seats_available: 1,
    price: 0
  });
  const [requests, setRequests] = useState([]);
  const [myBookings, setMyBookings] = useState([]);

  const loadRequests = async () => {
    const res = await API.get("/bookings/driver");
    setRequests(res.data);
  };

  const loadMyBookings = async () => {
    const res = await API.get("/bookings/rider");
    setMyBookings(res.data);
  };

  useEffect(() => {
    if (role === "DRIVER") loadRequests();
    if (role === "RIDER") loadMyBookings();
  }, []);

  const searchRides = async () => {
    const res = await API.get(
      `/rides?origin=${search.origin}&destination=${search.destination}`
    );
    setRides(res.data);
  };

  const createRide = async () => {
    await API.post("/rides", ride);
    alert("Ride created");
  };

  const bookRide = async (id) => {
  await API.post(`/bookings/${id}`);
  alert("Booked");

  // refresh both
  searchRides();      // 🔥 refresh seats
  loadMyBookings();
};


  const updateBookingStatus = async (id, status) => {
    await API.put(`/bookings/${id}/status`, { status });
    loadRequests();
  };

  return (
    <div className="dashboard">
      <h2 className="heading">Dashboard ({role})</h2>

      {/* DRIVER UI */}
      {role === "DRIVER" && (
        <>
          <div className="section">
            <h3>Create Ride</h3>

            <input placeholder="Origin"
              onChange={(e) => setRide({ ...ride, origin: e.target.value })} />
            <input placeholder="Destination"
              onChange={(e) => setRide({ ...ride, destination: e.target.value })} />
            <input type="date"
              onChange={(e) => setRide({ ...ride, ride_date: e.target.value })} />
            <input type="time"
              onChange={(e) => setRide({ ...ride, ride_time: e.target.value })} />
            <input type="number" placeholder="Seats"
              onChange={(e) =>
                setRide({ ...ride, seats_available: Number(e.target.value) })
              } />
            <input type="number" placeholder="Price"
              onChange={(e) =>
                setRide({ ...ride, price: Number(e.target.value) })
              } />

            <button className="primary" onClick={createRide}>
              Post Ride
            </button>
          </div>

          <div className="section">
            <h3>Booking Requests</h3>

            {requests.length === 0 && <p>No booking requests yet.</p>}

            {requests.map((b) => (
              <div className="card" key={b.booking_id}>
                <div className="card-header">
                  {b.origin} → {b.destination}
                </div>

                <div className="card-meta">
                  Rider: {b.rider_name} <br />
                  Date: {b.ride_date} | Time: {b.ride_time}
                </div>

                <div className={`status ${b.status}`}>
                  Status: {b.status}
                </div>

                {b.status === "PENDING" && (
                  <div className="card-actions">
                    <button
                      className="success"
                      onClick={() =>
                        updateBookingStatus(b.booking_id, "ACCEPTED")
                      }
                    >
                      Accept
                    </button>
                    <button
                      className="danger"
                      onClick={() =>
                        updateBookingStatus(b.booking_id, "REJECTED")
                      }
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {/* RIDER UI */}
      {role === "RIDER" && (
        <>
          <div className="section">
            <h3>Search Rides</h3>

            <input placeholder="Origin"
              onChange={(e) => setSearch({ ...search, origin: e.target.value })} />
            <input placeholder="Destination"
              onChange={(e) =>
                setSearch({ ...search, destination: e.target.value })
              } />

            <button className="primary" onClick={searchRides}>
              Search
            </button>

            {rides.map((r) => (
              <div className="card" key={r.id}>
                <div className="card-header">
                  {r.origin} → {r.destination}
                </div>

                <div className="card-meta">
                  <b>Seats Left:</b> {r.seats_available} | <b>Price:</b> ₹{r.price}
                </div>
            


                <div className="card-meta">
                  Driver details shown after acceptance
                </div>

               <button className="primary"
  disabled={r.seats_available === 0}
  onClick={() => bookRide(r.id)}
  style={{
    backgroundColor: r.seats_available === 0 ? "#ccc" : "#185a9d",
    cursor: r.seats_available === 0 ? "not-allowed" : "pointer"
  }}
>
  {r.seats_available === 0 ? "Full" : "Book"}
</button>


              </div>
            ))}
          </div>

          <div className="section1">
            <h3>My Bookings</h3>

            {myBookings.length === 0 && <p>No bookings yet.</p>}

            {myBookings.map((b, i) => (
              <div className="card" key={i}>
                <div className="card-header">
                  {b.origin} → {b.destination}
                </div>

                <div  className={`status ${b.status.toLowerCase()}`}>
                  Status: {b.status}
                </div>

                {b.status === "ACCEPTED" ? (
                  <>
                    <div className="card-meta">
                      Driver: {b.driver_name} <br />
                      Vehicle: {b.vehicle_number} <br />
                      Mobile: {b.driver_mobile}
                    </div>

                    <a className="whatsapp" 
                      href={`https://wa.me/91${b.driver_mobile}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <button className="success">
                        Chat on WhatsApp
                      </button>
                    </a>
                  </>
                ) : (
                  <div className="card-meta">
                    Driver details hidden until accepted
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
