import { createFileRoute, Link } from '@tanstack/react-router';
import { ProductCard } from '@/components/store/product-card';
import { useStore } from '@/components/store/store-context';
import { products } from '@/lib/products';
export const Route=createFileRoute('/wishlist')({head:()=>({meta:[{title:'Wishlist — ShopScale'},{name:'description',content:'Your saved ShopScale products.'},{property:'og:title',content:'Wishlist — ShopScale'},{property:'og:description',content:'Shop your favourite products.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:Wishlist});
function Wishlist(){const {wishlist}=useStore();const list=products.filter(p=>wishlist.includes(p.id));return <div className="container section"><h1 className="page-title">My Wishlist</h1>{list.length?<div className="product-grid">{list.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="empty-state">Nothing saved yet. <Link to="/shop" search={{q:undefined,category:undefined}}>Browse products</Link></div>}</div>}
