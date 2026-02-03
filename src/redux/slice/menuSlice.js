import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    menuData: [],
    activeBaseDish: "",
    loading: false,
    error: null
};

export const fetchMenuData = createAsyncThunk(
    "menu/fetchMenu",
    async () => {
        try {
            const response = await axios.get("http://localhost:8080/api/v1/menu");
            return response.data; 
        } catch (error) {
            console.log(error);
            throw error;
        }
    }
)

const menuSlice = createSlice({
    name: "menu",
    initialState,
    reducers: {
        setActiveBaseDish(state, action) {
            state.activeBaseDish = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMenuData.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchMenuData.fulfilled, (state, action) => {
                state.loading = false;
                state.menuData = action.payload;
                state.activeBaseDish = action.payload[0]?.baseDish;
            })
            .addCase(fetchMenuData.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
    }
});

export default menuSlice.reducer;
export const { setActiveBaseDish } = menuSlice.actions;
