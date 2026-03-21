export const exportAnnotatedFrame = (videoRef, canvasRef) => {
  if (!videoRef.current || !canvasRef.current) {
    console.error('Video or canvas reference not available');
    return;
  }

  const video = videoRef.current;
  const annotationCanvas = canvasRef.current;

  // Create a temporary canvas for combining video + annotations
  const exportCanvas = document.createElement('canvas');
  const ctx = exportCanvas.getContext('2d');

  // Set dimensions to match the annotation canvas
  exportCanvas.width = annotationCanvas.width;
  exportCanvas.height = annotationCanvas.height;

  try {
    // Draw the current video frame
    ctx.drawImage(video, 0, 0, exportCanvas.width, exportCanvas.height);
    
    // Draw annotations on top
    ctx.drawImage(annotationCanvas, 0, 0);

    // Generate filename with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const filename = `screen-annotation-${timestamp}.png`;

    // Create download
    exportCanvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Clean up the object URL
        setTimeout(() => URL.revokeObjectURL(url), 100);
      }
    }, 'image/png', 0.9);

  } catch (error) {
    console.error('Export failed:', error);
    alert('Export failed. Please try again.');
  }
};

export const copyToClipboard = async (videoRef, canvasRef) => {
  if (!videoRef.current || !canvasRef.current) {
    console.error('Video or canvas reference not available');
    return;
  }

  const video = videoRef.current;
  const annotationCanvas = canvasRef.current;

  const exportCanvas = document.createElement('canvas');
  const ctx = exportCanvas.getContext('2d');

  exportCanvas.width = annotationCanvas.width;
  exportCanvas.height = annotationCanvas.height;

  try {
    ctx.drawImage(video, 0, 0, exportCanvas.width, exportCanvas.height);
    ctx.drawImage(annotationCanvas, 0, 0);

    // Convert to blob and copy to clipboard
    exportCanvas.toBlob(async (blob) => {
      if (blob && navigator.clipboard && navigator.clipboard.write) {
        try {
          await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob })
          ]);
          alert('Image copied to clipboard!');
        } catch (err) {
          console.error('Failed to copy to clipboard:', err);
          alert('Failed to copy to clipboard. Please use download instead.');
        }
      } else {
        alert('Clipboard not supported. Image will be downloaded instead.');
        exportAnnotatedFrame(videoRef, canvasRef);
      }
    }, 'image/png', 0.9);

  } catch (error) {
    console.error('Copy failed:', error);
    alert('Copy failed. Please try again.');
  }
};