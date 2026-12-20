export const API = "https://countries.dev";

// list ke cards ke liye (kam fields)
export const LIST_FIELDS = "name,alpha2Code,alpha3Code,capital,region,flags";

// detail page ke liye (zyada fields)
export const DETAIL_FIELDS =
  "name,nativeName,numericCode,alpha2Code,alpha3Code,capital,region,subregion,population,area,callingCodes,currencies,languages,flag,flags";

const BASE_URL = `${API}/countries?fields=${LIST_FIELDS}`;
export default BASE_URL;