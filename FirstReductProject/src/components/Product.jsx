import React, { use, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem, removeItem } from '../radux/slice'
import { fetchProducts } from '../radux/productSlice'

export const Product = () => {
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(fetchProducts())
    }, []);

    const productSelector = useSelector((state) => state.products?.items) || [];
    console.log(productSelector);

    return (
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:grid-cols-3" >
            {
                productSelector.length > 0 ? (
                    productSelector.map((item) => (
                        <div key={item.id} className="min-w-30 sm:w-64  rounded-xl bg-white p-4 shadow">
                            <div className="mb-3 h-56 overflow-hidden rounded-lg bg-indigo-100">
                                <img
                                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                                    src={item.thumbnail}
                                    alt="Desktop computer"
                                    loading="lazy"
                                />
                            </div>
                            <h2 className="font-semibold text-gray-800">{item.title}</h2>
                                <p className="mb-3 text-gray-500">{item.price}</p>
                            <div className='flex flex-col gap-3.5'>
                                <button
                                    onClick={() => dispatch(addItem(1))}
                                    id="add-btn"
                                    className="w-full rounded-lg bg-indigo-600 py-2 text-sm font-medium
                  text-white transition hover:bg-indigo-700 active:scale-95">
                                    Add to Cart
                                </button>

                                <button
                                    onClick={() => dispatch(removeItem(1))}
                                    id="add-btn"
                                    className="w-full rounded-lg bg-red-600 py-2 text-sm font-medium
                  text-white transition hover:bg-red-700 active:scale-95">
                                    Remove from Cart
                                </button>
                            </div>

                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500">Loading products...</p>
                )}

        </main>

    )
}
