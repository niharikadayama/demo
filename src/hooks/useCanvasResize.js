import { useCallback, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { updateCanvasScale, updateCanvasDimensions } from '../store/actions';
import { calculateCanvasSize } from '../utils/canvasUtils';

export const useCanvasResize = (videoRef, containerRef, canvasRef) => {
  const dispatch = useDispatch();

  const updateCanvasSize = useCallback(() => {
    if (!videoRef.current || !canvasRef.current || !containerRef.current) return;

    const dimensions = calculateCanvasSize(videoRef.current, containerRef.current);
    if (!dimensions) return;

    const canvas = canvasRef.current;
    canvas.width = dimensions.width;
    canvas.height = dimensions.height;
    canvas.style.width = dimensions.width + 'px';
    canvas.style.height = dimensions.height + 'px';

    dispatch(updateCanvasScale(dimensions.scale));
    dispatch(updateCanvasDimensions({ 
      width: dimensions.width, 
      height: dimensions.height 
    }));
  }, [dispatch, videoRef, containerRef, canvasRef]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => updateCanvasSize();
    const handleResize = () => updateCanvasSize();

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    window.addEventListener('resize', handleResize);

    if (video.readyState >= 1) {
      updateCanvasSize();
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      window.removeEventListener('resize', handleResize);
    };
  }, [updateCanvasSize, videoRef]);

  return updateCanvasSize;
};