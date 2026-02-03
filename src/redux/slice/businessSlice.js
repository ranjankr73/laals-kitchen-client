import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    open: false
}

export const fetchStatus = createAsyncThunk("status", async () => {
    const response = await axios.get("http/localhost:8080/api/v1/business-settings/status");

    return response;
});

const businessSlice = createSlice({
    name: "business",
    initialState,
    reducers: {
        
    },
    extraReducers: (builder) => {
        builder.addCase(fetchStatus.fulfilled, (state, action) => {
            state.open = action.payload.data.open;
        });
    }
});

export default businessSlice.reducer;