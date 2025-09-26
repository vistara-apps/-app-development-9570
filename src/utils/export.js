import html2canvas from 'html2canvas';

export const exportAsImage = async (element, filename = 'wordwarp-art', format = 'png') => {
  if (!element) {
    throw new Error('No element provided for export');
  }

  try {
    // Configure html2canvas options for better quality
    const canvas = await html2canvas(element, {
      backgroundColor: '#ffffff',
      scale: 2, // Higher resolution
      useCORS: true,
      allowTaint: true,
      logging: false,
      width: element.scrollWidth,
      height: element.scrollHeight,
    });

    // Convert canvas to blob
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('Failed to create image blob'));
          return;
        }

        // Create download link
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${filename}.${format}`;
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Cleanup
        URL.revokeObjectURL(url);
        resolve(blob);
      }, `image/${format}`, 0.9);
    });
  } catch (error) {
    console.error('Export failed:', error);
    throw new Error('Failed to export image. Please try again.');
  }
};

export const exportAsGIF = async (element, filename = 'wordwarp-art', duration = 2000) => {
  // For GIF export, we would need additional libraries like gif.js
  // For now, we'll fall back to image export
  console.warn('GIF export not yet implemented, falling back to PNG');
  return exportAsImage(element, filename, 'png');
};

export const exportAsSVG = async (element, filename = 'wordwarp-art') => {
  try {
    // Get the computed styles and create SVG
    const rect = element.getBoundingClientRect();
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', rect.width.toString());
    svg.setAttribute('height', rect.height.toString());
    svg.setAttribute('viewBox', `0 0 ${rect.width} ${rect.height}`);

    // Clone the element and convert to SVG format
    const foreignObject = document.createElementNS('http://www.w3.org/2000/svg', 'foreignObject');
    foreignObject.setAttribute('width', '100%');
    foreignObject.setAttribute('height', '100%');
    
    const clonedElement = element.cloneNode(true);
    foreignObject.appendChild(clonedElement);
    svg.appendChild(foreignObject);

    // Serialize and download
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svg);
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.svg`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
    return blob;
  } catch (error) {
    console.error('SVG export failed:', error);
    throw new Error('Failed to export SVG. Please try again.');
  }
};