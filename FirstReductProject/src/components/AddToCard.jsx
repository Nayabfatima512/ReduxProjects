import React from 'react'
import { useSelector } from 'react-redux'

export const AddToCard = () => {
    const selector = useSelector((state)=>state.cart.value);
    console.log(selector);
    
    return (
        <div>
            <div className="flex items-center gap-3">
                <a href="#" className="relative flex h-10 w-10 items-center justify-center rounded-full 
      text-xl hover:bg-gray-100" aria-label="Cart">
                    🛒
                    <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[1.25rem] items-center 
        justify-center rounded-full bg-red-500 px-1 text-xs font-semibold text-white">
                        {selector}
                    </span>
                </a>
            </div>
        </div>
    )
}
