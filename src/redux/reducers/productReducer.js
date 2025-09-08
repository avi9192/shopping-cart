import { ActionTypes } from "../constant/action-types";

const initialState = {
    products: [ ], 
};

export const productReducer = (state=initialState , {type,payload}) => { 
    switch (type) {
        case ActionTypes.SET_PRODUCTS: 
            return {...state, products: payload}; // Set the products in the state
        default:
            return state;
    }
}

export const selectedProductReducer = (state={}, {type,payload}) => {
    switch (type) {
        case ActionTypes.SELECTED_PRODUCT:
            return {...state, ...payload}; // Set the selected product in the state
        case ActionTypes.REMOVE_SELECTED_PRODUCT:
            return {}; // Set the selected product in the state
        default:
            return state;
    }
}   