import React from 'react'
import './shop.css'
import { category } from '../../category'
import Product from '../../Component/product/product'
import { dummydata } from '../../dummydata'
import { GiShoppingBag } from "react-icons/gi";
const shop = () => {
    let [cate,setCate] = React.useState(dummydata)
      function filterCategory(category){
        if(category.name==="All Products"){
          setCate(dummydata)
        }
        else{
        let updatedcate=dummydata.filter((item)=>(item.category===category.name))
        setCate(updatedcate)
        }
      }
  return (
    <div className='shop'>
     <div className="heading">
        <span>Shop</span>
        <GiShoppingBag />
     </div>
         <div className='Category-section'>
                {category .map((item) => (
                  <div className='category-card' onClick={()=>filterCategory(item)} key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <h3>{item.name}</h3>
                  </div>
                ))}
      </div>
      <div className='product-section'>
      {cate.map((item) => (
        <Product id={item.id} name={item.name} price={item.price} img={item.image} />
      ))}
      </div>
    </div>
  )
}

export default shop
