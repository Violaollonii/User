import React from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "../Css/FormStyles.css"; 

export default function UserDetailsPage() {
  const { id } = useParams();

  const user = useSelector((state) =>
    state.users.find((u) => u.id === Number(id))
  );

  if (!user) {
    return (
      <div className="container">
        <h2 className="title">User not found</h2>
        <Link to="/">
          <button className="detailsBtn">⬅ Back to Home</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="title">{user.name}</h2>

      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Company:</strong> {user.company?.name}
      </p>
      <p>
        <strong>Phone:</strong> {user.phone}
      </p>
      <p>
        <strong>Website:</strong> {user.website}
      </p>
      <p>
        <strong>Address:</strong> {user.address?.street}, {user.address?.city}
      </p>

      <Link to="/">
        <button className="detailsBtn">⬅ Back</button>
      </Link>
    </div>
  );
}
