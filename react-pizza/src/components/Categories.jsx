const categories = [
  'Все',
  'Мясные',
  'Вегетарианская',
  'Гриль',
  'Острые',
  'Закрытые',
];

export function Categories({ value, onChange }) {
  return (
    <div className="categories">
      <ul>
        {categories.map((name, index) => (
          <li
            key={name}
            className={value === index ? 'active' : ''}
            onClick={() => onChange(index)}
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}