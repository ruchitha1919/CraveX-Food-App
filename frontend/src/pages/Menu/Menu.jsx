import React, { useContext, useState } from 'react'
import './Menu.css'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'
import { StoreContext } from '../../components/context/StoreContext'

const Menu = () => {
  const [category, setCategory] = useState('All')
  const { searchQuery, setSearchQuery } = useContext(StoreContext)

  return (
    <div className='menu-page'>
      <div className="menu-header">
        <h1>Discover our delicious variety of cuisines</h1>
      </div>

      {!searchQuery.trim() && (
        <ExploreMenu category={category} setCategory={setCategory} showHeader={false} />
      )}

      <FoodDisplay category={category} />
    </div>
  )
}

export default Menu
