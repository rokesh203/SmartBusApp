import React, { createContext, useState } from "react";

export const StopsContext = createContext();

export const StopsProvider = ({ children }) => {
  // trip: { from, to, stops: [{ stop, time, departed }] }
  const [trip, setTrip] = useState({ from: "", to: "", stops: [] });

  return (
    <StopsContext.Provider value={{ trip, setTrip }}>
      {children}
    </StopsContext.Provider>
  );
};
