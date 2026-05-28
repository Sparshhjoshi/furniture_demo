import { createContext, useContext, useReducer, useEffect } from 'react';
import { COUPONS } from '../data/mockData';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.id === action.payload.id && i.selectedColor === action.payload.selectedColor);
      if (existing) {
        return { ...state, items: state.items.map(i =>
          i.id === action.payload.id && i.selectedColor === action.payload.selectedColor
            ? { ...i, qty: i.qty + (action.payload.qty || 1) } : i
        )};
      }
      return { ...state, items: [...state.items, { ...action.payload, qty: action.payload.qty || 1 }] };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => !(i.id === action.payload.id && i.selectedColor === action.payload.selectedColor)) };
    case 'UPDATE_QTY':
      if (action.payload.qty <= 0) {
        return { ...state, items: state.items.filter(i => !(i.id === action.payload.id && i.selectedColor === action.payload.selectedColor)) };
      }
      return { ...state, items: state.items.map(i =>
        i.id === action.payload.id && i.selectedColor === action.payload.selectedColor
          ? { ...i, qty: action.payload.qty } : i
      )};
    case 'APPLY_COUPON': {
      const coupon = COUPONS.find(c => c.code === action.payload && c.status === 'active');
      if (!coupon) return { ...state, couponError: 'Invalid or expired coupon code.' };
      return { ...state, coupon, couponError: null };
    }
    case 'REMOVE_COUPON':
      return { ...state, coupon: null, couponError: null };
    case 'CLEAR_CART':
      return { ...state, items: [], coupon: null, couponError: null };
    case 'LOAD':
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

const initialState = { items: [], coupon: null, couponError: null };

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem('lwl_cart');
      return saved ? { ...init, ...JSON.parse(saved) } : init;
    } catch { return init; }
  });

  useEffect(() => {
    localStorage.setItem('lwl_cart', JSON.stringify({ items: state.items, coupon: state.coupon }));
  }, [state.items, state.coupon]);

  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = state.coupon
    ? state.coupon.type === 'percent'
      ? Math.min(Math.round(subtotal * state.coupon.value / 100), state.coupon.maxDiscount)
      : subtotal >= state.coupon.minOrder ? state.coupon.value : 0
    : 0;
  const deliveryFee = subtotal > 25000 ? 0 : 799;
  const gst = Math.round((subtotal - discount) * 0.18);
  const total = subtotal - discount + deliveryFee + gst;
  const itemCount = state.items.reduce((sum, i) => sum + i.qty, 0);

  const addItem = (product, qty = 1, selectedColor = null) =>
    dispatch({ type: 'ADD_ITEM', payload: { ...product, qty, selectedColor: selectedColor || (product.color?.[0] ?? null) } });
  const removeItem = (id, selectedColor) => dispatch({ type: 'REMOVE_ITEM', payload: { id, selectedColor } });
  const updateQty = (id, qty, selectedColor) => dispatch({ type: 'UPDATE_QTY', payload: { id, qty, selectedColor } });
  const applyCoupon = (code) => dispatch({ type: 'APPLY_COUPON', payload: code });
  const removeCoupon = () => dispatch({ type: 'REMOVE_COUPON' });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  return (
    <CartContext.Provider value={{
      items: state.items, coupon: state.coupon, couponError: state.couponError,
      subtotal, discount, deliveryFee, gst, total, itemCount,
      addItem, removeItem, updateQty, applyCoupon, removeCoupon, clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
