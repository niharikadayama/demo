export const createMouseEventFromTouch = (touchEvent, eventType) => {
  const touch = touchEvent.touches[0];
  return new MouseEvent(eventType, {
    clientX: touch.clientX,
    clientY: touch.clientY
  });
};

export const preventDefaultAndStopPropagation = (event) => {
  event.preventDefault();
  event.stopPropagation();
};