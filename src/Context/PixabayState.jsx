import React, { useEffect, useState } from 'react';
import PixabayContext from './PixabayContext';

export const PixabayState = (props) => {
  const [imageData, setImageData] = useState([]);
  const [ImageQuery, setImageQuery] = useState('london')
  
   const api_key = import.meta.env.VITE_PIXABAY_KEY;


  // Default fetch
  useEffect(() => {
    const fetchData = async () => {
      const api = await fetch(
        `https://pixabay.com/api/?key=${api_key}&q=${ImageQuery}&image_type=photo&per_page=20`
      );
      const data = await api.json();
      setImageData(data.hits);
      console.log("Default Fetch:", data.hits);
      console.log("API KEY:", import.meta.env.VITE_PIXABAY_KEY);


    };
    fetchData();
  }, [ImageQuery]);

  // Category fetch
  const ImageCategory = async (cat) => {
    const api = await fetch(
      `https://pixabay.com/api/?key=${api_key}&category=${cat}&image_type=photo&per_page=10`
    );
    const data = await api.json();
    setImageData(data.hits);
    console.log("Category Fetch:", data.hits);
  };

  return (
    <PixabayContext.Provider value={{ imageData, ImageCategory,setImageQuery }}>
      {props.children}
    </PixabayContext.Provider>
  );
};
