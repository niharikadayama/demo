import { useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setDrawingState } from '../store/actions';
import { getMousePosition } from '../utils/canvasUtils';
import { setupDrawingContext, drawLine } from '../utils/drawingUtils';

export const useDrawing = (canvasRef, onDrawingComplete) => {
  const dispatch = useDispatch();
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  
  const { isAnnotationMode, currentTool, strokeColor, strokeWidth } = useSelector(
    state => state.annotation
  );

  const startDrawing = useCallback((e) => {
    if (!isAnnotationMode || !canvasRef.current) return;

    isDrawingRef.current = true;
    dispatch(setDrawingState(true));

    const pos = getMousePosition(e, canvasRef.current);
    lastPointRef.current = pos;
    e.preventDefault();
  }, [isAnnotationMode, canvasRef, dispatch]);

  const draw = useCallback((e) => {
    if (!isDrawingRef.current || !canvasRef.current || !lastPointRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const currentPos = getMousePosition(e, canvas);

    if (!currentPos) return;

    setupDrawingContext(ctx, currentTool, strokeColor, strokeWidth);
    drawLine(ctx, lastPointRef.current, currentPos);

    lastPointRef.current = currentPos;
    e.preventDefault();
  }, [currentTool, strokeColor, strokeWidth]);

  const stopDrawing = useCallback(() => {
    if (!isDrawingRef.current) return;
    
    isDrawingRef.current = false;
    dispatch(setDrawingState(false));
    lastPointRef.current = null;
    
    if (onDrawingComplete) {
      onDrawingComplete();
    }
  }, [dispatch, onDrawingComplete]);

  return {
    startDrawing,
    draw,
    stopDrawing
  };
};