import React from "react";
import UserList from "../components/UserList";


export default function Home({ users, setUsers }) {
  return (
    <div>
      <UserList users={users} setUsers={setUsers} />
    </div>
  );
}
