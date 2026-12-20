import React, {useState } from 'react'
import { useDispatch } from 'react-redux';
export default function SearchBar() {
const dispatch = useDispatch();

  // function handleInput(e) {
  //   setSearchCountry(e.target.value)
  //   // console.log(e.target.value);

  // }
  // function handleClick() {
  //   const text = searchcountry.trim();
  //   if (text) handleSearch(text);
  // }

  return (
    <div className="mx-5 mb-7 flex items-center gap-3 sm:mx-auto sm:max-w-[800px]">
      {/* Input ka apna dabba: icon + input */}
      <div className="flex flex-1 items-center gap-3 rounded-xl border border-line bg-card px-5 
      py-3 shadow-sm">
        <span className="text-[#0f8f8f]">🔍</span>
        <input
          type="text"
          placeholder="Search countries..."
          className="w-full bg-transparent outline-none"
          // value={searchcountry}
          // onChange={handleInput}
        />
      </div>
      <button className="shrink-0 rounded-xl bg-blue-950 px-6 py-3 text-sm font-semibold
       text-white hover:bg-blue-900 cursor-pointer" >
        Search
      </button>
    </div>
  );
}