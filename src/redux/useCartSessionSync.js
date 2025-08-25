import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCart } from '../redux/cartSlice';

export function useCartSessionSync() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);

  // Load cart from sessionStorage on mount
  useEffect(() => {
    const stored = sessionStorage.getItem('cart');
    if (stored) {
      try {
        dispatch(setCart(JSON.parse(stored)));
      } catch {}
    }
    // eslint-disable-next-line
  }, [dispatch]);

  // Save cart to sessionStorage on change
  useEffect(() => {
    sessionStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);
}
