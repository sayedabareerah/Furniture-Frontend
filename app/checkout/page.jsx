// app/checkout/page.jsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../context/CartContext";
import api from "../../lib/api";

export default function Checkout(){
  const { cartItems, clearCart } = useCart();
  const router = useRouter();
  const [form,setForm]=useState({
    customerName:"", customerPhone:"", customerEmail:"", street:"", area:"", city:"", landmark:"", pincode:"", paymentMethod:"COD"
  });
  const [error,setError]=useState("");

  const total = cartItems.reduce((s,i)=>s+Number(i.product.price),0);

  const handleChange=(e)=>{ const {name,value}=e.target; setForm(p=>({...p,[name]:value})) }

  const validate = ()=>{
    if(!form.customerName.trim()) return "Enter name";
    if(!/^\d{10}$/.test(form.customerPhone)) return "Enter 10 digit phone";
    if(!/^\S+@\S+\.\S+$/.test(form.customerEmail)) return "Enter valid email";
    if(!form.street||!form.area||!form.city||!form.pincode) return "Complete address";
    if(!/^\d{6}$/.test(form.pincode)) return "Enter 6 digit pincode";
    return "";
  }

  const submit = async(e)=>{
    e.preventDefault();
    const v=validate(); if(v){ setError(v); return;}
    try{
      const payload = {
        store:"DAD",
        items: cartItems.map(it=>({productId: it.product._id, name: it.product.name, price: it.product.price, quantity:1})),
        customerName: form.customerName,
        customerPhone: form.customerPhone,
        customerEmail: form.customerEmail,
        address: { street: form.street, area: form.area, city: form.city, landmark: form.landmark, pincode: form.pincode },
        paymentMethod: form.paymentMethod,
      };
      const { data } = await api.post("/orders", payload);
      clearCart();
      router.push("/"); // or custom thank-you
    }catch(err){ console.error(err); setError("Order failed") }
  }

  return (
    <div className="page">
      <h2 className="page-title">Checkout</h2>
      {error && <div style={{color:"#b91c1c"}}>{error}</div>}
      <form onSubmit={submit} style={{display:"grid",gridTemplateColumns:"1fr 360px",gap:16}}>
        <div>
          <input name="customerName" className="form-field" placeholder="Name" onChange={handleChange} required/>
          <input name="customerPhone" className="form-field" placeholder="WhatsApp number" onChange={handleChange} />
          <input name="customerEmail" className="form-field" placeholder="Email" onChange={handleChange}/>
          <input name="street" className="form-field" placeholder="Street" onChange={handleChange}/>
          <input name="area" className="form-field" placeholder="Area" onChange={handleChange}/>
          <input name="city" className="form-field" placeholder="City" onChange={handleChange}/>
          <input name="landmark" className="form-field" placeholder="Landmark" onChange={handleChange}/>
          <input name="pincode" className="form-field" placeholder="Pincode" onChange={handleChange}/>
          <select name="paymentMethod" onChange={handleChange} value={form.paymentMethod} className="form-field">
            <option value="COD">COD</option>
            <option value="UPI">UPI (7% off)</option>
          </select>
          <button className="btn btn-primary" type="submit">Place Order</button>
        </div>

        <aside className="cart-card">
          <h4>Summary</h4>
          <div style={{marginTop:8}}>
            {cartItems.map(c=>(
              <div key={c.product._id} style={{display:"flex",justifyContent:"space-between"}}><div>{c.product.name}</div><div>₹{c.product.price}</div></div>
            ))}
          </div>
          <div style={{marginTop:12,fontWeight:700}}>Total ₹{total}</div>
        </aside>
      </form>
    </div>
  )
}
