import React from 'react'
import { GiShoppingBag } from "react-icons/gi";
import { IoSearchOutline } from "react-icons/io5";
import { FaCartShopping } from "react-icons/fa6";
import './Nav.css'
import { Link } from 'react-router-dom';
import{useDispatch, useSelector} from 'react-redux'

const Nav = () => {
  let dispatch= useDispatch()
  let items=useSelector(state=>state)
  console.log(items);
  return (
    <div className="nav">
      <div className="top-nav">
        <Link to="/"><div className="logo">
          <span>V-Shop</span>
          <GiShoppingBag />
        </div></Link>
        <div className="search-bar">
          <input type="text" placeholder="Search..." />
           <button><IoSearchOutline /></button>
        </div>
        <div className="cart">
          <Link to='/cart'><FaCartShopping /></Link>
          
          <span className="cart-count">{items.card.length}</span>
      
        </div>
      </div>
      <div className="bottom-nav">
         <Link to="/"><li>Home</li></Link>
         <Link to="/shop"><li>Shop</li></Link>
        <Link to="/cart"> <li>Cart</li></Link> 
         <Link to="/contact"><li>Contact</li></Link> 
      </div>
    </div>
  )
}

export default Nav