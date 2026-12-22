import { useReducer } from 'react';
import './CarShop.css';
interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}
const initialState: Product[] = [
  { id: 1, name: 'Teclado mecánico', price: 80, quantity: 1 },
  { id: 2, name: 'Ratón inalámbrico', price: 35, quantity: 2 },
  { id: 3, name: 'Monitor 27 pulgadas', price: 250, quantity: 1 }
];
type Actions =
  | {
      action: 'ADD_PRODUCT';
      element: {
        name: string;
        price: number;
        quantity: number;
      };
    }
  | {
      action: 'REMOVE_PRODUCT';
      element: { id: number };
    }
  | {
      action: 'INCREASE_QUANTITY';
      element: { id: number; quantity: number };
    }
  | {
      action: 'DECREASE_QUANTITY';
      element: { id: number; quantity: number };
    };

export default function CarShop() {
  const [products, dispatchProducts] = useReducer(
    reducerProducts,
    initialState
  );

  function reducerProducts(state: Product[], action: Actions): Product[] {
    switch (action.action) {
      case 'ADD_PRODUCT':
        return [
          ...state,
          {
            id: Date.now(),
            name: action.element.name,
            price: action.element.price,
            quantity: action.element.quantity
          }
        ];
      case 'REMOVE_PRODUCT':
        return state.filter(product => product.id !== action.element.id);

      case 'INCREASE_QUANTITY':
        return state.map(product =>
          product.id === action.element.id
            ? {
                ...product,
                quantity: product.quantity + action.element.quantity
              }
            : product
        );
      case 'DECREASE_QUANTITY': {
        const product = state.find(product => product.id === action.element.id);
        if (!product) return state;

        const quantity = product.quantity - action.element.quantity;
        if (quantity <= 0) {
          return state.filter(product => product.id !== action.element.id);
        }

        return state.map(product =>
          product.id === action.element.id ? { ...product, quantity } : product
        );
      }
      default:
        return state;
    }
  }

  return (
    <main className='cart-page'>
      <section className='cart-container'>
        <header className='cart-header'>
          <div>
            <span className='cart-tag'>REACT HOOKS</span>
            <h2>Carrito de compras</h2>
            <p>Administra tus productos y controla tu compra.</p>
          </div>

          <div className='cart-header__icon'>🛒</div>
        </header>
        <section className='cart-summary'>
          <article className='cart-summary__card'>
            <span>Productos diferentes</span>
            <strong>{products.length}</strong>
          </article>
          <article className='cart-summary__card'>
            <span>Artículos en carrito</span>
            <strong>
              {products.reduce((acumulador, producto) => {
                return (acumulador += producto.quantity);
              }, 0)}
            </strong>
          </article>
          <article className='cart-summary__card cart-summary__card--total'>
            <span>Importe total</span>$
            <strong>
              {products.reduce((acumulador, producto) => {
                return (acumulador += producto.price * producto.quantity);
              }, 0)}
            </strong>
          </article>
        </section>
        <section className='cart-products'>
          <div className='cart-products__header'>
            <div>
              <h3>Mis productos</h3>
              <p>Gestiona las cantidades de cada artículo.</p>
            </div>
          </div>

          <div className='cart-products__list'>
            {products.map(
              product =>
                product.quantity > 0 && (
                  <article className='cart-product'>
                    <div className='cart-product__info'>
                      <h4>{product.name}</h4>
                      <span>${product.price}</span>
                    </div>

                    <div className='cart-product__quantity'>
                      <button
                        type='button'
                        aria-label='Disminuir cantidad'
                        onClick={() =>
                          dispatchProducts({
                            action: 'DECREASE_QUANTITY',
                            element: { id: product.id, quantity: 1 }
                          })
                        }
                      >
                        −
                      </button>
                      <p>
                        Cantidad: <strong>{product.quantity}</strong>
                      </p>
                      <button
                        type='button'
                        aria-label='Aumentar cantidad'
                        onClick={() =>
                          dispatchProducts({
                            action: 'INCREASE_QUANTITY',
                            element: { id: product.id, quantity: 1 }
                          })
                        }
                      >
                        +
                      </button>
                    </div>

                    <div className='cart-product__subtotal'>
                      <span>Subtotal</span>
                      <strong>${product.price * product.quantity}</strong>
                    </div>
                    <button
                      type='button'
                      className='cart-product__delete'
                      aria-label='Eliminar producto'
                      onClick={() =>
                        dispatchProducts({
                          action: 'REMOVE_PRODUCT',
                          element: { id: product.id }
                        })
                      }
                    >
                      ×
                    </button>
                  </article>
                )
            )}
          </div>
          {products.length === 0 && <p>No hay productos agregados</p>}
        </section>
        <footer className='cart-footer'>
          <span>Total de la compra</span>
          <strong>
            $
            {products.reduce((acumulador, producto) => {
              return (acumulador += producto.price * producto.quantity);
            }, 0)}
          </strong>
        </footer>
      </section>
    </main>
  );
}
