import { Link } from '@tanstack/react-router';
import { Heart, Star, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { money, type Product } from '@/lib/products';
import { useRef } from 'react';
import { flyToCart } from '@/lib/fx';
import { useStore } from './store-context';
export function ProductCard({product}: {product: Product}) {
 const {wishlist,toggleWish,add}=useStore(); const img=useRef<HTMLImageElement>(null);
 return <article className="product-card"><div className="product-image"><Link to="/product/$id" params={{id:String(product.id)}}><img ref={img} src={product.image} alt={product.name} loading="lazy" onLoad={e=>e.currentTarget.classList.add('loaded')} data-fit={product.fit} /></Link>{product.discount>0&&<span className="discount-tag">−{product.discount}%</span>}<Button variant="ghost" size="icon" className={wishlist.includes(product.id)?'wish-button selected':'wish-button'} title="Save to wishlist" aria-label={`Save ${product.name}`} onClick={e=>{e.currentTarget.classList.remove('pop');void e.currentTarget.offsetWidth;e.currentTarget.classList.add('pop');toggleWish(product.id);}}><Heart fill={wishlist.includes(product.id)?'currentColor':'none'}/></Button></div><div className="product-copy"><span className="product-brand">{product.brand}</span><Link to="/product/$id" params={{id:String(product.id)}} className="product-name">{product.name}</Link><div className="rating"><Star size={12} fill="currentColor"/><span>{product.rating.toFixed(1)}</span><span className="text-muted-foreground">({product.reviewCount})</span></div><div className="product-bottom"><div><strong>{money(product.price)}</strong><del>{money(product.oldPrice)}</del></div><Button size="icon" variant="outline" className="quick-add" aria-label={`Add ${product.name} to cart`} title="Add to cart" onClick={()=>{flyToCart(img.current);add(product.id);}}><Plus/></Button></div></div></article>;
}
