import React, { createContext, useReducer, useContext } from 'react';

const CartContext = createContext();

const initialState = {
items: [],
isOpen: false,
};

// Helper to uniquely identify a size/color variant of a product
const getCartKey = (item) => `${item.id}-${item.selectedSize}-${item.selectedColor}`;

const cartReducer = (state, action) => {
switch (action.type) {
case 'ADD_ITEM': {
const newItem = action.payload;
const existingItemIndex = state.items.findIndex(
item => getCartKey(item) === getCartKey(newItem)
);

if (existingItemIndex >= 0) {
const updatedItems = [...state.items];
updatedItems[existingItemIndex].quantity += newItem.quantity;
return { ...state, items: updatedItems };
}
return { ...state, items: [...state.items, newItem] };
}
case 'UPDATE_QUANTITY': {
const { item, quantity } = action.payload;
const existingItemIndex = state.items.findIndex(i => getCartKey(i) === getCartKey(item));

if (existingItemIndex >= 0) {
const updatedItems = [...state.items];
updatedItems[existingItemIndex].quantity = quantity;
return { ...state, items: updatedItems };
}
return state;
}
case 'REMOVE_ITEM': {
const itemToRemove = action.payload;
return {
...state,
items: state.items.filter(item => getCartKey(item) !== getCartKey(itemToRemove))
};
}
case 'TOGGLE_CART':
return { ...state, isOpen: !state.isOpen };
case 'CLOSE_CART':
return { ...state, isOpen: false };
default:
return state;
}
};

export const CartProvider = ({ children }) => {
const [state, dispatch] = useReducer(cartReducer, initialState);

return (
<CartContext.Provider value={{ state, dispatch }}>
{children}
</CartContext.Provider>
);
};

export const useCart = () => useContext(CartContext);


