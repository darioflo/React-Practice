import type { ListProductsProps } from '../../../types/Product';
import './ListProducts.css';

export default function Listproducts({ products }: ListProductsProps) {
  return (
    <section className='drink-list'>
      {products.length === 0 ? (
        <div className='no-products'>
          <p className='no-products__text'>Sin productos para mostrar</p>
        </div>
      ) : (
        products.map(product => (
          <article className='drink-card' key={product.idDrink}>
            <h3 className='drink-card__title'>{product.strDrink}</h3>
            <div className='drink-card__details'>
              <h4 className='drink-card__detail'>{product.strGlass}</h4>
              <h4 className='drink-card__detail'>{product.strCategory}</h4>
              <h4 className='drink-card__detail'>{product.strAlcoholic}</h4>
            </div>
            <div className='image-drink'>
              {product.strDrinkThumb && (
                <img
                  className='drink-card__image'
                  src={product.strDrinkThumb}
                  alt={product.strDrink}
                />
              )}
            </div>
            <div className='drink-card__ingredients'>
              <p className='drink-card__ingredient'>{product.strIngredient1}</p>
              <p className='drink-card__ingredient'>{product.strIngredient2}</p>
              <p className='drink-card__ingredient'>{product.strIngredient3}</p>
            </div>
            <div className='drink-card__instructions'>
              <h4 className='drink-card__section-title'>Instrucciones</h4>
              <p className='drink-card__instructions-text'>
                {product.strInstructionsES}
              </p>
            </div>
          </article>
        ))
      )}
    </section>
  );
}
