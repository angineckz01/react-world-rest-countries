import { useState } from 'react';
import './Country.css'
const Country = ({country, handleVisitedCountry, handleVisitedFlag}) => {
    const{name, flags, region} = country;
    const[visited, setVisited] = useState(false);
    const handleVisited = () => {
        setVisited(!visited)
    }
    console.log(handleVisitedFlag)
    return (
        <div className={`country ${visited? 'visited' : 'non-visited'}`}>
            <h3 style={{color: visited? 'purple' : 'white'}}>name: {name.common}</h3>
            <p>Region: {region}</p>
            <img src={flags.png}></img>
            <button onClick={handleVisited} className='full'>{visited? 'visited' : 'going'}</button>
            {visited? 'I have visited this country' : 'I want to visit'}
            <hr />
            <div style={{display:"flex", gap:'12px'}}>
                <button onClick={() => handleVisitedCountry(country)}>Mark as Visited</button>
                <button onClick={() => handleVisitedFlag(country.flags.png)}>Add the Flag</button>
            </div>
        </div>
    );
};

export default Country;