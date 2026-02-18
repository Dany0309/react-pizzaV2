import { useCartDispatch } from '../context/CartContext';

export function CartItem({ id, title, type, size, price, imageUrl, count }) {
  const dispatch = useCartDispatch();

  function handlePlus() {
    dispatch({
      type: 'ADD_ITEM',
      payload: { id, title, type, size, price, imageUrl },
    });
  }

  function handleMinus() {
    dispatch({
      type: 'DECREMENT_ITEM',
      payload: { id, type, size },
    });
  }

  function handleRemove() {
    if (window.confirm('Удалить эту пиццу из корзины?')) {
      dispatch({
        type: 'REMOVE_ITEM',
        payload: { id, type, size },
      });
    }
  }

  return (
    <div className="cart__item">
      <div className="cart__item-info">
        <img className="cart__item-img" src={imageUrl} alt={title} />
        <div>
          <h3>{title}</h3>
          <p>
            {type} тесто, {size} см.
          </p>
        </div>
      </div>

      <div className="cart__item-count">
        <button
          className="button button--circle cart__item-count-minus"
          onClick={handleMinus}
          disabled={count === 1}
        >
          <span>-</span>
        </button>
        <b>{count}</b>
        <button
          className="button button--circle cart__item-count-plus"
          onClick={handlePlus}
        >
          <span>+</span>
        </button>
      </div>

      <div className="cart__item-price">
        <b>{price * count} ₽</b>
      </div>

      <div className="cart__item-remove">
        <button
          className="button button--circle cart__item-remove-btn"
          onClick={handleRemove}
        >
          <span>×</span>
        </button>
      </div>
    </div>
  );
}