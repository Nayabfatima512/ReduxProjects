import { useDispatch, useSelector } from "react-redux";
import CountryCard from "./CountryCard";
import { useEffect, useState } from "react";
import { getCountries ,setCountry,searchCountry} from "../redux/countryListSlice";
import Paggination from "./Paggination";


export default function CountryList() {
    const dispatch = useDispatch();
    const { list, loading, error } = useSelector((s) => s.Countries);
    const page_limit= 10;
    const [page,setPage] = useState(1);
    useEffect(() => {
        dispatch(getCountries({limit : page_limit, offset:(page-1)*page_limit}));

    }, [dispatch,page]);

    if (loading) return <p className="text-center">Loading...</p>;
    if (error) return <p className="text-center">{error}</p>;

    return (
        <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 px-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {list.map((c) => (
                <CountryCard
                    key={c.alpha3Code}
                    name={c.name}
                    code={c.alpha3Code}
                    flag={c.flags?.svg}
                    capital={c.capital}
                    region={c.region}
                    onView = {()=> dispatch(setCountry(c))}
                />
            ))}
            <div className="flex items-center  justify-center w-full">
                <Paggination page = {page}
                hasNext = {list.length === page_limit}
                onPrev = {()=>setPage(page-1)}
                onNext = {()=>setPage(page+1)}
                />
            </div>
        </section>
    );
}