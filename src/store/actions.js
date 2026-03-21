import { screenShareActions, annotationActions, canvasActions } from './reducers';

// To trigger saga 
export const startScreenShare = () => ({
  type: 'SCREEN_SHARE_REQUEST'
});

// Screen Share
export const screenShareSuccess = screenShareActions.startSuccess;
export const screenShareFail = screenShareActions.startFailure;
export const screenShareStop = screenShareActions.stop;

// Annotation  
export const setTool = annotationActions.setDrawingTool;
export const setStrokeColor = annotationActions.setStrokeColor;
export const setStrokeWidth = annotationActions.setStrokeWidth;
export const toggleAnnotation = annotationActions.toggleAnnotationMode;
export const setDrawingState = annotationActions.setDrawingState;

// Canvas
export const updateCanvasScale = canvasActions.updateScale;
export const updateCanvasDimensions = canvasActions.updateDimensions;
export const clearAnnotations = canvasActions.clearAnnotations;
export const addToHistory = canvasActions.addToHistory;
export const undo = canvasActions.undo;
export const redo = canvasActions.redo;

export { screenShareActions, annotationActions, canvasActions };