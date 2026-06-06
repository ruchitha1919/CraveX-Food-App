import React, { useContext } from 'react'
import { StoreContext } from '../context/StoreContext'
import FoodItemSignature from '../FoodItemSignature/FoodItemSignature'
import './FoodDisplaySignature.css'

const FoodDisplaySignature = ({category}) => {

    const {food_list} = useContext(StoreContext)

  return (
    <div className='food-display-signature' id='signature-dishes'>
       <h2>Signature Dishes</h2>
       <div className="food-display-list">
        {food_list.map((item,index)=>{
          if(category==="All" || category===item.category){
            return <FoodItemSignature key={index} id={item._id } name={item.name} description={item.description} price={item.price} image={item.image}/>
          }
        })}
       </div>
    </div>
  )
}

export default FoodDisplaySignature
