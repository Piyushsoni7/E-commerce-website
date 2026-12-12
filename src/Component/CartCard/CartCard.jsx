import React, { useState } from 'react'
import image1 from "../../assets/image1.jpg"
import { RiDeleteBin6Line } from "react-icons/ri";
import './CartCard.css'
import { useDispatch } from 'react-redux';
import { RemoveItem } from '../../redux/cardSlice';
const CartCard = ({name,img,price,id}) => {
let dispatch=useDispatch()
  return (
    <div className='cartcard'>
        <div className="left-card">
            <img src={img} alt="" />
            <div className="img-detail">
                <span>{name}</span>
                <span>rs {price}/-</span>
            </div>
        </div>
         <div className="right-card">
            <button onClick={()=>{
              dispatch(RemoveItem(id))
            alert("Card Removed")}}>Remove <RiDeleteBin6Line />
 </button>
         </div>
    </div>
  )
}

export default CartCard
