export default function CountryHeader({ country }) {
  return (
    <div className="flex flex-wrap items-start gap-5">
      {country.flags?.svg ? (
        <img
          className="h-14 w-[76px] rounded object-cover"
          src={country.flags.svg}
          alt={`${country.name} flag`}
        />
      ) : (
        <span className="text-5xl">{country.flag}</span>
      )}

      <div className="flex-1">
        <div className="flex items-center gap-3">
          <h2 className="text-[22px] font-bold text-ink">{country.name}</h2>
          <span className="rounded-md bg-[#d9efef] px-2.5 py-1 text-xs font-semibold text-[#0a6f73]">
            {country.numericCode}
          </span>
        </div>
        <p className="mt-1 text-[13px] text-muted">
          <span className="text-[#0f8f8f]">📍</span> Capital: {country.capital || "N/A"}
        </p>
      </div>

      <div className="text-[13px] text-ink">
        <small className="text-muted">Native name</small>
        <p>{country.nativeName || "N/A"}</p>
      </div>
    </div>
  );
}