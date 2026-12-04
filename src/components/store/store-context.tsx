import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import { type CartItem, updateCart } from '@/lib/cart';
import { products } from '@/lib/products';
interface StoreValue { cart: CartItem[]; wishlist: number[]; add: (id: number, quantity?: number) => void; setQuantity: (id: number, quantity: number) => void; toggleWish: (id: number) => void; clear: () => void }
const StoreContext = createContext<StoreValue | null>(null);
export function StoreProvider({children}: {children: ReactNode}) {
 const [cart,setCart] = useState<CartItem[]>([]); const [wishlist,setWishlist] = useState<number[]>([]); const [ready,setReady]=useState(false);
 useEffect(() => { try { const saved: unknown = JSON.parse(localStorage.getItem('shopscale-cart') ?? '[]'); const wishes: unknown = JSON.parse(localStorage.getItem('shopscale-wishlist') ?? '[]'); if(Array.isArray(saved)) { let clean: CartItem[]=[]; for(const item of saved) if(item && typeof item.id==='number' && typeof item.quantity==='number' && Number.isFinite(item.quantity)) clean=updateCart(clean,item.id,item.quantity); setCart(clean); } if(Array.isArray(wishes)) setWishlist(wishes.filter((id: unknown): id is number => typeof id==='number' && products.some(p=>p.id===id))); } catch {} setReady(true); },[]);
 useEffect(()=>{ if(ready) { try { localStorage.setItem('shopscale-cart',JSON.stringify(cart)); localStorage.setItem('shopscale-wishlist',JSON.stringify(wishlist)); } catch {} } },[cart,wishlist,ready]);
 const setQuantity=(id:number,quantity:number)=>setCart(prev=>updateCart(prev,id,quantity));
 const add=(id:number,quantity=1)=>{setCart(prev=>updateCart(prev,id,(prev.find(p=>p.id===id)?.quantity??0)+quantity));toast.success('Added to your cart');};
 const toggleWish=(id:number)=>setWishlist(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);
 return <StoreContext.Provider value={{cart,wishlist,add,setQuantity,toggleWish,clear:()=>setCart([])}}>{children}</StoreContext.Provider>;
}
export function useStore(){ const context=useContext(StoreContext); if(!context) throw new Error('Store provider missing');return context; }
