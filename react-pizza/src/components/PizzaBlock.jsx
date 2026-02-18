import { useState } from 'react';
import { useCartDispatch, useCartState } from '../context/CartContext';

const doughTypes = ['тонкое', 'традиционное'];

export function PizzaBlock({ id, title, price, imageUrl, sizes, types }) {
  const [activeType, setActiveType] = useState(types[0]);
  const [activeSize, setActiveSize] = useState(sizes[0]);

  const dispatch = useCartDispatch();
  const { items } = useCartState();

  // сколько всего штук этой пиццы (с любыми вариантами) в корзине
  const addedCount = items
    .filter((i) => i.id === id)
    .reduce((sum, i) => sum + i.count, 0);

  function handleAddClick() {
    const item = {
      id,
      title,
      price,
      imageUrl,
      type: doughTypes[activeType],
      size: activeSize,
    };
    dispatch({ type: 'ADD_ITEM', payload: item });
  }

  return (
    <div className="pizza-block">
      <img className="pizza-block__image" src={imageUrl} alt={title} />
      <h4 className="pizza-block__title">{title}</h4>
      <div className="pizza-block__selector">
        <ul>
          {doughTypes.map((name, index) => (
            <li
              key={name}
              onClick={() => types.includes(index) && setActiveType(index)}
              className={
                activeType === index
                  ? 'active'
                  : !types.includes(index)
                  ? 'disabled'
                  : ''
              }
            >
              {name}
            </li>
          ))}
        </ul>
        <ul>
          {sizes.map((size) => (
            <li
              key={size}
              onClick={() => setActiveSize(size)}
              className={activeSize === size ? 'active' : ''}
            >
              {size} см.
            </li>
          ))}
        </ul>
      </div>
      <div className="pizza-block__bottom">
        <div className="pizza-block__price">от {price} ₽</div>
        <button className="button button--outline button--add" onClick={handleAddClick}>
          <span>+ Добавить</span>
          {addedCount > 0 && <i>{addedCount}</i>}
        </button>
      </div>
    </div>
  );
}