import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_URL;

export default function EmployeeList() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchList();
  }, []);

  async function fetchList() {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/api/employees`);
      setList(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function remove(id) {
    if (!confirm("Delete this employee?")) return;
    try {
      await axios.delete(`${API}/api/employees/${id}`);
      fetchList();
    } catch (err) {
      console.error(err);
    }
  }

  if (loading) return <div>Loading…</div>;

  return (
    <div>
      <h2>Employees</h2>
      {list.length === 0 && (
        <div>No employees yet. <Link to="/add">Add one</Link>.</div>
      )}
      <div style={{ display: "grid", gap: 12 }}>
        {list.map((e) => (
          <div key={e._id} style={{ padding: 12, border: "1px solid #ddd" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <img
                src={e.profileImage || "https://via.placeholder.com/80"}
                alt="profile"
                width={80}
                height={80}
                style={{ objectFit: "cover", borderRadius: 6 }}
              />
              <div style={{ flex: 1 }}>
                <div><strong>{e.name}</strong></div>
                <div>{e.email}</div>
                <div>{e.mobileNumber} • {e.department}</div>
              </div>
              <div>
                <button onClick={() => navigate(`/edit/${e._id}`)} style={{ marginRight: 8 }}>Edit</button>
                <button onClick={() => remove(e._id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
