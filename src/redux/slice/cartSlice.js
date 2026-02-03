import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cartData: [],
    itemTotal: 0,
    totalQuantity: 0
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart(state, action) { 
            const index = state.cartData.findIndex((item) =>
                item.baseDish === action.payload.baseDish && item.preparationStyle === action.payload.preparationStyle && item.protein.type === action.payload.protein.type
            )
            
            if(index === -1){
                state.cartData.push(action.payload);
                state.itemTotal += action.payload.protein.price;
                state.totalQuantity += 1;
            }
        },
        removeFromCart(state, action) {
            state.cartData = state.cartData.filter((item) => {
                return !(item.baseDish === action.payload.baseDish && item.preparationStyle === action.payload.preparationStyle && item.protein.type === action.payload.protein.type)
            });
            state.itemTotal -= (action.payload.protein.price * action.payload.quantity);
            state.totalQuantity -= action.payload.quantity;
        },
        increaseQuantity(state, action) {
            const index = state.cartData.findIndex((item) =>
                item.baseDish === action.payload.baseDish && item.preparationStyle === action.payload.preparationStyle && item.protein.type === action.payload.protein.type
            )

            state.cartData[index].quantity += 1;
            state.itemTotal += action.payload.protein.price;
            state.totalQuantity += 1;
        },
        decreaseQuantity(state, action) {
            const index = state.cartData.findIndex((item) =>
                item.baseDish === action.payload.baseDish && item.preparationStyle === action.payload.preparationStyle && item.protein.type === action.payload.protein.type
            )

            state.cartData[index].quantity -= 1;
            state.itemTotal -= action.payload.protein.price;
            state.totalQuantity -= 1;

            if(state.cartData[index].quantity === 0){
                state.cartData = state.cartData.filter((item) => {
                    return !(item.baseDish === action.payload.baseDish && item.preparationStyle === action.payload.preparationStyle && item.protein.type === action.payload.protein.type)
                });
            }
        }
    }
});

export default cartSlice.reducer;
export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;
