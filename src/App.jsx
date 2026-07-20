import { useEffect, useState } from "react";
import Home from "./pages/Home";

function App() {
  const [cart, setCart] = useState([])

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

   const addToCart = (product) => {
    const existingProduct = cart.find(carProduct => carProduct.id === product.id)
    if(existingProduct){
      const updatedCart = cart.map(carProduct => {
        if(carProduct.id === product.id){
          return {
            ...carProduct,
            quantity: carProduct.quantity + 1
          }
        }
        return carProduct
      })
      setCart(updatedCart)
    }else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1
        }
      ])
    }
  }

  const removeFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id)
    setCart(updatedCart)
  }

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) => {
      if(item.id === id) {
        return {
          ...item,
          quantity: item.quantity + 1,
        }
      }
      return item
    })
    setCart(updatedCart)
  }

  const decreaseQuantity = (id) => {
    const existingProduct = cart.find(item => item.id === id)
    if(!existingProduct) return
    if(existingProduct.quantity === 1){
      const updatedCart = cart.filter((item) => item.id !== id)
      setCart(updatedCart)
    } else if (existingProduct.quantity > 1){
      const updatedCart = cart.map((item => {
        if(item.id === id){
          return {
            ...item,
            quantity: item.quantity - 1
          }
        }
        return item
      }))
      setCart(updatedCart)
    }
  }

  return(
    <>
    <Home 
    cart={cart}
    setCart={setCart}
    addToCart={addToCart}
    removeFromCart={removeFromCart}
    increaseQuantity={increaseQuantity}
    decreaseQuantity={decreaseQuantity}
    />
    </>
  )
}

export default App