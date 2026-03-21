import React, { useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import { useCanvasResize } from "../../hooks/useCanvasResize";
import { useDrawing } from "../../hooks/useDrawing";
import { clearCanvas } from "../../utils/canvasUtils";
import { getCursorClass } from "../../utils/drawingUtils";
import { createMouseEventFromTouch } from "../../utils/eventUtils";
import styles from "./AnnotationCanvas.module.css";

const AnnotationCanvas = ({ videoRef, containerRef }) => {
  const canvasRef = useRef(null);
  const { isAnnotationMode, currentTool } = useSelector(
    (state) => state.annotation,
  );
  const { annotations } = useSelector((state) => state.canvas);

  // Custom hooks
  useCanvasResize(videoRef, containerRef, canvasRef);
  const { startDrawing, draw, stopDrawing } = useDrawing(canvasRef);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.addEventListener("mousedown", startDrawing);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("mouseup", stopDrawing);
    canvas.addEventListener("mouseout", stopDrawing);

    // Touch events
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

  // Clear canvas when annotations are cleared
  useEffect(() => {
    if (annotations.length === 0) {
      clearCanvas(canvasRef.current);
    }
  }, [annotations]);

  const getCanvasClasses = () => {
    const classes = [styles.canvas];
    if (isAnnotationMode) {
      classes.push(styles.drawingMode);
      classes.push(styles[getCursorClass(currentTool)]);
    }
    return classes.join(" ");
  };

  return (
    <canvas
      ref={canvasRef}
      className={getCanvasClasses()}
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        pointerEvents: isAnnotationMode ? "auto" : "none",
      }}
    />
  );
};

export default AnnotationCanvas;
