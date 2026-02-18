import { useState } from 'react';

const sortOptions = [
  { name: 'популярности', sortProperty: 'rating' },
  { name: 'по цене', sortProperty: 'price' },
  { name: 'по алфавиту', sortProperty: 'title' },
];

export function Sort({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const activeOption = sortOptions.find((o) => o.sortProperty === value);

  function handleSelect(option) {
    onChange(option.sortProperty);
    setOpen(false);
  }

  return (
    <div className="sort">
      <div className="sort__label">
        <svg
          className={open ? 'sort__arrow sort__arrow--open' : 'sort__arrow'}
          width="10"
          height="6"
          viewBox="0 0 10 6"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 0.5L5 5.5L0 0.5"
            fill="none"
            stroke="#2C2C2C"
            strokeWidth="1.5"
          />
        </svg>
        <b>Сортировка по:</b>
        <span onClick={() => setOpen(!open)}>{activeOption?.name}</span>
      </div>
      {open && (
        <div className="sort__popup">
          <ul>
            {sortOptions.map((option) => (
              <li
                key={option.sortProperty}
                className={
                  option.sortProperty === value ? 'active' : ''
                }
                onClick={() => handleSelect(option)}
              >
                {option.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}