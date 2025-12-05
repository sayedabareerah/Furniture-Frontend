// app/products/[id]/page.jsx
"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchProductById } from "../../../lib/productApi";
import { useCart } from "../../../context/CartContext";

export default function ProductDetail(){
  const params=useParams();
  const id=params?.id;
  const [product,setProduct]=useState(null);
  const [loading,setLoading]=useState(true);
  const [active, setActive] = useState(0);
  const { addToCart } = useCart();

  useEffect(()=>{
    if(!id) return;
    (async()=>{
      try{ const p = await fetchProductById(id); setProduct(p); }
      catch(e){ console.error(e) }
      finally{ setLoading(false) }
    })();
  },[id]);

  if(loading) return <div className="page">Loading...</div>;
  if(!product) return <div className="page">Not found</div>;

  const images = product.images || [];

  return (
    <div className="page">
      <div className="product-detail-layout">
        <div>
          <div className="product-detail-image" style={{cursor: images.length?"zoom-in":"default"}}>
            <div><img src={images[active] || "/placeholder.jpg"} alt={product.name}/></div>
            {images.length>1 && (
              <div className="product-thumbs-row">
                {images.map((src,i)=>(
                  <button key={i} className={`product-thumb ${i===active?"active":""}`} onClick={()=>setActive(i)}>
                    <img src={src} alt={`thumb-${i}`}/>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="product-detail-panel">
          <h2 className="page-title">{product.name}</h2>
          <div className="page-sub">{product.category}</div>
          <div style={{fontSize:20,fontWeight:700,color:"var(--wood-500)",marginTop:8}}>₹{product.price}</div>
          <p style={{color:"var(--muted)"}}>{product.description}</p>

          <div style={{marginTop:12}}>
            <button className="btn btn-primary" onClick={()=>{ addToCart(product,{}) ; alert('Added to cart') }}>
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
