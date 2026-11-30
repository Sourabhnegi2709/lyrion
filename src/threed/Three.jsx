import { Canvas } from "@react-three/fiber";
import Experience from "./Experience";

const DEFAULT_CAMERA = { position: [0, 0, 8], fov: 50 };

const Three = ({
    transparent = false,
    style,
    camera = DEFAULT_CAMERA,
    projects,
    onSelect,
}) => (
    <Canvas
        camera={camera}
        gl={{ alpha: true }}
        style={{ height: "100vh", width: "100%", touchAction: "pan-y", ...style }}
    >
        {!transparent && <color attach="background" args={["#111111"]} />}
        <Experience projects={projects} onSelect={onSelect} />
    </Canvas>
);

export default Three;