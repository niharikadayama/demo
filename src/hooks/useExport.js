import { useCallback } from 'react';
import { useSelector } from 'react-redux';
import { exportAnnotatedFrame, copyToClipboard } from '../utils/exportUtils';

export const useExport = (screenShareRef) => {
  const { isActive } = useSelector(state => state.screenShare);

  const handleExport = useCallback(() => {
    if (!isActive) {
      alert('Please start screen sharing first');
      return;
    }

    if (!screenShareRef?.current) {
      alert('Screen share reference not available');
      return;
    }

    const videoRef = { current: screenShareRef.current.videoRef?.current };
    const canvasRef = { current: screenShareRef.current.canvasRef?.current };

    if (!videoRef.current || !canvasRef.current) {
      alert('Video or canvas not ready. Please try again.');
      return;
    }
    
    exportAnnotatedFrame(videoRef, canvasRef);
  }, [isActive, screenShareRef]);

  const handleCopy = useCallback(() => {
    if (!isActive) {
      alert('Please start screen sharing first');
      return;
    }

    if (!screenShareRef?.current) {
      alert('Screen share reference not available');
      return;
    }

    const videoRef = { current: screenShareRef.current.videoRef?.current };
    const canvasRef = { current: screenShareRef.current.canvasRef?.current };

    if (!videoRef.current || !canvasRef.current) {
      alert('Video or canvas not ready. Please try again.');
      return;
    }
    
    copyToClipboard(videoRef, canvasRef);
  }, [isActive, screenShareRef]);

  const canExport = isActive;

  return {
    handleExport,
    handleCopy,
    canExport
  };
};