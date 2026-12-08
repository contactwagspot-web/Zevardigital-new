import { useEffect, useRef } from 'react';
import { SceneTimelineState } from '../scene/timelineLogic';
import { ZevarSceneController } from '../scene/ZevarSceneController';

interface SceneCanvasProps {
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  onStateUpdate: (state: SceneTimelineState) => void;
  onWebGLUnsupported: () => void;
}

export function SceneCanvas({
  scrollContainerRef,
  onStateUpdate,
  onWebGLUnsupported,
}: SceneCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const stateCbRef = useRef(onStateUpdate);
  const fallbackCbRef = useRef(onWebGLUnsupported);

  stateCbRef.current = onStateUpdate;
  fallbackCbRef.current = onWebGLUnsupported;

  useEffect(() => {
    const container = mountRef.current;
    const scrollEl = scrollContainerRef.current;
    if (!container || !scrollEl) return;

    const controller = new ZevarSceneController({
      container,
      scrollTriggerEl: scrollEl,
      onStateUpdate: (s) => stateCbRef.current(s),
      onWebGLUnsupported: () => fallbackCbRef.current(),
    });

    return () => {
      controller.dispose();
    };
  }, [scrollContainerRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden pointer-events-none"
    />
  );
}
