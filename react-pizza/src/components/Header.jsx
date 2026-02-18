import { Link, useLocation } from 'react-router-dom';
import { useCartState } from '../context/CartContext';

export function Header() {
  const { totalPrice, totalCount } = useCartState();
  const location = useLocation();
  const isCartPage = location.pathname === '/cart';

  return (
    <header className="header">
      <Link to="/" className="header__logo">
        <div className="header__logo-icon">🍕</div>
        <div className="header__logo-text">
          <h1>REACT PIZZA</h1>
          <p>самая вкусная пицца во вселенной</p>
        </div>
      </Link>

      {!isCartPage && (
        <Link to="/cart" className="button button--cart">
          <span>{totalPrice} ₽</span>
          <div className="button__delimiter" />
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.333 16.333C6.701 16.333 7 16.034 7 15.666C7 15.298 6.701 15 6.333 15C5.965 15 5.667 15.298 5.667 15.666C5.667 16.034 5.965 16.333 6.333 16.333Z"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M14.333 16.333C14.701 16.333 15 16.034 15 15.666C15 15.298 14.701 15 14.333 15C13.965 15 13.667 15.298 13.667 15.666C13.667 16.034 13.965 16.333 14.333 16.333Z"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4.78 4.667H16.333L15.42 10.39C15.359 10.772 15.168 11.121 14.88 11.378C14.593 11.635 14.228 11.783 13.847 11.8H7.053C6.672 11.783 6.307 11.635 6.02 11.378C5.732 11.121 5.541 10.772 5.48 10.39L4.333 3.333H2"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{totalCount}</span>
        </Link>
      )}
    </header>
  );
}