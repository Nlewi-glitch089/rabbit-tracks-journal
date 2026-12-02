// The layout every screen shares: the sidebar, then the screen that matches the address.

import { Routes, Route, useLocation } from "react-router";
import Sidebar from "./components/Sidebar.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import LibraryPage from "./pages/LibraryPage.jsx";
import EntryPage from "./pages/EntryPage.jsx";
import EditorPage from "./pages/EditorPage.jsx";
import SourcesPage from "./pages/SourcesPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {
  const location = useLocation();

  return (
    <>
      <Sidebar />
      <main className="content">
        {/* location.key is new on every navigation, and a new key makes React start the screen
            over: entries load again and the search box is empty, like opening a new HTML page.
            Without it, going from Research Library to Questions would keep the search text,
            because both use LibraryPage.
            The error boundary gets the same key, so an error on one screen is cleared
            when the user moves to another. The sidebar stays outside it and keeps working. */}
        <ErrorBoundary key={location.key}>
          <Routes key={location.key}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/library" element={<LibraryPage />} />
            {/* /entries/new is matched before /entries/:id, because React Router prefers exact text */}
            <Route path="/entries/new" element={<EditorPage />} />
            <Route path="/entries/:id" element={<EntryPage />} />
            <Route path="/entries/:id/edit" element={<EditorPage />} />
            <Route path="/sources" element={<SourcesPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </ErrorBoundary>
      </main>
    </>
  );
}

export default App;
