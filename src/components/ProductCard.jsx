function ProductCard({product, onAddToCart}) {
  return(
    <div>
      <img src="{image}" alt="{name}" width="250" />

      <h2>{product.name}</h2>

      {/*<p>
        ${price.toLocaleString("es-CO")}
      </p>*/}

      <button onClick={() => onAddToCart(product)}>
        Agregar al Carrito
      </button>
    </div>
  )
}

export default ProductCard