import React, { useRef, useEffect, useState } from 'react';

export default function HiraganaStrokeOrder({ kana }) {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const startDrawing = (e) => {
    setIsDrawing(true);
    draw(e);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const ctx = canvasRef.current.getContext('2d');
    const rect = canvasRef.current.getBoundingClientRect();
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#FF0080';

    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath();
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <h2 className="text-2xl font-semibold text-purple-700">{kana}</h2>

      <img
        src={`/stroke-gifs/${kana}.gif`}
        alt={`${kana} stroke order`}
        className="w-32 h-32 border-2 border-purple-300 rounded"
      />

      <div className="relative w-32 h-32">
        <img
          src={`/tracing-guides/${kana}.png`}
          alt="Trace guide"
          className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none"
        />

        <canvas
          ref={canvasRef}
          width={128}
          height={128}
          className="absolute top-0 left-0 border-2 border-gray-300"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
        />
      </div>
    </div>
  );
}
