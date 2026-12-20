export default function InfoGrid({ country }) {
  if (!country) return null;

  const items = [
    { icon: "👥", label: "Population", value: country.population?.toLocaleString() },
    { icon: "⤢", label: "Area", value: country.area && `${country.area.toLocaleString()} km²` },
    { icon: "🌐", label: "Region", value: country.region },
    { icon: "📞", label: "Calling Code", value: country.callingCodes?.[0] && `+${country.callingCodes[0]}` },
    { icon: "💰", label: "Currency", value: country.currencies?.map((c) => c.name).join(", ") },
    { icon: "🗣", label: "Languages", value: country.languages?.map((l) => l.name).join(", ") },
  ];

  return (
    <>
      <div className="mb-5 mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
        {items.map((item) => (
          <div className="flex items-center gap-3.5" key={item.label}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#eaf3f7]">
              {item.icon}
            </span>
            <div>
              <small className="text-[13px] text-muted">{item.label}</small>
              <p className="text-sm font-medium text-ink">{item.value || "N/A"}</p>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h2 className="font-bold">Description</h2>
        <p>
          {country.name} is a country in {country.subregion || country.region}.
          Its capital is {country.capital || "N/A"}.
        </p>
      </div>
    </>
  );
}