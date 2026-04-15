import React, { useState } from "react";

export default function App() {
  const [drivers, setDrivers] = useState([]);
  const [rides, setRides] = useState([]);

  const [rideForm, setRideForm] = useState({
    name: "",
    phone: "",
    pickupZip: "",
    destination: "",
    price: "",
  });

  const [driverForm, setDriverForm] = useState({
    name: "",
    zip: "",
  });

  const addRide = () => {
    if (!rideForm.name || !rideForm.pickupZip || !rideForm.destination) return;

    const newRide = {
      id: Date.now(),
      ...rideForm,
      status: "pending",
      driver: null,
    };

    setRides([newRide, ...rides]);
    setRideForm({ name: "", phone: "", pickupZip: "", destination: "", price: "" });
  };

  const assignDriver = (rideId) => {
    const match = drivers.find((d) => d.zip === rides.find(r => r.id === rideId).pickupZip);

    setRides(
      rides.map((r) =>
        r.id === rideId
          ? { ...r, driver: match ? match.name : "No driver", status: "assigned" }
          : r
      )
    );
  };

  const addDriver = () => {
    if (!driverForm.name || !driverForm.zip) return;

    setDrivers([...drivers, driverForm]);
    setDriverForm({ name: "", zip: "" });
  };

  return (
    <div style={{ fontFamily: "Arial", padding: 20, background: "#f5f5f5", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center" }}>🚗 Volu_Ride Dashboard</h1>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>

        {/* Driver Section */}
        <div style={cardStyle}>
          <h2>Add Driver</h2>
          <input style={inputStyle} placeholder="Name" value={driverForm.name}
            onChange={(e) => setDriverForm({ ...driverForm, name: e.target.value })} />
          <input style={inputStyle} placeholder="ZIP"
            value={driverForm.zip}
            onChange={(e) => setDriverForm({ ...driverForm, zip: e.target.value })} />
          <button style={buttonStyle} onClick={addDriver}>Add Driver</button>

          <h3>Drivers</h3>
          {drivers.map((d, i) => (
            <div key={i}>{d.name} ({d.zip})</div>
          ))}
        </div>

        {/* Ride Section */}
        <div style={cardStyle}>
          <h2>Create Ride</h2>
          <input style={inputStyle} placeholder="Name"
            value={rideForm.name}
            onChange={(e) => setRideForm({ ...rideForm, name: e.target.value })} />
          <input style={inputStyle} placeholder="Phone"
            value={rideForm.phone}
            onChange={(e) => setRideForm({ ...rideForm, phone: e.target.value })} />
          <input style={inputStyle} placeholder="Pickup ZIP"
            value={rideForm.pickupZip}
            onChange={(e) => setRideForm({ ...rideForm, pickupZip: e.target.value })} />
          <input style={inputStyle} placeholder="Destination"
            value={rideForm.destination}
            onChange={(e) => setRideForm({ ...rideForm, destination: e.target.value })} />
          <input style={inputStyle} placeholder="Price"
            value={rideForm.price}
            onChange={(e) => setRideForm({ ...rideForm, price: e.target.value })} />
          <button style={buttonStyle} onClick={addRide}>Create Ride</button>
        </div>

      </div>

      {/* Ride List */}
      <div style={{ marginTop: 30 }}>
        <h2>Rides</h2>

        {rides.map((r) => (
          <div key={r.id} style={rideCard}>
            <b>{r.name}</b> - ${r.price}
            <p>ZIP: {r.pickupZip} → {r.destination}</p>
            <p>Status: {r.status}</p>
            <p>Driver: {r.driver || "Not assigned"}</p>

            <button style={buttonStyle} onClick={() => assignDriver(r.id)}>
              Assign Driver
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// styles
const cardStyle = {
  background: "white",
  padding: 20,
  borderRadius: 10,
  width: 300,
  boxShadow: "0 0 10px rgba(0,0,0,0.1)"
};

const inputStyle = {
  display: "block",
  marginBottom: 10,
  padding: 8,
  width: "100%"
};

const buttonStyle = {
  padding: 10,
  background: "black",
  color: "white",
  border: "none",
  cursor: "pointer",
  marginBottom: 10
};

const rideCard = {
  background: "white",
  padding: 15,
  marginBottom: 10,
  borderRadius: 10
};
