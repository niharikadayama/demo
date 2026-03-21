import React from "react";
import { Provider } from "react-redux";
import store from "./store";
import ScreenShareContainer from "./components/ScreenShareContainer/ScreenShareContainer";
import ToolPanel from "./components/ToolPanel/ToolPanel";
import ControlBar from "./components/ControlBar/ControlBar";
import "./styles/app.css";

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <header
          style={{
            background: "var(--color-dark)",
            color: "white",
            padding: "var(--spacing-lg)",
            textAlign: "center",
          }}
        >
          <h1>Screen Share Annotation Tool</h1>
        </header>
        <main
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
          }}
        >
          <ControlBar />
          <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
            <ScreenShareContainer />
            <ToolPanel />
          </div>
        </main>
      </div>
    </Provider>
  );
}

export default App;
