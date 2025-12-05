// app/cart/page.jsx
"use client";
import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function CartPage(){
  const { cartItems, removeFromCart, totalForStore, clearCart } = useCart();
  const total = totalForStore("DAD");
  if(cartItems.length===0) return <div className="page"><h2>Your cart</h2><p>Cart empty</p><Link href="/products" className="btn btn-outline">Shop</Link></div>

  return (
    <div className="page">
      <h2 className="page-title">Your Cart</h2>
      <div className="cart-card">
        {cartItems.map(it=>(
          <div key={it.product._id} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid rgba(0,0,0,0.05)"}}>
            <div>
              <div>{it.product.name}</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div>₹{it.product.price}</div>
              <button className="btn btn-outline" onClick={()=>removeFromCart(it.product._id)}>Remove</button>
            </div>
          </div>
        ))}
        <div style={{textAlign:"right",marginTop:10}}>
          <div style={{fontWeight:700}}>Total ₹{total}</div>
          <Link href="/checkout" className="btn btn-primary" style={{marginLeft:8}}>Checkout</Link>
        </div>
      </div>
    </div>
  )
}
