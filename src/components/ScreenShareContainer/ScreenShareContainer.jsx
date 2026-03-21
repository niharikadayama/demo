import React, { useEffect, useRef, forwardRef } from "react";
import { useSelector } from "react-redux";
import AnnotationCanvas from "../AnnotationCanvas/AnnotationCanvas";
import styles from "./ScreenShareContainer.module.css";

const ScreenShareContainer = forwardRef((props, ref) => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const annotationCanvasRef = useRef(null);
  const { isActive, stream } = useSelector((state) => state.screenShare);

  // Expose all refs to parent component
  React.useImperativeHandle(ref, () => ({
    videoRef: videoRef,
    containerRef: containerRef,
    canvasRef: annotationCanvasRef?.current?.canvasRef,
  }));

  useEffect(() => {
    if (isActive && stream && videoRef.current) {
      videoRef.current.srcObject = stream;

      stream.getTracks().forEach((track) => {
        track.addEventListener("ended", () => {
          console.log("Screen share ended by user");
        });
      });
    }

    return () => {
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, [isActive, stream]);

  if (!isActive) {
    return (
      <div className={styles.container}>
        <div className={styles.placeholder}>
          <h2>No Screen Share Active</h2>
          <p>Click "Start Screen Share" to begin</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.videoContainer}>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={styles.video}
          onLoadedMetadata={() => {
            console.log("Video loaded");
          }}
        />
        <AnnotationCanvas
          ref={annotationCanvasRef}
          videoRef={videoRef}
          containerRef={containerRef}
        />
      </div>
    </div>
  );
});

ScreenShareContainer.displayName = "ScreenShareContainer";

export default ScreenShareContainer;
