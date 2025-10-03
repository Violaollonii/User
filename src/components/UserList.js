import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setUsers } from "../features/usersSlice";
import "../Css/UserList.css";

export default function UserList() {
  const users = useSelector((state) => state.users);
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    if (users.length === 0) {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => dispatch(setUsers(data)));
    }
  }, [users, dispatch]);

  let filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (sortBy === "name") {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "email") {
    filtered = [...filtered].sort((a, b) => a.email.localeCompare(b.email));
  }

  return (
    <div className="container">
      <h1 className="title">User Management</h1>

  
      <input
        className="searchBox"
        placeholder="🔍 Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />


      <div className="sortButtons">
        <button onClick={() => setSortBy("name")}>Sort by Name</button>
        <button onClick={() => setSortBy("email")}>Sort by Email</button>
      </div>

    
      <div className="table-wrapper">
        <table className="userTable">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Company</th>
              <th style={{ textAlign: "center" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.company?.name}</td>
                <td className="actions">
                  <Link to="/add">
                    <button className="addBtn">Add</button>
                  </Link>
                  <Link to={`/users/${user.id}`}>
                    <button className="detailsBtn">Details</button>
                  </Link>
                  <Link to={`/edit/${user.id}`}>
                    <button className="editBtn">Edit</button>
                  </Link>
                  <Link to={`/delete/${user.id}`}>
                    <button className="deleteBtn">Delete</button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
