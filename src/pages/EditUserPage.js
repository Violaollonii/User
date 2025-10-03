import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateUser } from "../features/usersSlice";
import "../Css/FormStyles.css"; 

export default function EditUserPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) =>
    state.users.find((u) => u.id === Number(id))
  );

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    company: user?.company?.name || "",
    phone: user?.phone || "",
    website: user?.website || "",
    address: user?.address?.street || ""
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Invalid email format";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    dispatch(
      updateUser({
        id: Number(id),
        updatedData: {
          name: form.name,
          email: form.email,
          company: { name: form.company },
          phone: form.phone,
          website: form.website,
          address: { street: form.address, city: "N/A" }
        }
      })
    );

    navigate("/"); // Kthehet në Home pas editimit
  };

  if (!user) {
    return (
      <div className="form-container">
        <h2>User not found</h2>
        <Link to="/" className="btn-cancel">⬅ Back</Link>
      </div>
    );
  }

  return (
    <div className="form-container">
      <h2>Edit User</h2>
      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <input
            type="text"
            placeholder="Name *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="form-group">
          <input
            type="email"
            placeholder="Email *"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="form-group">
          <input
            type="text"
            placeholder="Company"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
          />
        </div>

        <div className="form-group">
          <input
            type="text"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>

        <div className="form-group">
          <input
            type="text"
            placeholder="Website"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </div>

        <div className="form-group">
          <input
            type="text"
            placeholder="Street Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-save">Save Changes</button>
          <Link to="/" className="btn-cancel">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
