import { Component } from "react";
import Button from "../Button/Button";
import EmptyState from "../EmptyState/EmptyState";

// Catches crashes anywhere below it and shows a friendly page instead of a white screen.
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("Something crashed:", error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div style={{ maxWidth: 560, margin: "10vh auto", padding: "0 1rem" }}>
        <EmptyState
          icon="alert"
          title="Something went wrong"
          text="The page hit an unexpected problem. Reloading usually fixes it. Your saved data is safe."
        />
        <div style={{ display: "flex", justifyContent: "center", marginTop: "1rem" }}>
          <Button onClick={() => window.location.reload()}>Reload page</Button>
        </div>
      </div>
    );
  }
}
