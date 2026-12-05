import { createFileRoute, Link, notFound, useNavigate } from '@tanstack/react-router';
import { BadgeCheck, Check, Heart, Minus, Plus, RotateCcw, Star, Truck, Wallet } from 'lucide-react';
import { useRef, useState } from 'react';
import { flyToCart } from '@/lib/fx';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/store/product-card';
import { useStore } from '@/components/store/store-context';
import { money, products } from '@/lib/products';
export const Route=createFileRoute('/product/$id')({loader:({params})=>{const product=products.find(p=>p.id===Number(params.id));if(!product)throw notFound();return product},head:({loaderData})=>({meta:[{title:loaderData?`${loaderData.name} — ShopKaro`:'Product unavailable — ShopKaro'},{name:'description',content:loaderData?.shortDescription??'Product details on ShopKaro.'},{property:'og:title',content:loaderData?`${loaderData.name} — ShopKaro`:'Product unavailable'},{property:'og:description',content:loaderData?.shortDescription??'Product details on ShopKaro.'},{property:'og:type',content:'product'},{name:'twitter:card',content:'summary_large_image'}]}),component:ProductPage});
function ProductPage(){const p=Route.useLoaderData();const [qty,setQty]=useState(1);const gallery=[p.image,...p.images.filter(i=>i!==p.image)];const [active,setActive]=useState(0);const {add,toggleWish,wishlist}=useStore();const navigate=useNavigate();const mainImg=useRef<HTMLImageElement>(null);
 const main=gallery[active]??p.image;
 return <div className="container section" key={p.id}><div className="breadcrumbs"><Link to="/">Home</Link> / <Link to="/shop" search={{category:p.category,q:undefined}}>{p.category}</Link> / {p.name}</div>
 <div className="detail-panel">
  <div className="gallery"><div className="detail-image"><img ref={mainImg} key={main} className={p.fit==='cover'?'swap cover':'swap'} src={main} alt={p.name}/>{p.discount>0&&<span className="discount-tag">−{p.discount}%</span>}</div><div className="thumbs">{gallery.map((g,i)=><button key={g} className={i===active?'active':''} onClick={()=>setActive(i)} aria-label={`Show image ${i+1}`}><img src={g} alt="" className={p.fit==='cover'?'cover':undefined}/></button>)}</div>{p.credit&&<p className="photo-credit">Photo: <a href={p.credit.url} target="_blank" rel="noreferrer">{p.credit.author}</a> · {p.credit.license}</p>}</div>
  <div className="detail-copy">
   <span className="product-brand big-brand">{p.brand} · {p.category}</span>
   <h1>{p.name}</h1>
   <div className="rating big"><Star fill="currentColor"/> {p.rating.toFixed(1)} <span className="text-muted-foreground">· {p.reviewCount} ratings</span><span className={p.stock<10?'stock low':'stock'}>{p.stock<10?`Only ${p.stock} left`:'In stock'}</span></div>
   <p className="short-desc">{p.shortDescription}</p>
   <div className="price-box"><strong>{money(p.price)}</strong><div><del>{money(p.oldPrice)}</del><span>You save {money(p.oldPrice-p.price)} ({p.discount}%)</span></div></div>
   <ul className="highlights">{p.highlights.map(h=><li key={h}><Check/>{h}</li>)}</ul>
   <div className="qty-row"><span>Quantity</span><div className="quantity"><Button variant="ghost" aria-label="Decrease quantity" onClick={()=>setQty(Math.max(1,qty-1))}><Minus/></Button><b>{qty}</b><Button variant="ghost" aria-label="Increase quantity" onClick={()=>setQty(Math.min(p.stock,qty+1))}><Plus/></Button></div></div>
   <div className="buy-row"><Button size="lg" variant="outline" onClick={()=>{flyToCart(mainImg.current);add(p.id,qty);}}>Add to Cart</Button><Button size="lg" onClick={()=>{add(p.id,qty);void navigate({to:'/checkout'});}}>Buy Now</Button><Button size="icon" variant="outline" aria-label="Save to wishlist" onClick={()=>toggleWish(p.id)}><Heart fill={wishlist.includes(p.id)?'currentColor':'none'}/></Button></div>
   <div className="delivery-box"><div><Truck/><span><b>Delivery in 2–4 days</b>Free delivery on orders above Rs. 5,000</span></div><div><Wallet/><span><b>Cash on Delivery</b>Pay when your order arrives</span></div><div><RotateCcw/><span><b>7-day easy returns</b>Change of mind accepted</span></div><div><BadgeCheck/><span><b>100% genuine</b>Sourced from trusted brands</span></div></div>
  </div>
 </div>
 <div className="desc-panel"><h2>Product details</h2><p>{p.description}</p></div>
 <div className="section-head plain"><h2>More in {p.category}</h2></div><div className="product-grid">{products.filter(x=>x.category===p.category&&x.id!==p.id).slice(0,6).map(x=><ProductCard key={x.id} product={x}/>)}</div></div>}
