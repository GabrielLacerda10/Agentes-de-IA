import { products } from '../data/products.js';

export default function App() {
  return (
    <main>
      <h1>Vitrine de carros</h1>
      <p>Esta página é uma demonstração da futura vitrine da loja.</p>
      <section aria-labelledby="products-title">
        <h2 id="products-title">Ve?culos em destaque</h2>
        <p>Os produtos abaixo são ilustrativos e não representam ofertas reais.</p>
        <ul className="product-grid">
          {products.map((product) => (
            <li key={product.id}>
              <article className="product-card">
                <img src={product.image} alt={product.imageAlt} width="400" height="300" />
                <div className="product-content">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
