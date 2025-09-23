import React, { use } from "react";
import Country from "../Country/Country";
import "./Countries.css";

const Countries = ({ countriesPromise }) => {
  const users = use(countriesPromise);
  const countries = users.countries;
  //   console.log(countries);
  return (
    <div>
      <h1>In The Countries: {countries.length}</h1>
      <div className="counties">
        {countries.map((country) => (
          <Country key={country.cca3.cca3} country={country}></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
