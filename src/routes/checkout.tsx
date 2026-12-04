import { createFileRoute, Link } from '@tanstack/react-router';
import { CheckCircle2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useStore } from '@/components/store/store-context';
import { Summary } from './cart';
export const Route=createFileRoute('/checkout')({head:()=>({meta:[{title:'Checkout — ShopScale'},{name:'description',content:'Place your Cash on Delivery order.'},{property:'og:title',content:'Checkout — ShopScale'},{property:'og:description',content:'Fast Cash on Delivery checkout.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:Checkout});
function Checkout(){const {cart,clear}=useStore();const [order,setOrder]=useState('');const submit=(e:FormEvent)=>{e.preventDefault();setOrder(`SS-${Math.floor(100000+Math.random()*900000)}`);clear();};
 if(order)return <div className="container section"><div className="confirmation"><CheckCircle2/><h1>Order confirmed!</h1><p>Your order ID is</p><strong>{order}</strong><p>Pay with cash when your order arrives.</p><Button asChild><Link to="/">Continue shopping</Link></Button></div></div>;
 if(!cart.length)return <div className="container section"><div className="empty-state">Your cart is empty. <Link to="/">Go shopping</Link></div></div>;
 return <div className="container section"><h1 className="page-title">Checkout</h1><form onSubmit={submit} className="cart-layout"><div className="checkout-form"><h2>Delivery information</h2><label>Full name<Input required name="name" autoComplete="name"/></label><label>Phone number<Input required name="phone" type="tel" pattern="[0-9+ -]{10,15}" placeholder="03xx xxxxxxx"/></label><label>Address<Textarea required name="address" placeholder="House, street, area, city"/></label><h2>Payment method</h2><label className="cod"><input type="radio" checked readOnly/> Cash on Delivery</label></div><div><Summary/><Button className="w-full mt-3" size="lg">Place Order</Button></div></form></div>}
