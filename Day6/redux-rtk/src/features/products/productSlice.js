import { createSlice } from "@reduxjs/toolkit";
import productAPIClient from "../../services/product-api-client";

export const productSlice = createSlice({
    name: 'products',
    initialState: {
        items: [],
        status: 'idle',
        error: null
    },
    reducers: {
        setProducts: (state, action) => {
            state.items = action.payload.data;
            state.status = action.payload.status;
            state.error = action.payload.error;
        },
        setProductsFailed: (state, action) => {
            state.status = action.payload.status;
            state.error = action.payload.error;
        }
    }
});

export const fetchProducts = () => async (dispatch) => {
    try {
        const products = await productAPIClient.getAllProducts();
        dispatch(setProducts({ data: products, status: "success", error: null }));
    }
    catch (err) {
        dispatch(setProductsFailed({ status: "failed", error: err }));
    }
}

export const { setProducts, setProductsFailed } = productSlice.actions;

export default productSlice.reducer;