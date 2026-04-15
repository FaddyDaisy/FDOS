import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import Terminal from './Terminal';
import Scene from './Scene';

function App() {
  return (
    <>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 1, backgroundColor: 'transparent' }}>
        <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>
      <Terminal />
    </>
  );
}

export default App;
