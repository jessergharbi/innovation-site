"use client";
import { useState } from "react";

export default function Inscription() {
  const [data, setData] = useState({
    name: "",
    email: "",
    field: "",
    specialty: "",
  });

  const handleChange = (e: any) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const saved = JSON.parse(localStorage.getItem("inscriptions") || "[]");
    localStorage.setItem("inscriptions", JSON.stringify([...saved, data]));

    alert("Inscription envoyée ✅");
    setData({ name: "", email: "", field: "", specialty: "" });
  };

  return (
    <main style={{ paddingTop: "120px", color: "white" }}>
      <h1>Inscription</h1>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="field" placeholder="Field" onChange={handleChange} />
        <input name="specialty" placeholder="Specialty" onChange={handleChange} />

        <button type="submit">Send</button>
      </form>
    </main>
  );
}
