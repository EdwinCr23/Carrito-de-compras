function Cart({cart, removeFromCart, increaseQuantity, decreaseQuantity}) {
    const total = cart.reduce((acc, item) => {
        return acc + item.price * item.quantity;
    }, 0)
    return(
        <div>
            <h2>Carrito de Compras</h2>

            {cart.length === 0 ? (
                <p>El Carrito está vacío</p>
            ):(
                cart.map((item) => (
                    <div>
                        <h3>{item.name}</h3>

                        <p>Cantidad: {item.quantity}</p>
                        <button onClick={() => increaseQuantity(item.id)}>+</button>
                        <button onClick={() => decreaseQuantity(item.id)}>-</button>

                        <p>Precio: ${item.price.toLocaleString("es-CO")}</p>

                        <p>Subtotal: ${(item.price * item.quantity).toLocaleString("es-CO")}</p>
                        <button onClick={() => removeFromCart(item.id)}>Eliminar</button>
                        <hr />
                        
                        
                    </div>                  
                ))
            )}
           
            <p>Total: ${total.toLocaleString("es-CO")}</p>
        </div>
    )
}


export default Cart