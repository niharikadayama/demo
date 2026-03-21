import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setTool,
  setStrokeColor,
  setStrokeWidth,
  toggleAnnotation,
  undo,
  redo,
} from "../../store/actions";
import { useDrawingHistory } from "../../hooks/useDrawingHistory";
import { useExport } from "../../hooks/useExport";
import styles from "./ToolPanel.module.css";

const ToolPanel = ({ screenShareRef }) => {
  const dispatch = useDispatch();
  const { currentTool, strokeColor, strokeWidth, isAnnotationMode } =
    useSelector((state) => state.annotation);
  const { isActive } = useSelector((state) => state.screenShare);

  // Get refs from parent component
  const videoRef = screenShareRef?.current?.videoRef;
  const canvasRef = null; // We'll get this from AnnotationCanvas

  const { canUndo, canRedo } = useDrawingHistory(canvasRef);
  const { handleExport, handleCopy, canExport } = useExport(screenShareRef);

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
      <div className={styles.toolPanel}>
        <div className={styles.disabled}>
          <p>Start screen sharing to access annotation tools</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.toolPanel}>
      <div className={styles.toolGroup}>
        <h3>Annotation Mode</h3>
        <button
          onClick={() => dispatch(toggleAnnotation())}
          className={`${styles.toggleBtn} ${isAnnotationMode ? styles.active : ""}`}
        >
          {isAnnotationMode ? "Disable Annotations" : "Enable Annotations"}
        </button>
      </div>

      {isAnnotationMode && (
        <>
          <div className={styles.toolGroup}>
            <h3>History</h3>
            <div className={styles.historyControls}>
              <button
                onClick={() => dispatch(undo())}
                disabled={!canUndo}
                className={styles.historyBtn}
                title="Undo (Ctrl+Z)"
              >
                ↩ Undo
              </button>
              <button
                onClick={() => dispatch(redo())}
                disabled={!canRedo}
                className={styles.historyBtn}
                title="Redo (Ctrl+Y)"
              >
                ↪ Redo
              </button>
            </div>
          </div>

          <div className={styles.toolGroup}>
            <h3>Drawing Tools</h3>
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => dispatch(setTool(tool.id))}
                className={`${styles.toolButton} ${currentTool === tool.id ? styles.active : ""}`}
              >
                <span className={styles.toolIcon}>{tool.icon}</span>
                {tool.name}
              </button>
            ))}
          </div>

          <div className={styles.toolGroup}>
            <h3>Stroke Color</h3>
            <div className={styles.colorGrid}>
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => dispatch(setStrokeColor(color))}
                  className={`${styles.colorButton} ${strokeColor === color ? styles.active : ""}`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
            <input
              type="color"
              value={strokeColor}
              onChange={(e) => dispatch(setStrokeColor(e.target.value))}
              className={styles.colorPicker}
            />
          </div>

          <div className={styles.toolGroup}>
            <h3>Stroke Width</h3>
            <input
              type="range"
              min="1"
              max="20"
              value={strokeWidth}
              onChange={(e) =>
                dispatch(setStrokeWidth(parseInt(e.target.value)))
              }
              className={styles.widthSlider}
            />
            <span className={styles.widthDisplay}>{strokeWidth}px</span>
          </div>
        </>
      )}

      {canExport && (
        <div className={styles.toolGroup}>
          <h3>Export</h3>
          <button
            onClick={handleExport}
            className={styles.exportBtn}
            title="Download current frame with annotations"
          >
            📥 Download Image
          </button>
          <button
            onClick={handleCopy}
            className={styles.exportBtn}
            title="Copy to clipboard"
          >
            📋 Copy to Clipboard
          </button>
        </div>
      )}
    </div>
  );
};;

export default ToolPanel;