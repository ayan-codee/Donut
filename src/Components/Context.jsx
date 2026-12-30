import React, { createContext, useEffect, useRef, useState } from 'react'
import Products from '../Data/Products.json';

export const AllContext = createContext();

const Context = ({ children }) => {

    const [cart, setcart] = useState(()=>{
        const savedCart = localStorage.getItem("donut-cart");
        return savedCart ? JSON.parse(savedCart) : []
    });

    useEffect(()=>{
        localStorage.setItem("donut-cart", JSON.stringify(cart));
    },[cart])

  const [toast, setToast] = useState(null);
const toastTimer = useRef(null);

const showToast = (msg, type = "success") => {

    clearTimeout(toastTimer.current);

    setToast({ msg, type, open: true });

    toastTimer.current = setTimeout(() => {
        setToast(null);
    }, 2000);
};
    const addToCart = (product) => {
          showToast("Product added...")

        setcart((prev) => {
            const existProduct = prev.find(prod => prod.id == product.id);

            if (existProduct) {
                showToast("Product already is in cart....","error")
                
            return prev
            }
            return [...prev, { ...product, quantity: 1 }];   
        })
    }

    const increaseCart = (id)=>{
        setcart((prev)=>{
            return prev.map((item)=>{
            return item.id == id ? {...item, quantity: item.quantity + 1}:
            item
            })
        })
    }

        const decreaseCart = (id)=>{
        setcart((prev)=>{
            return prev.map((item)=>{
            return item.id == id ? {...item, quantity: item.quantity - 1}:
            item
            }).filter((item)=> item.quantity > 0)
        })
    }

    const clearCart = ()=>{
        setcart([]);
        showToast("Cart Cleared!")
    }

    const removeItem = (id)=>{
        setcart((prev)=>prev.filter((item)=>item.id !== id));
        showToast("product removed!")
    }

    return (
        <AllContext value={{ cart,setcart, addToCart, Products, toast, setToast, increaseCart,decreaseCart,clearCart,removeItem }}>
            {children}
        </AllContext>
    )
}

export default Context