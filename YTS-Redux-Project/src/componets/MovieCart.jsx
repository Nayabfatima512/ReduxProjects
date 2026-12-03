import React from 'react'
import { Link } from 'react-router-dom'

const MovieCard = ({ movieData }) => {
    return (
        <div>
            <Link to={`/movie/${movieData.id}`}>

                <div className=' group relative w-45  h-65 overflow-hidden border-4
             border-white hover:border-3 hover:border-lime-400'>
                    <div className='absolute inset-0 '>
                        <img src={movieData?.medium_cover_image} alt={movieData.title}
                            className='w-[100%] h-full object-cover' />
                    </div>

                    <div className='absolute h-full  absolute w-[100%] flex flex-col justify-center 
                items-center bg-black/70 text-white invisible group-hover:visible
                 transition duration-3000 h-[100%]'>
                        <span className='text-lime-400 lg:text-4xl font-bold text-center'>★</span>
                        <p className="text-2xl font-bold opacity-0 group-hover:opacity-100 
                    group-hover:translate-y-[-3px]
                    transition-all duration-300 ease-in ">{movieData.rating}/10</p>
                        {movieData.genres?.slice(0, 2).map((genre) => (
                            <p key={genre} className="text-2xl font-bold opacity-0 group-hover:opacity-100 
                    group-hover:translate-y-[-3px]
                    transition-all duration-300 ease-in ">{genre}</p>
                        ))}

                        <button className="bg-lime-400 px-4 lg:px-6 rounded-[5px] py-1 mt-4 lg:text-xl
                 font-semibold opacity-0 group-hover:opacity-100
                  group-hover:translate-y-[-3px]transition-all duration-300
                   ease-in cursor-pointer ">View Detail</button>
                    </div>
                </div>
                 
            </Link>
           <div className='text-white'>
                <Link to ={`/movie/${movieData.id}`}> <p className='truncate'>{movieData.title}</p> </Link>
                <span>{movieData.year}</span>
            </div>
        </div>
    )
}
export default MovieCard