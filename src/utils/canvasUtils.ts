/**
 * Physical pixel ratio scaling helper for high-precision 2D canvas simulations.
 * Ensures crisp rendering on High-DPI, Retina, and 120Hz displays without distorting CSS layouts.
 */
export function fixSimulationCanvasScale(canvasElement: HTMLCanvasElement): { width: number; height: number; dpr: number } {
  const ctx = canvasElement.getContext('2d');
  if (!ctx) return { width: canvasElement.width, height: canvasElement.height, dpr: 1 };

  // Tracks the device physical pixel ratio (handles high-end Retina or 120Hz screens perfectly)
  const devicePixelRatio = window.devicePixelRatio || 1;
  
  const displayWidth = canvasElement.parentElement?.clientWidth || canvasElement.clientWidth || 640;
  const displayHeight = canvasElement.parentElement?.clientHeight || canvasElement.clientHeight || 400;
  
  if (displayWidth > 0 && displayHeight > 0) {
    // Scale canvas buffer size without distorting CSS grid measurements
    canvasElement.width = displayWidth * devicePixelRatio;
    canvasElement.height = displayHeight * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);
  }

  return { width: displayWidth, height: displayHeight, dpr: devicePixelRatio };
}
