import { useCallback, useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { updateCanvasScale, updateCanvasDimensions } from '../store/actions';
import { calculateCanvasSize } from '../utils/canvasUtils';

export const useCanvasResize = (videoRef, containerRef, canvasRef) => {
  const dispatch = useDispatch();
  const resizeTimeoutRef = useRef(null);
  const previousImageRef = useRef(null);

  const updateCanvasSize = useCallback(() => {
    if (!videoRef.current || !canvasRef.current || !containerRef.current) return;

    const dimensions = calculateCanvasSize(videoRef.current, containerRef.current);
    if (!dimensions || dimensions.width <= 0 || dimensions.height <= 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Save current content only if canvas has valid dimensions
    let savedImage = null;
    let oldWidth = canvas.width;
    let oldHeight = canvas.height;
    
    if (oldWidth > 0 && oldHeight > 0) {
      try {
        // Save current canvas as image
        savedImage = canvas.toDataURL();
      } catch (error) {
        console.warn('Could not save canvas content:', error);
      }
    }

    // Update canvas size
    canvas.width = dimensions.width;
    canvas.height = dimensions.height;
    canvas.style.width = dimensions.width + 'px';
    canvas.style.height = dimensions.height + 'px';

    // Restore previous content if it exists and had valid dimensions
    if (savedImage && oldWidth > 0 && oldHeight > 0) {
      const img = new Image();
      img.onload = () => {
        try {
          // Clear canvas first
          ctx.clearRect(0, 0, dimensions.width, dimensions.height);
          // Draw scaled image
          ctx.drawImage(img, 0, 0, oldWidth, oldHeight, 0, 0, dimensions.width, dimensions.height);
        } catch (error) {
          console.warn('Could not restore canvas content:', error);
        }
      };
      img.src = savedImage;
    }

    // Update Redux state
    dispatch(updateCanvasScale(dimensions.scale));
    dispatch(updateCanvasDimensions({ 
      width: dimensions.width, 
      height: dimensions.height 
    }));

    console.log('Canvas resized to:', dimensions);
  }, [dispatch, videoRef, containerRef, canvasRef]);

  // Simple debounced resize
  const handleResize = useCallback(() => {
    if (resizeTimeoutRef.current) {
      clearTimeout(resizeTimeoutRef.current);
    }
    
    resizeTimeoutRef.current = setTimeout(() => {
      updateCanvasSize();
    }, 100);
  }, [updateCanvasSize]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleVideoLoad = () => {
      // Small delay to make sure video dimensions are available
      setTimeout(updateCanvasSize, 50);
    };

    video.addEventListener('loadedmetadata', handleVideoLoad);
    window.addEventListener('resize', handleResize);

    // Try initial setup
    if (video.readyState >= 1) {
      setTimeout(updateCanvasSize, 50);
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleVideoLoad);
      window.removeEventListener('resize', handleResize);
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, [updateCanvasSize, handleResize, videoRef]);

  return updateCanvasSize;
};