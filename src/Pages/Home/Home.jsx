import React from 'react'
import bg from '../../assets/bg.gif'
import './Home.css'
import {category} from '../../category'
import Product from '../../Component/product/product'
import { dummydata } from '../../dummydata'
const Home = () => {
  let [cate,setCate] = React.useState(dummydata)
  function filterCategory(category){

    let updatedcate=dummydata.filter((item)=>(item.category===category.name))
    setCate(updatedcate)
  }

  return (
    <div className='home'>
      <div className='hero-bg'>
        <img src={bg} alt="Hero Image" />
      </div>
      <div className='Category-section'>
        {category .slice(0, 5) .map((item) => (
          <div className='category-card' onClick={()=>filterCategory(item)} key={item.id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
          </div>
        ))}
      </div>
      <h1>Trending Products</h1> 
      <div className='product-section'>
      {cate.slice(0, 7).map((item) => (
        <Product id={item.id} name={item.name} price={item.price} img={item.image} />
      ))}
      </div>
    </div>
  )
}

export default Home
