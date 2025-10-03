import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deleteUser } from "../features/usersSlice";

export default function DeleteUserPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) =>
    state.users.find((u) => u.id === Number(id))
  );

  if (!user) {
    return (
      <div>
        <h2>User not found</h2>
        <Link to="/">⬅ Back</Link>
      </div>
    );
  }

  const handleDelete = () => {
    dispatch(deleteUser(user.id));
    navigate("/");
  };

  return (
    <div>
      <h2>Delete User</h2>
      <p>Are you sure you wanna delete this user</p>
      <p>
        <strong>{user.name}</strong> - {user.email}
      </p>
      <button
        onClick={handleDelete}
        style={{
          marginRight: "10px",
          color: "white",
          background: "red",
          border: "none",
          padding: "6px 12px",
          borderRadius: "5px"
        }}
      >
        Yes
      </button>
      <Link to="/">Anulo</Link>
    </div>
  );
}
