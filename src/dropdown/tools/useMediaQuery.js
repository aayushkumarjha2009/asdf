import React from 'react';

/**
 * Custom React hook to match CSS media queries using RegEx parsing of a query string.
 * This allows the hook to accept the string format used by libraries like @mui/material.
 * * @param {string} queryInput - The media query string, e.g., "(min-width: 850px)".
 * @returns {boolean} - True if the query matches the current viewport size, false otherwise.
 */
const useMediaQuery = (queryInput) => {
  // Regex to parse the query string into type (min/max) and value (number)
  // Captures the type (1) and the number (2)
  const regex = /\((min|max)-width:\s*(\d+)px\)/;
  const match = queryInput.match(regex);
  
  // --- Start Parsing and Error Handling ---

  // Check if the query format is invalid
  const isValidQuery = !!match;
  let query = '';

  if (isValidQuery) {
    // match[1] is 'min' or 'max', so we append '-width'
    const type = match[1] + '-width'; 
    const value = parseInt(match[2], 10);
    
    // Reconstruct the standardized query string for window.matchMedia
    query = `(${type}: ${value}px)`;
  }
  
  // --- Hooks must be called unconditionally here ---

  // 1. Define useState hook unconditionally
  const [matches, setMatches] = React.useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia || !isValidQuery) {
      return false;
    }
    return window.matchMedia(query).matches;
  });

  // 2. Define useEffect hook unconditionally
  React.useEffect(() => {
    // If the query is invalid, exit the effect early
    if (!isValidQuery || typeof window === 'undefined' || !window.matchMedia) {
      if (!isValidQuery) {
          console.error(`Invalid media query format provided: ${queryInput}. Expected format: (min-width: 700px)`);
      }
      return;
    }

    const mediaQueryList = window.matchMedia(query);
    
    const listener = (event) => {
      setMatches(event.matches);
    };

    mediaQueryList.addEventListener('change', listener);
    setMatches(mediaQueryList.matches); // Initial check

    return () => {
      mediaQueryList.removeEventListener('change', listener);
    };
  }, [query, isValidQuery, queryInput]);

  // If the query was invalid, this returns false immediately.
  return matches;
};

export {useMediaQuery};