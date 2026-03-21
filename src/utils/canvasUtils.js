export const calculateCanvasSize = (video, container) => {
  if (!video || !container) {
    return null;
  }

  // Check if video has valid dimensions
  if (video.videoWidth === 0 || video.videoHeight === 0) {
    console.warn('Video dimensions not ready yet');
    return null;
  }

  const containerRect = container.getBoundingClientRect();
  
  // Check if container has valid dimensions
  if (containerRect.width <= 0 || containerRect.height <= 0) {
    console.warn('Container dimensions not ready yet');
    return null;
  }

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

  // Make sure we don't return zero or negative dimensions
  displayWidth = Math.max(1, Math.floor(displayWidth));
  displayHeight = Math.max(1, Math.floor(displayHeight));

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
  if (!canvas || canvas.width <= 0 || canvas.height <= 0) return;
  
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
};