"use client";

import React, { useEffect, useState } from 'react';
import { Country, State, City } from 'country-state-city';
import CustomInput from '@/components/Custom/CustomInput';

const SearchLocation = ({ placeholder, onSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [allCities, setAllCities] = useState([]);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (searchTerm.length < 2 || allCities.length > 0) return;
    setIsLoading(true);

    setTimeout(() => {
      const countries = Country.getAllCountries();

      const india = countries.find((country) => country.name === 'India');
      if (india) {
        const states = State.getStatesOfCountry(india.isoCode);
        const cities = states.flatMap((state) =>
          City.getCitiesOfState(india.isoCode, state.isoCode)
        );

        setAllCities(cities);
      }
      setIsLoading(false);
    }, 0);
  }, [searchTerm]);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    if (term.length < 2) {
      setResults([]);
      setShow(false);
      return;
    }

    const matchedCities = allCities
      .filter((city) => city.name.toLowerCase().includes(term))
      .slice(0, 10);

    setResults(matchedCities);
    setShow(true);
  };

<<<<<<< HEAD
  const SelectLocation = (city) => {
    const { name, stateCode, countryCode, latitude, longitude } = city;

    setSearchTerm(`${name}, ${stateCode}, ${countryCode}`);

    onSelect({
      city: name,
      state: stateCode,
      country: countryCode,
      lat: parseFloat(latitude),
      lng: parseFloat(longitude),
    });

    setShow(false);
  };
=======
  const SelectLocation = (data) => {

    setSearchTerm(`${data?.city?.name}, ${data.city?.stateCode}, ${data.city?.countryCode}`);
    onSelect(`${data?.city?.name}, ${data.city?.stateCode}, ${data.city?.countryCode}, ${data.city?.latitude} , ${data.city?.longitude}`);
    setShow(false);
  }
// console.log("my dattaaaaaaaaaaaaaa", data);
>>>>>>> d1074dfbfdc8d2d589d7fe32c9baba6830c0737a

  return (
    <div className="relative">
      <CustomInput
        label="Birth Place"
        value={searchTerm}
        placeholder={placeholder}
        className="w-full text-black border-gray-300"
        required
        onChange={handleSearch}
      />

      {isLoading && (
        <p className="text-sm text-gray-500 mt-2">Loading cities...</p>
      )}

      {show && results.length > 0 && (
        <ul
          role="listbox"
          className="absolute z-50 w-full border border-gray-200 bg-white rounded-2xl p-2 mt-2 max-h-60 overflow-y-auto shadow-lg"
        >
          {results.map((city, index) => (
            <li
              role="option"
              key={index}
              className="text-black mt-1 bg-gray-50 cursor-pointer hover:bg-gray-100 px-2 py-1 rounded-lg"
              onClick={() => SelectLocation(city)}
            >
              {city.name} ({city.stateCode}, {city.countryCode})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchLocation;
