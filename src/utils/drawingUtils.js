export const setupDrawingContext = (ctx, tool, color, width) => {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (tool === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = width * 2;
  } else {
    ctx.globalCompositeOperation = 'source-over';
    ctx.lineWidth = width;
    
    if (tool === 'highlighter') {
      ctx.globalAlpha = 0.3;
      ctx.strokeStyle = color;
    } else {
      ctx.globalAlpha = 1;
      ctx.strokeStyle = color;
    }
  }
};

export const drawLine = (ctx, fromPoint, toPoint) => {
  ctx.beginPath();
  ctx.moveTo(fromPoint.x, fromPoint.y);
  ctx.lineTo(toPoint.x, toPoint.y);
  ctx.stroke();
};

export const getCursorClass = (tool) => {
  const cursorMap = {
    pen: 'penCursor',
    highlighter: 'highlighterCursor',
    eraser: 'eraserCursor'
  };
  return cursorMap[tool] || 'penCursor';
};