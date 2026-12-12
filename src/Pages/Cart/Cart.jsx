import React from 'react'
import './Cart.css'
import CartCard from '../../Component/CartCard/CartCard'
import {useSelector} from 'react-redux'
import ec from "../../assets/emptycart.png"
const Cart = () => {
  let items=useSelector(state=>state)
  let total=items.card.reduce((a,b)=>a+b.price,0)
  return (
    <div className='cart-box'>
      {items.card.length<=0? 
      <div className='empty-cart'>
      <img src={ec} alt="" />
      <h1>Empty-Cart</h1>
      </div>
      :<div className='cartcard-section'>
        {items.card.map((items)=>(
        <CartCard name={items.name} price={items.price} img={items.image} id={items.id}/>
        ))}
      </div>
      }
       <div className="price-section">
        <span>Total Product: {items.card.length}</span>
        <span>Total price: {total}</span>
      </div>
    </div>
  )    
}

export default Cart
