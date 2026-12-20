import React from 'react'
import NavBar from '../components/NavBar'
import Hero from '../components/Hero'
import SearchBar from '../components/SearchBar'
import CountryList from '../components/CountryList'
import CountryDetail from '../components/CountryDetail'
import { useSelector } from 'react-redux'

 const Home = () => {
 const country = useSelector((s) => s.Countries.selectedCountry);


  return (
    <div>
        <NavBar/>
        <Hero/>
        <SearchBar/>
        {country? (
          <CountryDetail/>
        ):
        (<CountryList/>)
        }
        
        
    </div>
  )
}
export default Home;