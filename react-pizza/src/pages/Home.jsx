import { useMemo, useState } from 'react';
import { pizzas } from '../data/pizzas';
import { Categories } from '../components/Categories';
import { Sort } from '../components/Sort';
import { PizzaBlock } from '../components/PizzaBlock';

export function Home() {
  const [categoryId, setCategoryId] = useState(0);          // фильтр по категории
  const [sortProperty, setSortProperty] = useState('rating'); // поле сортировки

  const filteredAndSortedPizzas = useMemo(() => {
    let arr = [...pizzas];

    // фильтрация
    if (categoryId > 0) {
      arr = arr.filter((pizza) => pizza.category === categoryId);
    }

    // сортировка
    if (sortProperty === 'title') {
      arr.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      // rating или price — по убыванию
      arr.sort((a, b) => b[sortProperty] - a[sortProperty]);
    }

    return arr;
  }, [categoryId, sortProperty]);

  return (
    <div className="content">
      <div className="container">
        <div className="content__top">
          <Categories value={categoryId} onChange={setCategoryId} />
          <Sort value={sortProperty} onChange={setSortProperty} />
        </div>
        <h2 className="content__title">Все пиццы</h2>
        <div className="content__items">
          {filteredAndSortedPizzas.map((pizza) => (
            <PizzaBlock key={pizza.id} {...pizza} />
          ))}
        </div>
      </div>
    </div>
  );
}