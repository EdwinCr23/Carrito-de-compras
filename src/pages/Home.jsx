import products from "../data/products"
import ProductCard from "../components/ProductCard"
import Cart from "../components/Cart"

function Home({cart, addToCart, removeFromCart, increaseQuantity, decreaseQuantity}) {
  return(
    <div>
      <h1>Car Shop</h1>

      {products.map((product) => (
        <ProductCard 
        key={product.id}
        product={product}
        onAddToCart={addToCart}
        />
      ))}
      <Cart 
      cart={cart}
      addToCart={addToCart}
      removeFromCart={removeFromCart}
      increaseQuantity={increaseQuantity}
      decreaseQuantity={decreaseQuantity}
      />
    </div>
  )
}

export default Home