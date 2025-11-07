import { useEffect, useState } from "react";
import Country from "../Country/Country";
import './Countries.css'
const Countries = () => {
    const [countries, setCountries] = useState([]);
    const[visitedCountries, setVisitedCountries] = useState([]);
    const [visitedFlags, setVisitedFlags] = useState([]);
    useEffect(() => {
        fetch('https://restcountries.com/v3.1/independent?status=true')
        .then(res => res.json())
        .then(data => setCountries(data))
    }, [])
    const handleVisitedCountry = (country) => {
        console.log('i have visited this country')
        const newVisitedCountries = [...visitedCountries, country];
        setVisitedCountries(newVisitedCountries);
    }
    const handleVisitedFlag = (flag) => {
        // console.log('adding this flag', flag)
        const newVisitedFlag = [...visitedFlags, flag]
        setVisitedFlags(newVisitedFlag)
    }
    return (
        <>
            <h3>Independent Countries: {countries.length}</h3>

            {/* VISITED COUNTRIES HERE */}
            <div>
                <h3>Visited Countries : {visitedCountries.length}</h3>
                <ol>
                    {visitedCountries.map(country => <li>{country.name.common}</li>)}
                </ol>
            </div>

            {/* VISITED FLAGS HERE */}
            <div>
                <h3>Visited Flags : {visitedFlags.length}</h3>
                <div  className="flags-container">
                    {visitedFlags.map((flag, idx) => <img key={idx} src={flag}></img>)}
                </div>
            </div>
            <div className="country-container">
            {countries.map(country => <Country 
                handleVisitedCountry = {handleVisitedCountry}
                handleVisitedFlag = {handleVisitedFlag}
                country = {country}></Country>)}
            </div>
        </>
    );
};

export default Countries;