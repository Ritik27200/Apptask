import React, { createContext, useReducer, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CartContext = createContext();

const initialState = {
  items: [],
  totalAmount: 0,
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'LOAD_CART':
      return {
        ...state,
        items: action.payload || [],
        totalAmount: calculateTotal(action.payload || []),
      };

    case 'ADD_TO_CART': {
      const existingItemIndex = state.items.findIndex(item => item.id === action.payload.id);
      let updatedItems;

      if (existingItemIndex > -1) {
        updatedItems = state.items.map((item, index) => 
          index === existingItemIndex 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      } else {
        updatedItems = [...state.items, { ...action.payload, quantity: 1 }];
      }

      return {
        ...state,
        items: updatedItems,
        totalAmount: calculateTotal(updatedItems),
      };
    }

    case 'REMOVE_FROM_CART': {
      const updatedItems = state.items.filter(item => item.id !== action.payload);
      return {
        ...state,
        items: updatedItems,
        totalAmount: calculateTotal(updatedItems),
      };
    }

    case 'INCREASE_QTY': {
      const updatedItems = state.items.map(item => 
        item.id === action.payload 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      );
      return {
        ...state,
        items: updatedItems,
        totalAmount: calculateTotal(updatedItems),
      };
    }

    case 'DECREASE_QTY': {
      const updatedItems = state.items.map(item => 
        item.id === action.payload 
          ? { ...item, quantity: Math.max(1, item.quantity - 1) } 
          : item
      );
      return {
        ...state,
        items: updatedItems,
        totalAmount: calculateTotal(updatedItems),
      };
    }

    case 'CLEAR_CART':
      return initialState;

    default:
      return state;
  }
};

const calculateTotal = (items) => {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from AsyncStorage on mount
  useEffect(() => {
    const loadCart = async () => {
      try {
        const storedCart = await AsyncStorage.getItem('cartItems');
        if (storedCart) {
          dispatch({ type: 'LOAD_CART', payload: JSON.parse(storedCart) });
        }
      } catch (error) {
        console.error('Error loading cart:', error);
      }
    };
    loadCart();
  }, []);

  // Save cart to AsyncStorage whenever it changes
  useEffect(() => {
    const saveCart = async () => {
      try {
        await AsyncStorage.setItem('cartItems', JSON.stringify(state.items));
      } catch (error) {
        console.error('Error saving cart:', error);
      }
    };
    saveCart();
  }, [state.items]);

  const addToCart = (product) => dispatch({ type: 'ADD_TO_CART', payload: product });
  const removeFromCart = (productId) => dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  const increaseQty = (productId) => dispatch({ type: 'INCREASE_QTY', payload: productId });
  const decreaseQty = (productId) => dispatch({ type: 'DECREASE_QTY', payload: productId });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  return (
    <CartContext.Provider value={{ 
      cart: state.items, 
      totalAmount: state.totalAmount,
      addToCart, 
      removeFromCart, 
      increaseQty, 
      decreaseQty, 
      clearCart 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
