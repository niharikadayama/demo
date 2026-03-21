import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  startScreenShare,
  screenShareStop,
  clearAnnotations,
} from "../../store/actions";
import styles from "./ControlBar.module.css";

const ControlBar = () => {
  const dispatch = useDispatch();
  const { isActive, isLoading, error } = useSelector(
    (state) => state.screenShare,
  );
  const { isAnnotationMode } = useSelector((state) => state.annotation);

  const handleStartScreenShare = () => {
    dispatch(startScreenShare());
  };

  const handleStopScreenShare = () => {
    dispatch(screenShareStop());
  };

  const handleClearAnnotations = () => {
    dispatch(clearAnnotations());
  };

  return (
    <div className={styles.controlBar}>
      <div className={styles.controlGroup}>
        {!isActive ? (
          <button
            onClick={handleStartScreenShare}
            disabled={isLoading}
            className={styles.startBtn}
          >
            {isLoading ? "Starting..." : "Start Screen Share"}
          </button>
        ) : (
          <button onClick={handleStopScreenShare} className={styles.stopBtn}>
            Stop Screen Share
          </button>
        )}
      </div>

      {isActive && (
        <div className={styles.controlGroup}>
          <button onClick={handleClearAnnotations} className={styles.clearBtn}>
            Clear Annotations
          </button>
          <span className={styles.statusIndicator}>
            Annotation Mode: {isAnnotationMode ? "ON" : "OFF"}
          </span>
        </div>
      )}

      {error && <div className={styles.errorMessage}>Error: {error}</div>}
    </div>
  );
};

export default ControlBar;
