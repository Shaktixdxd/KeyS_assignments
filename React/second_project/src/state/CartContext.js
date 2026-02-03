
import React, { createContext, useContext, useMemo, useReducer } from "react";

const CartContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const item = action.payload;
      const existing = state.items.find((i) => i.id === item.id);
      let items;
      if (existing) items = state.items.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      else items = [...state.items, { ...item, qty: 1 }];
      return { ...state, items };
    }
    case "REMOVE":
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };
    case "INC":
      return { ...state, items: state.items.map((i) => (i.id === action.payload ? { ...i, qty: i.qty + 1 } : i)) };
    case "DEC":
      return {
        ...state,
        items: state.items.map((i) => (i.id === action.payload ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0),
      };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  const total = useMemo(
    () =>
      state.items.reduce(
        (acc, cur) => {
          acc.qty += cur.qty;
          acc.amount += cur.price * cur.qty;
          return acc;
        },
        { qty: 0, amount: 0 }
      ),
    [state.items]
  );

  const value = {
    items: state.items,
    total,
    add: (product) => dispatch({ type: "ADD", payload: product }),
    remove: (id) => dispatch({ type: "REMOVE", payload: id }),
    inc: (id) => dispatch({ type: "INC", payload: id }),
    dec: (id) => dispatch({ type: "DEC", payload: id }),
    clear: () => dispatch({ type: "CLEAR" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
