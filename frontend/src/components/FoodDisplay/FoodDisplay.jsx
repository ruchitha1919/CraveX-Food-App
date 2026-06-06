import React, { useContext } from 'react'
import { StoreContext } from '../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'
import './FoodDisplay.css'

const FoodDisplay = ({ category, title = "Top Dishes near you" }) => {

  const { food_list, searchQuery } = useContext(StoreContext)

  const query = searchQuery.trim().toLowerCase()

  const filteredList = food_list.filter((item) => {
    // Category filter — skip if specific category selected and doesn't match
    const matchesCategory = category === "All" || category === item.category

    // Search filter — if no search query, all items pass
    const matchesSearch = !query
      || item.name.toLowerCase().includes(query)
      || item.description.toLowerCase().includes(query)
      || item.category.toLowerCase().includes(query)

    return matchesCategory && matchesSearch
  })

  return (
    <div className='food-display' id='food-display'>
      <h2>{query ? `Results for "${searchQuery.trim()}"` : title}</h2>

      {/* Food items grid */}
      {filteredList.length > 0 && (
        <div className="food-display-list">
          {filteredList.map((item) => (
            <FoodItem
              key={item._id}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
            />
          ))}
        </div>
      )}

      {/* No results state */}
      {filteredList.length === 0 && query && (
        <div className='no-results'>
          <div className='no-results-icon'>🍽️</div>
          <p>No dishes found for "<strong>{searchQuery.trim()}</strong>"</p>
          <p>Try "Salad", "Rolls", "Pasta", "Cake"...</p>
        </div>
      )}

      {/* No items in category */}
      {filteredList.length === 0 && !query && (
        <p className='no-items-text'>No items available in this category.</p>
      )}
    </div>
  )
}

export default FoodDisplay
