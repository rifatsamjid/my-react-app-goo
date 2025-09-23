import React, { use, useState } from "react";
import Country from "../Country/Country";
import "./Countries.css";

const Countries = ({ countriesPromise }) => {
  const [visitedCounties, setVisitedCounties] = useState([]);
  const handelVisitedCountries = (country) => {
    console.log("visited countries clicked", country);
    const newVisitedCountries = [...visitedCounties, country];
    setVisitedCounties(newVisitedCountries);
  };
  const users = use(countriesPromise);
  const countries = users.countries;
  //   console.log(countries);
  return (
    <div>
      <h1>In The Countries: {countries.length}</h1>
      <h3>Total Country Visited:{visitedCounties.length} </h3>
      <ol>
        {visitedCounties.map((country) => (
          <li key={country.ccn3.ccn3}>{country.name.common}</li>
        ))}
      </ol>
      <div className="counties">
        {countries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handelVisitedCountries={handelVisitedCountries}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
