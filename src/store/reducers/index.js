import { combineReducers } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

// Screen Share
const screenShareSlice = createSlice({
  name: 'screenShare',
  initialState: {
    isActive: false,
    stream: null,
    error: null,
    isLoading: false,
  },
  reducers: {
    startRequest: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    startSuccess: (state, action) => {
      state.isActive = true;
      state.stream = action.payload;
      state.isLoading = false;
    },
    startFailure: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    stop: (state) => {
      state.isActive = false;
      state.stream = null;
      state.error = null;
      state.isLoading = false;
    },
  },
  // Handle saga actions
  extraReducers: (builder) => {
    builder
      .addCase('SCREEN_SHARE_REQUEST', (state) => {
        state.isLoading = true;
        state.error = null;
      });
  },
});

// Annotation 
const annotationSlice = createSlice({
  name: 'annotation',
  initialState: {
    currentTool: 'pen',
    strokeColor: '#A00000',
    strokeWidth: 3,
    isAnnotationMode: false,
    isDrawing: false,
  },
  reducers: {
    setDrawingTool: (state, action) => {
      state.currentTool = action.payload;
    },
    setStrokeColor: (state, action) => {
      state.strokeColor = action.payload;
    },
    setStrokeWidth: (state, action) => {
      state.strokeWidth = action.payload;
    },
    toggleAnnotationMode: (state) => {
      state.isAnnotationMode = !state.isAnnotationMode;
    },
    setDrawingState: (state, action) => {
      state.isDrawing = action.payload;
    },
  },
});

// Canvas
const canvasSlice = createSlice({
  name: 'canvas',
  initialState: {
    scale: 1,
    dimensions: { width: 0, height: 0 },
    annotations: [],
    history: [],
    historyStep: -1, 
  },
  reducers: {
    updateScale: (state, action) => {
      state.scale = action.payload;
    },
    updateDimensions: (state, action) => {
      state.dimensions = action.payload;
    },
    clearAnnotations: (state) => {
      state.annotations = [];
      state.history = [];
      state.historyStep = -1;
    },
    addToHistory: (state, action) => {
      state.history = state.history.slice(0, state.historyStep + 1);
      state.history.push(action.payload);
      state.historyStep += 1;
      if (state.history.length > 20) {
        state.history = state.history.slice(1);
        state.historyStep = 19;
      }
    },
    undo: (state) => {
      if (state.historyStep > 0) {
        state.historyStep -= 1;
      }
    },
    redo: (state) => {
      if (state.historyStep < state.history.length - 1) {
        state.historyStep += 1;
      }
    },
  },
});

export const screenShareActions = screenShareSlice.actions;
export const annotationActions = annotationSlice.actions;
export const canvasActions = canvasSlice.actions;

export default combineReducers({
  screenShare: screenShareSlice.reducer,
  annotation: annotationSlice.reducer,
  canvas: canvasSlice.reducer,
});