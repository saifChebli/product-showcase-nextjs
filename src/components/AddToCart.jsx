'use client'

import { useState } from 'react'






const AddToCart = () => {

    const [isAdded , setIsAdded] = useState(false)

  return (
    <button 
        className="bg-green-500 px-4 py-2 text-white mt-4"
        onClick={() => setIsAdded(true)}
    >
        {isAdded ? 'Added ✅' : 'Add to Cart'}
    </button>
  )
}

export default AddToCart