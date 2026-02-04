import React, { createContext, useCallback, useContext, useState } from "react";

const RefreshContext = createContext(null);

export function RefreshProvider({ children }) {
  const [token, setToken] = useState(0);
  const trigger = useCallback(() => setToken((t) => t + 1), []);
  return (
    <RefreshContext.Provider value={{ token, trigger }}>
      {children}
    </RefreshContext.Provider>
  );
}

export function useRefresh() {
  const ctx = useContext(RefreshContext);
  if (!ctx) throw new Error("useRefresh must be used within RefreshProvider");
  return ctx;
}
