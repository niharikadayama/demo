export const calculateCanvasSize = (video, container) => {
  if (!video || !container || video.videoWidth === 0 || video.videoHeight === 0) {
    return null;
  }

  const containerRect = container.getBoundingClientRect();
  const videoAspectRatio = video.videoWidth / video.videoHeight;
  const containerAspectRatio = containerRect.width / containerRect.height;

  let displayWidth, displayHeight;

  if (videoAspectRatio > containerAspectRatio) {
    displayWidth = containerRect.width;
    displayHeight = containerRect.width / videoAspectRatio;
  } else {
    displayHeight = containerRect.height;
    displayWidth = containerRect.height * videoAspectRatio;
  }

  const scaleX = displayWidth / video.videoWidth;
  const scaleY = displayHeight / video.videoHeight;
  const scale = Math.min(scaleX, scaleY);

  return {
    width: displayWidth,
    height: displayHeight,
    scale
  };
};

export const getMousePosition = (event, canvas) => {
  if (!canvas) return null;
  
  const rect = canvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };
};

export const clearCanvas = (canvas) => {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
};