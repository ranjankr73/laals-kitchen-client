import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    newOrders: [],
    preparing: [],
    outForDelivery: [],
    totalOrders: 0
}

const orderSlice = createSlice({
    name: "order",
    initialState,
    reducers: {
        addToNewOrders(state, action){
            state.newOrders.push(action.payload);
        },
        acceptOrder(state, action){
            const order = state.newOrders.find((order) => order == action.payload);
            state.preparing.push(order);
        },
        rejectOrder(state, action){
            state.newOrders.filter((order) => order != action.payload);
        },
        markAsReady(state, action){
            const order = state.preparing.find((order) => order == action.payload);
            state.outForDelivery.push(order);
        },
        markAsDelivered(state, action){
            state.outForDelivery.filter((order) => order != action.payload);
            state.totalOrders += 1;
        }
    }
});

export default orderSlice.reducer;
export const { addToNewOrders, acceptOrder, rejectOrder, markAsReady, markAsDelivered } = orderSlice.actions;