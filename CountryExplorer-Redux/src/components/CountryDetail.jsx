import { useDispatch, useSelector } from "react-redux";
import CountryHeader from "./CountryHeader";
import InfoGrid from "./InfoGrid";
import react from "react";
import { setCountry } from "../redux/countryListSlice";
export default function CountryDetail() {
const dispatch = useDispatch();
const country = useSelector((s)=>s.Countries.selectedCountry);
if(!country) return null

    return (
        <section className="mx-auto  px-5 pb-10">
            <button
                onClick={()=> dispatch(setCountry(null))}
                className="mb-4 rounded-full border border-[#0f8f8f] bg-card px-4 py-2.5 text-xs font-medium
                 text-[#0f8f8f]">
                ← Back to Countries
            </button>
            <div className="flex flex-col lg:flex-row gap-6 items-center">
                <div className="w-full min-w-0 rounded-xl bg-card p-6 shadow-sm ">
                    {country && <CountryHeader country= {country} />}
                    <InfoGrid country= {country} />
                </div>
                <div className="w-full min-w-0">
                    {/* <CountryMap/> */}
                </div>

            </div>
            <div>
                {/* <AdditionalInfo/>
                <NearByCountry /> */}
            </div>

        </section>

    );
}

