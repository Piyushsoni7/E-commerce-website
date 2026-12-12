import React from 'react'
import img from '../../assets/image1.jpg'
import './product.css'
import { useDispatch } from 'react-redux'
import { AddItem } from '../../redux/cardSlice'

function Product({id,  img, name, price }) {
  let dispatch=useDispatch()
  return (
    <div className='product'>
        <img src={img} alt="Product" />
        <div className='product-details'>
      <span className='product-name'>{name}</span>
      <span className='product-price'>Rs {price} /- </span>
      <button className='add-to-cart'
      onClick={()=>{
        dispatch(AddItem({name:name,image:img,price:price,id:id}))
      alert("Product Added...")}}
      >Add +</button>
       </div>

    </div>
  )
}

export default Product
