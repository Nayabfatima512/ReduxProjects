
 
export default function CountryCard({onView,name,code,flag ,capital,region}) {
    
  return (
 

    <article className="rounded-xl bg-card p-5 shadow-sm">
      <div className="flex items-center gap-3.5">
         <img
  src={flag}
  alt={`${name} flag`}
  className="h-[34px] w-12 rounded object-cover"
/>
        
        <div>
          <h3 className="text-[15px] font-semibold text-ink">{name}</h3>
          <span className="text-xs text-muted">{code}</span>
        </div>
      </div>

      <ul className="my-[18px] grid gap-2 text-xs">
        <li><span className="text-[#0f8f8f]">🏛</span> Capital:  {capital}</li>
        <li><span className="text-[#0f8f8f]">📍</span> Region: {region} </li>
      </ul>
      <button onClick={onView} className="w-full rounded-full bg-[#0a6f73] px-4 py-2.5 text-xs font-medium cursor-pointer text-white">
        View Details →
      </button>
    </article>
  )
}