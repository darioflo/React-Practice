import { useMemo, useState } from 'react';
import type { DrinkSearchResponse, Product } from '../../types/Product';
import { apiDrinks } from '../../api/axiosConfig';
import './ProductSearch.css';
import Listproducts from './ListProducts/ListProducts';

export default function ProductSeacrh() {
  const [product, setProduct] = useState<string>('');
  const [products, setProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState<string>('');

  const getProducts = async () => {
    try {
      const response = await apiDrinks.get<DrinkSearchResponse>('/search.php', {
        params: { s: product.trim().toLowerCase() }
      });
      setProducts(response.data.drinks ?? []);
    } catch (error) {
      console.log(error);
    }
  };

  const filterProducts = useMemo(() => {
    console.log('Calculando');
    return products.filter(product =>
      filter.length
        ? product.strCategory?.trim().toLowerCase() ===
          filter.trim().toLowerCase()
        : true
    );
  }, [products, filter]);

  return (
    <section className='product-search'>
      <div className='inputsearch product-search__form'>
        <label className='product-search__label' htmlFor='drink-search'>
          Nombre del cóctel:
        </label>
        <input
          className='product-search__input'
          id='drink-search'
          type='text'
          placeholder='Ej. Margarita'
          value={product}
          onChange={event => setProduct(event.target.value)}
        />
        <button
          className='search product-search__button'
          onClick={() => getProducts()}
        >
          Buscar
        </button>
      </div>
      <div className='inputsearch product-search__form'>
        <label className='product-search__label' htmlFor='drink-search'>
          Filtrar por:
        </label>
        <input
          className='product-search__input'
          id='drink-search'
          type='text'
          placeholder='Ej. Cocktail'
          value={filter}
          onChange={event => setFilter(event.target.value)}
        />
      </div>
      <div className='listProducts product-search__results'>
        <p>Productos encontrados: {filterProducts.length}</p>
        <Listproducts products={filterProducts} />
      </div>
    </section>
  );
}
