import { createContext, useContext, useReducer } from 'react';

// Состояние корзины: список позиций, общая сумма и общее количество
const CartStateContext = createContext(null);
const CartDispatchContext = createContext(null);

const initialState = {
  items: [],      // [{ id, title, type, size, price, imageUrl, count }]
  totalPrice: 0,
  totalCount: 0,
};

// Редьюсер — вся логика изменения корзины
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const item = action.payload;

      // ищем позицию с таким же id + типом теста + размером
      const existingIndex = state.items.findIndex(
        (i) =>
          i.id === item.id &&
          i.type === item.type &&
          i.size === item.size
      );

      let newItems;
      if (existingIndex >= 0) {
        // увеличиваем count у существующей
        newItems = state.items.map((i, index) =>
          index === existingIndex ? { ...i, count: i.count + 1 } : i
        );
      } else {
        newItems = [...state.items, { ...item, count: 1 }];
      }

      const totalCount = newItems.reduce((sum, i) => sum + i.count, 0);
      const totalPrice = newItems.reduce((sum, i) => sum + i.price * i.count, 0);

      return { items: newItems, totalPrice, totalCount };
    }

    case 'DECREMENT_ITEM': {
      const { id, type, size } = action.payload;

      const newItems = state.items
        .map((i) =>
          i.id === id && i.type === type && i.size === size
            ? { ...i, count: i.count - 1 }
            : i
        )
        .filter((i) => i.count > 0); // удаляем, если стало 0

      const totalCount = newItems.reduce((sum, i) => sum + i.count, 0);
      const totalPrice = newItems.reduce((sum, i) => sum + i.price * i.count, 0);

      return { items: newItems, totalPrice, totalCount };
    }

    case 'REMOVE_ITEM': {
      const { id, type, size } = action.payload;

      const newItems = state.items.filter(
        (i) => !(i.id === id && i.type === type && i.size === size)
      );

      const totalCount = newItems.reduce((sum, i) => sum + i.count, 0);
      const totalPrice = newItems.reduce((sum, i) => sum + i.price * i.count, 0);

      return { items: newItems, totalPrice, totalCount };
    }

    case 'CLEAR_CART': {
      return { items: [], totalPrice: 0, totalCount: 0 };
    }

    default:
      return state;
  }
}

// Провайдер, оборачиваем им приложение
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CartStateContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartStateContext.Provider>
  );
}

// Хуки для доступа к состоянию и действиям корзины
export function useCartState() {
  const ctx = useContext(CartStateContext);
  if (!ctx) throw new Error('useCartState must be used within CartProvider');
  return ctx;
}

export function useCartDispatch() {
  const ctx = useContext(CartDispatchContext);
  if (!ctx) throw new Error('useCartDispatch must be used within CartProvider');
  return ctx;
}