import React from 'react'
import { Header } from './components/Header';
import { Product } from './components/Product';
import { useDispatch } from 'react-redux';
import { clearCartItem } from './radux/slice';

 const App = () => {
  const dispatch = useDispatch()
  return (
    <div className='bg-gray-50 min-h-screen'>
      
      <Header/>
      {/* <h1>Redux Tool kit project</h1>
      <button onClick={()=>dispatch(clearCartItem())} className='bg-blue-400 rounded-lg hover:bg-blue-700 text-white font-semibold p-3'>Clear Cart</button> */}
      <Product/>
    </div>
  )
}
export default App;