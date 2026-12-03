import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {  useEffect} from "react"
import { Link, useParams } from "react-router-dom";
import { faHeart,faStar } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from "react-redux";
import { getMovieDetail } from "../redux/movieDetailSlice";
function MovieDetail(){   
    const {id} = useParams();
    const dispatch = useDispatch();
   const {movie , suggestions,loading,error} = useSelector((state)=>state.movieDetail);
   useEffect(()=>{
    dispatch(getMovieDetail(id));
   },[dispatch,id])

    if (loading) {
    return <p className="text-white text-center mt-10">Loading...</p>;
  }
   if (error) {
        return <p className="text-red-500 p-10">{error}</p>;
    }   
 if (!movie) return null;

const bg = movie.background_image_original || movie.background_image

return (

        <div className="  relative min-h-screen bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${bg})` }}>
            <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm"></div>
            <div className="relative z-10 p-8 flex gap-8">
                <div className='w-70 border-4 border-white shrink-0'>

                    <img src={movie.large_cover_image} className="
                 h-full mr-8" alt={movie.name} />
                </div>
                <div className=" flex-1 min-w-0">
                    <h1 className="text-3xl text-white font-bold mb-6">{movie.title}</h1>
                    <p className="text-white font-semibold text-lg">{movie.year}
                        <a href="" className="uppercase text-sky-200">[{movie.language}]</a></p>
                    <p className="text-white font-semibold text-lg">{movie.genres?.join(" / ")}</p>
                    <div className="flex flex-col mt-5 text-white">
                        <div className="mt-5 flex flex-wrap items-center gap-1">
                            <span className="text italic text-lg font-semibold">Available  in:</span>
                            {movie.torrents?.map((torrent) => (
                                <a
                                    key={torrent.hash}
                                    href={torrent.url}
                                    className=" border-2 px-2 py-1 rounded-[5px] border-olive-600 ">
                                    {torrent.quality}{' '}
                                    <span className="text-lime-400">{torrent.type}</span>{' '}
                                    <span className="text-lime-400">{torrent.video_codec}</span>
                                </a>
                            ))}

                        </div>
                        <span className="mb-2 text-olive-400 ">Web:same quality as BluRay</span>
                        <span className="text-olive-400">BluRay estimated release date
                            :<span className="ml-2 text-sky-200">
                                {movie.torrents?.[0]?.date_uploaded}</span></span>
                        <div className="mt-3">
                            <a href="#" className="border-2 px-4 py-1 rounded-[5px] border-olive-600 ">
                                <i className="fa-solid fa-download text-lime-400 mr-2"></i>Download Subtitles</a>
                        </div>
                        <div>
                            <div className="flex gap-8 p-3 items-center">
                                <FontAwesomeIcon icon = {faHeart} className='text-lime-600'/>
                                <span className="font-semibold text-lg">{movie.like_count}</span>
                            </div>

                            <div className="rating text-white font-semibold flex gap-5">
                                <a href="#" className="bg-yellow-500 rounded-[3px] px-[2px] text-black
                                 font-bold">IMDB</a>
                                <div>
                                    <span>{movie.rating}</span><span className="text-olive-400 font-sm">/10</span>
                                </div>
                                <div>
                                   <FontAwesomeIcon icon = {faStar} className='text-lime-600'/>
                                    <span className="text-olive-400">432</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
                <div className='w-64 shrink-0'>
                    <p className="text-white font-semibold">Similar Movie</p>
                    <div className="grid grid-cols-2 gap-2">
                        {suggestions.map((movie) => (
                            <Link key={movie.id} to={`/movie/${movie.id}`}>
                                <img
                                    src={movie.medium_cover_image}
                                    className="w-25 border-3 border-white hover:border-2 hover:border-lime-400"
                                    alt={movie.title}
                                />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MovieDetail