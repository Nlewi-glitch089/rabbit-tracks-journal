// Catches errors thrown while a screen is drawn, and shows a message instead of a blank page.
// React only offers this as a class component; there's no hook for it.
// It doesn't catch errors in event handlers or API calls: the screens handle those themselves.

import { Component } from "react";
import { Link } from "react-router";

class ErrorBoundary extends Component {
  state = { hasError: false };

  // React calls this when a screen inside the boundary throws while drawing.
  // React also logs the error to the console, so it isn't logged again here.
  static getDerivedStateFromError() {
    return { hasError: true };
  }

  // Only when the boundary has just switched to the message, not on every update
  componentDidUpdate(prevProps, prevState) {
    if (this.state.hasError && !prevState.hasError) {
      document.title = "Something Went Wrong — Rabbit Tracks Journal";
    }
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <>
        <h1>Something Went Wrong</h1>
        <p className="form-message" role="alert">
          This screen couldn't be shown. Try again, or go to the <Link to="/">Dashboard</Link>.
        </p>
      </>
    );
  }
}

export default ErrorBoundary;
