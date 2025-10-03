import { createSlice } from "@reduxjs/toolkit";

const usersSlice = createSlice({
  name: "users",
  initialState: [],
  reducers: {
    setUsers: (state, action) => {
      return action.payload;
    },
    addUser: (state, action) => {
      state.unshift(action.payload);
    },
    deleteUser: (state, action) => {
      return state.filter((user) => user.id !== action.payload);
    },
    updateUser: (state, action) => {
      const { id, updatedData } = action.payload;
      return state.map((user) =>
        user.id === id ? { ...user, ...updatedData } : user
      );
    },
  },
});

export const { setUsers, addUser, deleteUser, updateUser } = usersSlice.actions;
export default usersSlice.reducer;
