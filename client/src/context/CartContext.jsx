import React from 'react';
import {createContext,useContext,useState} from 'react';
const CartContext=createContext(null);
export function CartProvider({children}){const [cart,setCart]=useState([]);const add=(p)=>setCart(old=>{const found=old.find(x=>x.id===p.id);return found?old.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...old,{...p,qty:1}]});const change=(id,qty)=>setCart(old=>qty<1?old.filter(x=>x.id!==id):old.map(x=>x.id===id?{...x,qty}:x));const count=cart.reduce((s,x)=>s+x.qty,0);const total=cart.reduce((s,x)=>s+x.price*x.qty,0);return <CartContext.Provider value={{cart,add,change,count,total}}>{children}</CartContext.Provider>}
export const useCart=()=>useContext(CartContext);
