import { Canvas } from "@react-three/fiber";
import Experience from "./Experience";

const Three = ({ transparent = false, style }) => (
    <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ alpha: true }}
        style={{ height: "100vh", width: "100%", touchAction: "pan-y", ...style }}
    >
        {!transparent && <color attach="background" args={["#111111"]} />}
        <Experience />
    </Canvas>
);

export default Three;