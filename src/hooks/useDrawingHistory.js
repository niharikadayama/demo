import { useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToHistory } from '../store/actions';

export const useDrawingHistory = (canvasRef) => {
  const dispatch = useDispatch();
  const { history, historyStep } = useSelector(state => state.canvas);
  const saveTimeoutRef = useRef(null);

  const saveToHistory = useCallback(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const imageData = canvas.toDataURL();
    dispatch(addToHistory(imageData));
  }, [dispatch, canvasRef]);

  const saveToHistoryDelayed = useCallback(() => {
    // Clear existing timeout
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    
    // Save after user stops drawing for 500ms
    saveTimeoutRef.current = setTimeout(() => {
      saveToHistory();
    }, 500);
  }, [saveToHistory]);

  const restoreFromHistory = useCallback((step) => {
    if (!canvasRef.current || !history[step]) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    
    img.src = history[step];
  }, [history, canvasRef]);

  const canUndo = historyStep > 0;
  const canRedo = historyStep < history.length - 1;

  return {
    saveToHistory,
    saveToHistoryDelayed,
    restoreFromHistory,
    canUndo,
    canRedo,
    currentStep: historyStep
  };
};