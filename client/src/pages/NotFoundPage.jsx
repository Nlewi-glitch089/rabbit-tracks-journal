// Shown for any address that doesn't match a screen.

import { useEffect } from "react";
import { Link } from "react-router";

function NotFoundPage() {
  useEffect(() => {
    document.title = "Page Not Found — Rabbit Tracks Journal";
  }, []);

  return (
    <>
      <h1>Page Not Found</h1>
      <p>
        This page doesn't exist. <Link to="/">Go to the Dashboard</Link>
      </p>
    </>
  );
}

export default NotFoundPage;
