import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import AnnotationCanvas from "../AnnotationCanvas/AnnotationCanvas";
import styles from "./ScreenShareContainer.module.css";

const ScreenShareContainer = () => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const { isActive, stream } = useSelector((state) => state.screenShare);

  useEffect(() => {
    if (isActive && stream && videoRef.current) {
      videoRef.current.srcObject = stream;

      // Handle stream end (when user stops sharing from browser UI)
      stream.getTracks().forEach((track) => {
        track.addEventListener("ended", () => {
          // You might want to dispatch a stop action here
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
        <AnnotationCanvas videoRef={videoRef} containerRef={containerRef} />
      </div>
    </div>
  );
};

export default ScreenShareContainer;
