import React, { useEffect } from 'react'
import { NavBar } from '../componets/NavBar'
import { FilterSection } from '../componets/FilterSection'
import MovieCard from '../componets/MovieCart'
import { useDispatch, useSelector } from 'react-redux'
import { getMovies } from '../redux/moviesSlice'
import { Paggination } from '../componets/Paggination'
import { ResultsHeading } from '../componets/ResultHeading'

function Home() {
    const dispatch = useDispatch();
    const { items, loading, error, totalPage } = useSelector((state) => state.movies)
    const filters = useSelector((state) => state.filters);

    // console.log(state);

    useEffect(() => {
        dispatch(getMovies(filters))
    }, [dispatch, filters]);
    return (
        <>
            <FilterSection />
            {loading && <p className='p-4 text-white'>Loading...</p>}
            {error && <p className='p-4 text-red-500'>Error: {error}</p>}
            <div>
                <ResultsHeading />
                <Paggination totalPage={totalPage} />
                <div className="mx-[3rem] grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4">
                    {items.map((movie) => (
                        <MovieCard key={movie.id} movieData={movie} />


                    ))}
                </div>
                <Paggination totalPage={totalPage} />
            </div>


        </>
    )
}

export default Home