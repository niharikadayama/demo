import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setTool,
  setStrokeColor,
  setStrokeWidth,
  toggleAnnotation,
} from "../../store/actions";

const ToolPanel = () => {
  const dispatch = useDispatch();
  const { currentTool, strokeColor, strokeWidth, isAnnotationMode } =
    useSelector((state) => state.annotation);
  const { isActive } = useSelector((state) => state.screenShare);

  const tools = [
    { id: "pen", name: "Pen", icon: "𓂃🖋" },
    { id: "highlighter", name: "Highlighter", icon: "🖌️" },
    { id: "eraser", name: "Eraser", icon: "🧽" },
  ];

  const colors = [
    "#A00000",
    "#00ff00",
    "#0000ff",
    "#ffff00",
    "#ff00ff",
    "#00ffff",
    "#000000",
    "#ffffff",
  ];

  if (!isActive) {
    return (
      <div className="tool-panel">
        <div className="tool-panel-disabled">
          <p>Start screen sharing to access annotation tools</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tool-panel">
      <div className="tool-group">
        <h3>Annotation Mode</h3>
        <button
          onClick={() => dispatch(toggleAnnotation())}
          className={`toggle-btn ${isAnnotationMode ? "active" : ""}`}
        >
          {isAnnotationMode ? "Disable Annotations" : "Enable Annotations"}
        </button>
      </div>

      {isAnnotationMode && (
        <>
          <div className="tool-group">
            <h3>Drawing Tools</h3>
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => dispatch(setTool(tool.id))}
                className={`tool-button ${currentTool === tool.id ? "active" : ""}`}
              >
                <span className="tool-icon">{tool.icon}</span>
                {tool.name}
              </button>
            ))}
          </div>

          <div className="tool-group">
            <h3>Stroke Color</h3>
            <div className="color-grid">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => dispatch(setStrokeColor(color))}
                  className={`color-button ${strokeColor === color ? "active" : ""}`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
            <input
              type="color"
              value={strokeColor}
              onChange={(e) => dispatch(setStrokeColor(e.target.value))}
              className="color-picker"
            />
          </div>

          <div className="tool-group">
            <h3>Stroke Width</h3>
            <input
              type="range"
              min="1"
              max="20"
              value={strokeWidth}
              onChange={(e) =>
                dispatch(setStrokeWidth(parseInt(e.target.value)))
              }
              className="width-slider"
            />
            <span className="width-display">{strokeWidth}px</span>
          </div>
        </>
      )}
    </div>
  );
};

export default ToolPanel;
