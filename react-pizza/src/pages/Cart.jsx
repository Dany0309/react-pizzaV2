import { Link } from 'react-router-dom';
import { CartItem } from '../components/CartItem';
import { EmptyCart } from '../components/EmptyCart';
import { useCartDispatch, useCartState } from '../context/CartContext';

export function Cart() {
  const { items, totalCount, totalPrice } = useCartState();
  const dispatch = useCartDispatch();

  function handleClear() {
    if (window.confirm('Очистить корзину полностью?')) {
      dispatch({ type: 'CLEAR_CART' });
    }
  }

  if (!totalCount) {
    // если корзина пустая — отдельная страница (3-й макет)
    return (
      <div className="content">
        <div className="container container--cart">
          <EmptyCart />
        </div>
      </div>
    );
  }

  return (
    <div className="content">
      <div className="container container--cart">
        <div className="cart">
          <div className="cart__top">
            <h2 className="content__title">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.333 16.333C6.701 16.333 7 16.034 7 15.666C7 15.298 6.701 15 6.333 15C5.965 15 5.667 15.298 5.667 15.666C5.667 16.034 5.965 16.333 6.333 16.333Z"
                  stroke="#FE5F1E"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.333 16.333C14.701 16.333 15 16.034 15 15.666C15 15.298 14.701 15 14.333 15C13.965 15 13.667 15.298 13.667 15.666C13.667 16.034 13.965 16.333 14.333 16.333Z"
                  stroke="#FE5F1E"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.78 4.667H16.333L15.42 10.39C15.359 10.772 15.168 11.121 14.88 11.378C14.593 11.635 14.228 11.783 13.847 11.8H7.053C6.672 11.783 6.307 11.635 6.02 11.378C5.732 11.121 5.541 10.772 5.48 10.39L4.333 3.333H2"
                  stroke="#FE5F1E"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Корзина
            </h2>
            <button className="cart__clear" onClick={handleClear}>
              <span>Очистить корзину</span>
            </button>
          </div>

          <div className="cart__items">
            {items.map((item) => (
              <CartItem
                key={`${item.id}_${item.type}_${item.size}`}
                {...item}
              />
            ))}
          </div>

          <div className="cart__bottom">
            <div className="cart__bottom-details">
              <span>
                Всего пицц: <b>{totalCount} шт.</b>
              </span>
              <span>
                Сумма заказа: <b>{totalPrice} ₽</b>
              </span>
            </div>
            <div className="cart__bottom-buttons">
              <Link
                to="/"
                className="button button--outline button--add go-back-btn"
              >
                <span>Вернуться назад</span>
              </Link>
              <button
                className="button pay-btn"
                onClick={() => alert('Оплата для примера не реализована')}
              >
                <span>Оплатить сейчас</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}