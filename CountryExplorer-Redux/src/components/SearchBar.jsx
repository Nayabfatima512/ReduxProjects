import React, {useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { searchCountry } from '../redux/countryListSlice';
export default function SearchBar() {
  

   const dispatch = useDispatch();
  const { searchError } = useSelector((s) => s.Countries);
  const [text, setText] = useState("");

  function handleInput(e) {
    setText(e.target.value);
  }

  function handleClick() {
    const name = text.trim();
    console.log("clicked:", name);
    if (name) dispatch(searchCountry(name));
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleClick();
  }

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
          value={text}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
        />
      </div>
      <button
        onClick={handleClick}
      className="shrink-0 rounded-xl bg-blue-950 px-6 py-3 text-sm font-semibold
       text-white hover:bg-blue-900 cursor-pointer" >
        Search
      </button>
      {searchError && <p className="mt-2 text-sm text-red-600">{searchError}</p>}
    </div>
  );
}