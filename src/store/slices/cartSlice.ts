import { createSlice } from "@reduxjs/toolkit";

interface CartItem {
    id: number,
    qty: number
};

interface Cart {
    id: number,
    products: CartItem[]
};

const stored = localStorage.getItem("Products");
const productsLocal = stored && JSON.parse(stored);

const initialState: Cart = {
    id: (productsLocal === null) || (!productsLocal) ? 0 : productsLocal.id,
    products: (productsLocal === null) || (!productsLocal) ? [] : productsLocal.products
}

const cartSlice = createSlice({
    name: "cartSlice",
    initialState: initialState,
    reducers: {
        addCart: (state, action) => {
            if((productsLocal === null || !productsLocal.id) && state.id === 0) {
                state.id = 1;
                state.products.push(action.payload);
                localStorage.setItem("Products", JSON.stringify(state));
            }
            else {
                const existedProduct = state.products.find((p:CartItem) => p.id === action.payload.id);

                if (existedProduct) {
                    existedProduct.qty += action.payload.qty;
                } else {
                    state.products.push(action.payload);
                }

                localStorage.setItem("Products", JSON.stringify(state));
            }
        },
        removeCart: (state, action) => {
            if(!state.products.length) {
                state.id = 0;
                console.log("if")
            } else {
                const filteredProd = state.products.filter((pr:CartItem) => pr.id !== action.payload.id);
                state.products = filteredProd;
                console.log(state.products)
            }
            localStorage.setItem("Products", JSON.stringify(state));
        }
    }
})

export const {addCart, removeCart} = cartSlice.actions;
export default cartSlice.reducer;