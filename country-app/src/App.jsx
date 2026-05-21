import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [countryCode, setCountryCode] = useState("");
  const [stateCode, setStateCode] = useState("");

  const API_KEY = "1d7fe8e1a0708c94db04a868804d4d79c3df34657915b771704b696a2ce2f078";

  // Load Countries
  useEffect(() => {

    axios.get(
      "https://api.countrystatecity.in/v1/countries",
      {
        headers: {
          "X-CSCAPI-KEY": API_KEY
        }
      }
    )
    .then((res) => {
      setCountries(res.data);
    });

  }, []);

  // Get States
  const getStates = async (countryCode) => {

    setCountryCode(countryCode);

    const res = await axios.get(
      `https://api.countrystatecity.in/v1/countries/${countryCode}/states`,
      {
        headers: {
          "X-CSCAPI-KEY": API_KEY
        }
      }
    );

    setStates(res.data);
    setCities([]);
  };

  // Get Cities
  const getCities = async (stateCode) => {

    setStateCode(stateCode);

    const res = await axios.get(
      `https://api.countrystatecity.in/v1/countries/${countryCode}/states/${stateCode}/cities`,
      {
        headers: {
          "X-CSCAPI-KEY": API_KEY
        }
      }
    );

    setCities(res.data);
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Country State City Dropdown</h1>

      {/* Country */}
      <select onChange={(e) => getStates(e.target.value)}>
        <option>Select Country</option>

        {countries.map((country) => (
          <option
            key={country.iso2}
            value={country.iso2}
          >
            {country.name}
          </option>
        ))}
      </select>

      <br /><br />

      {/* State */}
      <select onChange={(e) => getCities(e.target.value)}>
        <option>Select State</option>

        {states.map((state) => (
          <option
            key={state.iso2}
            value={state.iso2}
          >
            {state.name}
          </option>
        ))}
      </select>

      <br /><br />

      {/* City */}
      <select>
        <option>Select City</option>

        {cities.map((city, index) => (
          <option key={index}>
            {city.name}
          </option>
        ))}
      </select>

    </div>
  );
}

export default App;