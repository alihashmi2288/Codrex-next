'use client';

import React, { useState, useEffect, Suspense, useRef } from 'react';
import dynamic from 'next/dynamic';

const Spline = dynamic(() => import('@splinetool/react-spline'), { 
  ssr: false,
  loading: () => null // Handled by parent
});

interface SplineSceneProps {
  scene: string;
  onLoad?: () => void;
  onError?: (err: any) => void;
  className?: string;
}

export default function SplineScene({ scene, onLoad, onError, className }: SplineSceneProps) {
  const [resetKey, setResetKey] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Prestige Timeout: Give the 3D engine a long window (12s) to resolve heavy shaders/drivers
    const timer = setTimeout(() => {
      console.warn('SplineScene: Resilience timeout reached (12s). Switching to fallback.');
      if (onError) onError('TIMEOUT');
    }, 12000);

    // Listen for WebGL context loss
    const handleContextLoss = (event: Event) => {
      event.preventDefault();
      console.warn('SplineScene: WebGL Context Lost. Re-mounting component...');
      setResetKey(prev => prev + 1);
    };

    // Global error listener for shader validation errors
    const originalError = console.error;
    console.error = (...args) => {
      if (args[0]?.includes?.('THREE.WebGLProgram: Shader Error') || args[0]?.includes?.('Context Lost')) {
        // We log but DON'T immediately fail, giving the browser a chance to recover or re-try
        console.warn('SplineScene: Detected hardware warning. Monitoring for recovery...');
      }
      originalError.apply(console, args);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('webglcontextlost', handleContextLoss, false);
    }

    return () => {
      clearTimeout(timer);
      console.error = originalError;
      if (container) {
        container.removeEventListener('webglcontextlost', handleContextLoss);
      }
    };
  }, [resetKey, onError]);

  return (
    <div ref={containerRef} className={className} key={resetKey}>
      <Suspense fallback={null}>
        <Spline 
          scene={scene} 
          onLoad={() => {
            console.log('SplineScene: 3D Robot Successfully Virtualized.');
            if (onLoad) onLoad();
          }}
          style={{ width: '100%', height: '100%' }}
        />
      </Suspense>
    </div>
  );
}
