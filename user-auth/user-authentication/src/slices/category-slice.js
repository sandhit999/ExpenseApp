import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "../config/axios";

export const fetchUserCategories = createAsyncThunk(
  "category/fetchUserCategories",
  // eslint-disable-next-line no-shadow-restricted-names
  async (undefined, { rejectWithValue }) => {
    try {
      const response = await axios.get("/api/categories", {
        headers: { Authorization: localStorage.getItem("token") },
      });
      return response.data;
    } catch (err) {
      console.log(err);
      return rejectWithValue(err);
    }
  }
);

export const createCategory = createAsyncThunk(
  "category/createCategory",
  async ( {categoryData, handleReset} , { rejectWithValue }) => {
    try {
      const res = await axios.post("/api/categories", categoryData, {
        headers: { Authorization: localStorage.getItem("token") },
      });
      handleReset()
      return res.data;
    } catch (err) {
      console.log(err);
      return rejectWithValue(err.response.data.error);
    }
  }
);

export const removeCategory = createAsyncThunk(
  "category/removeCategory",
  async (id,{rejectWithValue}) => {
    try {
      const res = await axios.delete(`/api/categories/${id}`, {
        headers: { Authorization: localStorage.getItem("token") },
      });
      console.log(res.data);
      return res.data;
    } catch (err) {
      console.log(err);
      return rejectWithValue(err);
    }
  }
);

export const updateCategory = createAsyncThunk(
  "category/updateCategory",
  async ({ editId, categoryData, handleReset }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `/api/categories/${editId}`,
        categoryData,
        { headers: { Authorization: localStorage.getItem("token") } }
      );
      console.log(response.data);
      handleReset();
      return response.data;
    } catch (err) {
      console.log(err);
      return rejectWithValue(err);
    }
  }
);

const categorySlice = createSlice({
  name: "category",
  initialState: {
    data: [],
    error: null,
    loading: false,
    editId: null,
  },

  reducers: {
    resetCategoryState: (state) => {
      state.data = [];
      state.error = null;
      state.loading = false;
    },
    assignEditId: (state, action) => {
      state.editId = action.payload;
    },
    resetEditId: (state) => {
      state.editId = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserCategories.fulfilled, (state, action) => {
        state.data = action.payload;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.data.push(action.payload);
        state.error = null;
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(removeCategory.fulfilled, (state, action) => {
        const index = state.data.findIndex(
          (ele) => ele._id == action.payload._id
        );
        state.data.splice(index, 1);
      })
      // eslint-disable-next-line no-unused-vars
      .addCase(removeCategory.rejected, (state, action) => {})
      .addCase(updateCategory.fulfilled, (state, action) => {
        const index = state.data.findIndex(
          (ele) => ele._id == action.payload._id
        );
        state.data[index] = action.payload;
        state.editId = null;
      });
  },
});
export const { reseteCategory, assignEditId, resetEditId } = categorySlice.actions;

export default categorySlice.reducer;
