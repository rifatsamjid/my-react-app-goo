import React, { useState } from "react";
import "./Country.css";

const Country = ({ country, handelVisitedCountries, handelFlag }) => {
  const [visited, setVisited] = useState(false);
  //   console.log(country.population.population);
  // console.log(handelVisitedCountries);
  const handelVisited = () => {
    // setVisited(visited ? false : true);
    // if (visited) {
    //   setVisited(false);
    // } else {
    //   setVisited(true);
    // }
    setVisited(!visited);
    handelVisitedCountries(country);
  };
  return (
    <div className={`country ${visited && "country-visited"}`}>
      <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
      <h2>Name: {country.name.common} </h2>
      <p>Population: {country.population.population} </p>
      <p>
        Area: {country.area.area}
        {country.area.area > 300000 ? " Big Country" : " small Country"}
      </p>

      <button onClick={handelVisited}>
        {visited ? "Visited" : "Not Visited"}
      </button>
      <button
        onClick={() => {
          handelFlag(country?.flags?.flags?.png);
        }}
      >
        Add Visited Flag
      </button>
    </div>
  );
};

export default Country;
