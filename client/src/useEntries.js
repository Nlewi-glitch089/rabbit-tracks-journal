// Custom hook that loads every entry from the API when a screen first appears.
// Used by the screens that list entries (Dashboard, Research Library, and Sources).
// Returns { entries, status }, where status is "loading", "loaded", or "error".

import { useEffect, useState } from "react";
import { getEntries } from "./api.js";

export function useEntries() {
  const [entries, setEntries] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    getEntries()
      .then((allEntries) => {
        setEntries(allEntries);
        setStatus("loaded");
      })
      .catch((error) => {
        console.error("Loading entries failed:", error);
        setStatus("error");
      });
  }, []);

  return { entries, status };
}
