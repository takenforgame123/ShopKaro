import { Link, useNavigate } from '@tanstack/react-router';
import { Activity, Heart, Search, ShoppingCart } from 'lucide-react';
import { useState, type FormEvent, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { categories } from '@/lib/products';
import { ServedBadge } from './served-badge';
import { useStore } from './store-context';
export function StoreShell({children}:{children:ReactNode}){
 const {cart,wishlist}=useStore(); const [q,setQ]=useState(''); const navigate=useNavigate(); const count=cart.reduce((s,i)=>s+i.quantity,0);
 const submit=(e:FormEvent)=>{e.preventDefault();void navigate({to:'/shop',search:{q:q.trim()||undefined,category:undefined}});};
 return <div className="min-h-screen bg-background"><div className="top-strip">Everyday deals, delivered to your door · Cash on Delivery nationwide</div><header className="site-header"><div className="container header-row"><Link to="/" className="logo">Shop<span>Scale</span></Link><form onSubmit={submit} className="search-box"><Input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search products, brands and categories" aria-label="Search products"/><Button variant="ghost" aria-label="Search"><Search size={18}/></Button></form><nav className="header-actions"><Link to="/monitor" className="monitor-link"><Activity size={17}/><span>Server Monitor</span></Link><Link to="/wishlist" className="icon-link" aria-label="Wishlist"><Heart size={21}/>{wishlist.length>0&&<b>{wishlist.length}</b>}</Link><Link to="/cart" className="icon-link" aria-label="Cart"><ShoppingCart size={22}/>{count>0&&<b>{count}</b>}</Link></nav></div><nav className="container category-nav">{categories.map(c=><Link key={c} to="/shop" search={{category:c,q:undefined}}>{c}</Link>)}</nav></header><main>{children}</main><footer className="site-footer"><div className="container footer-grid"><div><Link to="/" className="logo footer-logo">Shop<span>Scale</span></Link><p>ShopScale — PDC Project | Damil (Application), Sufiyan (Load Balancer), Arsalan (AWS Cloud)</p></div><div><Link to="/shop" search={{q:undefined,category:undefined}}>All products</Link><Link to="/cart">Cart</Link><Link to="/monitor">Server Monitor</Link></div></div></footer><ServedBadge/></div>;
}
