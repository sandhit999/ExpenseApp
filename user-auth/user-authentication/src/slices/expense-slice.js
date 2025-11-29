/* eslint-disable no-shadow-restricted-names */
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "../config/axios";

export const fetchUserExpenses = createAsyncThunk(
  "expense/fetchUserExpenses",
  async (undefined, { rejectWithValue }) => {
    try {
      const response = await axios.get("/api/expenses", {
        headers: { Authorization: localStorage.getItem("token") },
      });
      // console.log(response.data);
      return response.data;
    } catch (err) {
      console.log(err.message);
      return rejectWithValue(err.message);
    }
  }
);

const expenseSlice = createSlice({
  name: "expense",
  initialState: {
    data: [],
    error: null,
    loading: false,
  },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUserExpenses.fulfilled, (state, action) => {
                state.data = action.payload;
            })
    }
});

export const {resetExpense} = expenseSlice.actions;

export default expenseSlice.reducer;
