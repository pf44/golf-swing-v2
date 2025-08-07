import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";

export default function GolfSwingVisualizer() {
  const [swingType, setSwingType] = useState("overTheTop");
  const [weightTransfer, setWeightTransfer] = useState(0.5);
  const [wristFlip, setWristFlip] = useState(0.5);
  const [cameraView, setCameraView] = useState("default");
  const [animationTime, setAnimationTime] = useState(0);

  const swingPresets = [
    { id: "ideal", label: "Ideal Pro Swing" },
    { id: "overTheTop", label: "Over the Top" },
    { id: "shallow", label: "Shallow Inside" },
    { id: "steep", label: "Steep Angle" },
    { id: "armsOnly", label: "Arms Only" },
  ];

  const views = {
    default: [0, 1.5, 5],
    overhead: [0, 6, 0],
    behind: [0, 1.5, -5],
    side: [5, 1.5, 0],
    front: [-5, 1.5, 0],
  };

  return (
    <div className="w-full h-screen flex flex-col">
      <div className="flex justify-between items-center p-2 bg-gray-100">
        <select
          className="p-2 rounded border"
          value={swingType}
          onChange={(e) => setSwingType(e.target.value)}
        >
          {swingPresets.map((preset) => (
            <option key={preset.id} value={preset.id}>
              {preset.label}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          {Object.keys(views).map((key) => (
            <button key={key} onClick={() => setCameraView(key)}>
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 relative">
        <Canvas>
          <PerspectiveCamera makeDefault position={views[cameraView]} />
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <mesh position={[0, 1, 0]}>
            <boxGeometry args={[0.5, 1.7, 0.3]} />
            <meshStandardMaterial color="lightblue" />
          </mesh>
          <OrbitControls />
        </Canvas>
      </div>

      <div className="p-4 bg-white space-y-4">
        <div>
          <label>Weight Transfer</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={weightTransfer}
            onChange={(e) => setWeightTransfer(Number(e.target.value))}
          />
        </div>
        <div>
          <label>Wrist Flip</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={wristFlip}
            onChange={(e) => setWristFlip(Number(e.target.value))}
          />
        </div>
        <div>
          <label>Swing Progress</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={animationTime}
            onChange={(e) => setAnimationTime(Number(e.target.value))}
          />
        </div>
      </div>
    </div>
  );
}
