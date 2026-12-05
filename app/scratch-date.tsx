"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

const width = 640;
const height = 180;
const brushSize = 68;
const revealThreshold = 0.31;

type Stroke = { pointerId: number; x: number; y: number; moves: number };

function paintFoil(context: CanvasRenderingContext2D, label: string) {
  const foil = context.createLinearGradient(0, height, width, 0);
  foil.addColorStop(0, "#c59c62");
  foil.addColorStop(0.55, "#f4deb2");
  foil.addColorStop(1, "#d0a66c");
  context.fillStyle = foil;
  context.fillRect(0, 0, width, height);

  context.strokeStyle = "#80572d85";
  context.strokeRect(10.5, 10.5, width - 21, height - 21);
  context.fillStyle = "#513223";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "600 27px Georgia, serif";
  context.fillText(label.toUpperCase(), width / 2, height / 2, width - 58);
}

function enoughFoilRemoved(context: CanvasRenderingContext2D) {
  const pixels = context.getImageData(0, 0, width, height).data;
  let cleared = 0;
  let sampled = 0;

  for (let y = 4; y < height; y += 8) {
    for (let x = 4; x < width; x += 8) {
      sampled += 1;
      if (pixels[(y * width + x) * 4 + 3] < 48) cleared += 1;
    }
  }

  return cleared / sampled >= revealThreshold;
}

function canvasPoint(event: PointerEvent<HTMLCanvasElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  return {
    x: (event.clientX - bounds.left) * width / bounds.width,
    y: (event.clientY - bounds.top) * height / bounds.height,
  };
}

type ScratchDateProps = {
  children: ReactNode;
  label: string;
  keyboardLabel: string;
};

export default function ScratchDate({ children, label, keyboardLabel }: ScratchDateProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const dateRef = useRef<HTMLDivElement>(null);
  const strokeRef = useRef<Stroke | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !context) {
      panelRef.current?.setAttribute("data-fallback", "");
      return;
    }

    context.globalCompositeOperation = "source-over";
    paintFoil(context, label);
    canvas.dataset.painted = "";
    contextRef.current = context;
  }, [label]);

  function startScratch(event: PointerEvent<HTMLCanvasElement>) {
    const context = contextRef.current;
    if (!context || strokeRef.current || event.button !== 0) return;

    const point = canvasPoint(event);
    event.currentTarget.setPointerCapture(event.pointerId);
    strokeRef.current = { ...point, pointerId: event.pointerId, moves: 0 };
    context.globalCompositeOperation = "destination-out";
    context.fillStyle = "#000";
    context.beginPath();
    context.arc(point.x, point.y, brushSize / 2, 0, 2 * Math.PI);
    context.fill();
  }

  function scratch(event: PointerEvent<HTMLCanvasElement>) {
    const context = contextRef.current;
    const stroke = strokeRef.current;
    if (!context || !stroke || stroke.pointerId !== event.pointerId) return;

    const point = canvasPoint(event);
    context.lineCap = "round";
    context.lineWidth = brushSize;
    context.strokeStyle = "#000";
    context.beginPath();
    context.moveTo(stroke.x, stroke.y);
    context.lineTo(point.x, point.y);
    context.stroke();

    const moves = stroke.moves + 1;
    strokeRef.current = { ...point, pointerId: stroke.pointerId, moves };
    if (moves % 5 === 0 && enoughFoilRemoved(context)) setRevealed(true);
  }

  function finishScratch(event: PointerEvent<HTMLCanvasElement>) {
    if (strokeRef.current?.pointerId !== event.pointerId) return;

    strokeRef.current = null;
    const context = contextRef.current;
    if (context && enoughFoilRemoved(context)) setRevealed(true);
  }

  function revealWithKeyboard() {
    setRevealed(true);
    dateRef.current?.focus({ preventScroll: true });
  }

  return (
    <div className="scratch-date" ref={panelRef} data-revealed={revealed}>
      <div className="scratch-area">
        <div className="scratch-date-value" ref={dateRef} tabIndex={-1}>{children}</div>
        {!revealed && (
          <div className="scratch-coating">
            <canvas
              className="scratch-canvas"
              ref={canvasRef}
              width={width}
              height={height}
              aria-hidden="true"
              onPointerDown={startScratch}
              onPointerMove={scratch}
              onPointerUp={finishScratch}
              onPointerCancel={finishScratch}
              onLostPointerCapture={finishScratch}
            />
            <span className="scratch-instruction" aria-hidden="true">{label}</span>
          </div>
        )}
      </div>
      {!revealed && (
        <button className="scratch-keyboard sr-only focus:not-sr-only" type="button" onClick={revealWithKeyboard}>
          {keyboardLabel}
        </button>
      )}
    </div>
  );
}
