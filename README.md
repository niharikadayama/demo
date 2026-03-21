
# Screen Share Annotation Tool

A frontend-only screen sharing application that allows users to share their screen and annotate over it in real time using a canvas overlay. Built with React, Redux, and modern web APIs.

## Features

- **Screen Sharing**: Capture and display screen content using MediaDevices API
- **Real-time Annotations**: Draw over shared screen with multiple tools
- **Drawing Tools**: Pen, highlighter, and eraser with customizable colors and stroke width
- **Undo/Redo**: Full drawing history with keyboard shortcuts (Ctrl+Z, Ctrl+Y)
- **Export Functionality**: Save annotated frames as PNG images or copy to clipboard

## Tech Stack

- **React 18** - UI library
- **Redux Toolkit** - State management
- **Redux-Saga** - Async state management
- **Vite** - Build tool (modern alternative to Webpack)
- **CSS Modules** - Component-scoped styling
- **Canvas API** - Drawing and annotation rendering
- **MediaDevices API** - Screen capture functionality

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- Modern browser with screen sharing support (Chrome, Firefox, Safari)

### Installation

1. Clone or download the project
```cd demo``` 

2. Install dependencies
```npm install```

3. Start the development server
```npm run dev```

4. Open your browser and navigate to http://localhost:5173

## Usage

1. Click **"Start Screen Share"** to begin screen capture.  
2. Select the screen or window you want to share.  
3. Enable **"Annotation Mode"** to start drawing.  

### Annotation Tools

Use the tool panel to:

- Select drawing tools:
  - Pen  
  - Highlighter  
  - Eraser  
- Choose colors and stroke width  
- Undo/redo annotations:
  - `Ctrl + Z` (Undo)  
  - `Ctrl + Y` (Redo)  

### Export

- Export annotated frames when finished.

## Canvas Layering and Scaling Approach

### Layering Architecture

The application uses a two-layer canvas system:

```
┌─────────────────────────┐
│   Annotation Canvas     │  ← Transparent overlay for drawings
│   (position: absolute)  │
├─────────────────────────┤
│   Video Element         │  ← Screen share stream display
│   (background layer)    │
└─────────────────────────┘
```

- **Video Layer**: Displays the actual screen share stream using HTML5 video element
- **Annotation Layer**: Transparent canvas positioned absolutely on top for drawings

### Scaling Strategy

The canvas scaling system ensures annotations stay aligned with the video content across different screen sizes:

**Dimension Calculation**:
- Calculate video display size based on container dimensions and aspect ratio
- Maintain video aspect ratio while fitting container bounds

**Canvas Sizing**:
- Canvas dimensions match the actual video display size
- Scale factor calculated as: `displaySize / actualVideoSize`

**Coordinate Translation**:
- Mouse coordinates converted to canvas-relative positions
- Scaling applied to maintain annotation accuracy

**Resize Handling**:
- Debounced resize events (100ms delay) to avoid excessive recalculation
- Canvas content preserved and scaled during resize using `toDataURL()`
- Annotations redrawn at new dimensions maintaining relative positions

```javascript
// Example scaling calculation
const scaleX = displayWidth / video.videoWidth;
const scaleY = displayHeight / video.videoHeight;
const scale = Math.min(scaleX, scaleY);
```

## Key Architectural Decisions

### 1. State Management Pattern

**Redux with Redux-Saga**: Chose this combination for predictable state management and clean handling of async operations like screen sharing permissions.

```javascript
// State structure
{
  screenShare: { isActive, stream, error, isLoading },
  annotation: { currentTool, strokeColor, strokeWidth, isAnnotationMode },
  canvas: { scale, dimensions, history, historyStep }
}
```

**Why Redux-Saga**: Screen sharing involves complex async flows with potential failures. Saga provides better error handling and cancellation compared to thunks.

### 2. Component Architecture

**Modular Design**: Each component has its own folder with CSS modules for better maintainability and code splitting.

```
components/
├── ControlBar/           # Screen share controls
├── ToolPanel/           # Drawing tools and settings
├── ScreenShareContainer/ # Video display and canvas wrapper
└── AnnotationCanvas/    # Drawing canvas logic
```

**Custom Hooks**: Business logic extracted into reusable hooks:
- `useCanvasResize`: Handles canvas dimension management
- `useDrawing`: Manages drawing state and events
- `useDrawingHistory`: Implements undo/redo functionality
- `useExport`: Handles image export and clipboard operations

### 3. Performance Optimizations

- **CSS Modules**: Component-scoped styling prevents conflicts and enables better performance through code splitting
- **Debounced Operations**: Resize events and history saving use debouncing to reduce computational overhead
- **Memory Management**: Proper cleanup of event listeners, video streams, and canvas references to prevent memory leaks

### 4. Build Tool Choice

**Vite over Webpack**: Modern build tool chosen for:
- Faster development server with HMR
- Better ES modules support
- Simpler configuration
- Superior development experience

While the assignment mentioned Webpack, Vite provides the same capabilities with better performance and developer experience.

### 5. Error Handling Strategy

**Graceful Degradation**: Application handles various failure scenarios:
- Screen sharing permission denial
- Browser compatibility issues
- Canvas operation failures
- Export functionality fallbacks

**User Feedback**: Clear error messages and loading states for better UX.

## Browser Compatibility

- **Chrome/Chromium**: Full support
- **Firefox**: Full support
- **Safari**: Screen sharing support varies by version
- **Edge**: Full support

## Limitations

- Frontend-only application (no collaboration features)
- Single-user experience
- Requires modern browser with MediaDevices API support
- Screen sharing requires user permission and HTTPS in production

## Future Enhancements

- Annotation collaboration (requires backend)
- Mobile device support improvements

Vercel url : https://genea-assignment.vercel.app/

<img width="1023" height="782" alt="Screenshot 2026-03-21 at 3 40 40 PM" src="https://github.com/user-attachments/assets/38e8702c-1d28-4d96-8445-bd104d0d742d" />

<img width="1090" height="796" alt="Screenshot 2026-03-21 at 3 56 15 PM" src="https://github.com/user-attachments/assets/b1706d09-ae45-4d71-b54d-c65c91df9e88" />

