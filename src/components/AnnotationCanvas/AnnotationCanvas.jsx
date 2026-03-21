import React, { useRef, useEffect, forwardRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useCanvasResize } from "../../hooks/useCanvasResize";
import { useDrawing } from "../../hooks/useDrawing";
import { useDrawingHistory } from "../../hooks/useDrawingHistory";
import { clearCanvas } from "../../utils/canvasUtils";
import { createMouseEventFromTouch } from "../../utils/eventUtils";
import { undo, redo } from "../../store/actions";
import styles from "./AnnotationCanvas.module.css";

const AnnotationCanvas = forwardRef(({ videoRef, containerRef }, ref) => {
  const dispatch = useDispatch();
  const canvasRef = useRef(null);

  // Expose canvas ref to parent
  React.useImperativeHandle(ref, () => ({
    canvasRef: canvasRef,
  }));

  const { isAnnotationMode, currentTool } = useSelector(
    (state) => state.annotation,
  );
  const { annotations, history, historyStep } = useSelector(
    (state) => state.canvas,
  );

  // Custom hooks
  useCanvasResize(videoRef, containerRef, canvasRef);
  const { saveToHistoryDelayed, restoreFromHistory, canUndo, canRedo } =
    useDrawingHistory(canvasRef);

  const { startDrawing, draw, stopDrawing } = useDrawing(
    canvasRef,
    saveToHistoryDelayed,
  );

  // Keyboard shortcuts for undo/redo
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === "z" && !e.shiftKey && canUndo) {
          e.preventDefault();
          dispatch(undo());
        } else if (
          (e.key === "y" || (e.key === "z" && e.shiftKey)) &&
          canRedo
        ) {
          e.preventDefault();
          dispatch(redo());
        }
      }
    };

    if (isAnnotationMode) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dispatch, canUndo, canRedo, isAnnotationMode]);

  // Restore from history when step changes
  useEffect(() => {
    if (history.length > 0 && historyStep >= 0) {
      restoreFromHistory(historyStep);
    }
  }, [historyStep, restoreFromHistory, history.length]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.addEventListener("mousedown", startDrawing);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("mouseup", stopDrawing);
    canvas.addEventListener("mouseout", stopDrawing);

    const handleTouchStart = (e) => {
      const mouseEvent = createMouseEventFromTouch(e, "mousedown");
      startDrawing(mouseEvent);
    };

    const handleTouchMove = (e) => {
      const mouseEvent = createMouseEventFromTouch(e, "mousemove");
      draw(mouseEvent);
    };

    canvas.addEventListener("touchstart", handleTouchStart);
    canvas.addEventListener("touchmove", handleTouchMove);
    canvas.addEventListener("touchend", stopDrawing);

    return () => {
      canvas.removeEventListener("mousedown", startDrawing);
      canvas.removeEventListener("mousemove", draw);
      canvas.removeEventListener("mouseup", stopDrawing);
      canvas.removeEventListener("mouseout", stopDrawing);
      canvas.removeEventListener("touchstart", handleTouchStart);
      canvas.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("touchend", stopDrawing);
    };
  }, [startDrawing, draw, stopDrawing]);

  useEffect(() => {
    if (annotations.length === 0) {
      clearCanvas(canvasRef.current);
    }
  }, [annotations]);

  return (
    <canvas
      ref={canvasRef}
      className={`${styles.canvas} ${
        isAnnotationMode ? styles.drawingMode : ""
      }`}
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        pointerEvents: isAnnotationMode ? "auto" : "none",
        cursor: isAnnotationMode ? "crosshair" : "default",
      }}
    />
  );
});

AnnotationCanvas.displayName = "AnnotationCanvas";

export default AnnotationCanvas;
