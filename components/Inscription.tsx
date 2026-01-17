import { useState } from "react";

const Inscription = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    field: "",
    specialty: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const old = JSON.parse(localStorage.getItem("inscriptions") || "[]");
    localStorage.setItem("inscriptions", JSON.stringify([...old, form]));

    alert("Inscription envoyée avec succès ✅");
    setForm({ name: "", email: "", field: "", specialty: "" });
  };

  return (
    <div style={{ color: "white", paddingTop: "120px" }}>
      <h1>Inscription</h1>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="field" placeholder="Field" onChange={handleChange} />
        <input name="specialty" placeholder="Specialty" onChange={handleChange} />

        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default Inscription;
