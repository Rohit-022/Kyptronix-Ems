import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_URL;

export default function Addemployee() {
  const [form, setForm] = useState({ name: "", email: "", mobileNumber: "", department: "" });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function onSubmit(e) {
    e.preventDefault();
    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("email", form.email);
    fd.append("mobileNumber", form.mobileNumber);
    fd.append("department", form.department);
    if (file) fd.append("profileImage", file);

    try {
      setLoading(true);
      await axios.post(`${API}/api/employees`, fd, { headers: { "Content-Type": "multipart/form-data" } });
      navigate("/");
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.error || "Failed to create");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>Add Employee</h2>
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 8, maxWidth: 480 }}>
        <input name="name" placeholder="Name" value={form.name} onChange={onChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required />
        <input name="mobileNumber" placeholder="Mobile Number" value={form.mobileNumber} onChange={onChange} required />
        <input name="department" placeholder="Department" value={form.department} onChange={onChange} required />
        <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
        <div>
          <button type="submit" disabled={loading}>{loading ? "Saving…" : "Save"}</button>
        </div>
      </form>
    </div>
  );
}
