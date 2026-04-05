import React, { use, useState } from 'react';
import './Country.css'

const Country = ({ country, handleVisitedCountries, handleVisitedFlag }) => {
    const [Visited, setVisited] =useState(false)
    // console.log(country.area.area)
    
    const handleVisited = () =>{
        // console.log('button click')
        // setVisited(true)
        // if(Visited){
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }
        // second system
        // setVisited(Visited ? false : true);

        // third System
        setVisited(!Visited);
        handleVisitedCountries(country)
    }


    return (
        <div className={` country ${Visited && 'country-visited'}`}>
            <img src={country?.flags.flags?.png} alt={country.flags.flags.alt}></img>
            <h3>Name : {country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>Area : {country.area.area} {country.area.area > 30000 ? "Big Country" : "Small Country"}</p>
            <button onClick={handleVisited}> {Visited ? 'visited' : 'Not Visited'} </button>
            <button onClick={ () => {handleVisitedFlag()}}>Add Visited Flag </button>
            
        </div>
    );
};

export default Country;