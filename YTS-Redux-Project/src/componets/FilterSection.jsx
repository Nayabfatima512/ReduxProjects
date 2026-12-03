import React, { useEffect, useState } from 'react'
import { FILTER_DATA } from '../util/Data'
import { setGenre,setOrderBy,setQuality,setRating ,setQuery} from '../redux/filterSlice'
import { useDispatch, useSelector } from 'react-redux'

function Dropdown({ childed, label, options, onChange, value }) {
    return (
        <div className='flex flex-col text-zinc-500'>
            <label htmlFor="options">{label} </label>
            <select id="options" value={value} onChange={(e) => onChange(e.target.value)} className='bg-zinc-900 rounded-sm 
                outline-none p-2 w-35'>
                {
                    options.map((option) => <option key={option.value} value={option.value}>             {option.label}</option>
                    )
                }

            </select>
            {childed}</div>
    )
}


export const FilterSection = () => {


      const [search, setSearch] = useState('');
        const dispatch = useDispatch()
        const {quality,genre,rating,orderBy} = useSelector((state)=>state.filters)
        const handleSearch = (e)=>{
          dispatch(setQuery(search.trim()));
        }

    // const [searchbtn,setSearchbtn] = useState('')
    // const [quality, setQulity] = useState('all');
    // const [genre, setGenre] = useState('all');
    // const [rating, setRating] = useState('0');
    // const [orderBy, setOderBy] = useState('date_added-desc');
    // const [movies, setMovies] = useState([]);
   
    return (
        <>
            <div className='bg-zinc-950 flex justify-center min-h-[300px] '>
                <div className=''>
                    <h1 className='text-zinc-500 font-bold text-2xl mt-10'>Search Term on YTS:</h1>
                    <div className='min-w-[900px] flex gap-4 my-7 '>
                        <input type="text"
                        onChange={(e)=>setSearch(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        value={search} className='min-w-[90%] bg-zinc-900 text-zinc-500 outline-none px-3' 
                       />
                        <button onClick={handleSearch} className='bg-lime-600 text-white font-semibold text-lg 
                        px-3 py-2 rounded-sm shadow-lg'>Search</button>
                    </div>
                    <div className='flex items-center gap-5'>

                        <Dropdown label="Quality:" options={FILTER_DATA.quality.options}
                            onChange={(v)=>dispatch(setQuality(v))} value={quality} />
                        <Dropdown label="Genre:" options={FILTER_DATA.genre.options}
                            onChange={(v)=>dispatch(setGenre(v))} value={genre} />
                        <Dropdown label="Rating:" options={FILTER_DATA.rating.options}
                            onChange={(v)=>dispatch(setRating(v))} value={rating} />
                        <Dropdown label="Order BY:" options={FILTER_DATA.orderBy.options}
                            onChange={(v)=>dispatch(setOrderBy(v))} value={orderBy} />
                    </div>


                </div>
            </div>
        </>
    )
}
