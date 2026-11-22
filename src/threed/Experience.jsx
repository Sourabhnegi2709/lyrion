import * as THREE from "three";
import { useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import imageOne from "../assets/big-slider1.jpg";
import imageTwo from "../assets/big-slider2.jpg";
import imageThree from "../assets/big-slider3.webp";

const IMAGE_URL = [
    imageOne,
    imageTwo,
    imageThree,
    imageOne,
    imageTwo,
    imageThree,
];

const CARD_H = 2;
const CARD_W = 1.5;
const RADIUS = 3;
const TotalCard = IMAGE_URL.length;
const MAX_ROTATION_X = THREE.MathUtils.degToRad(8);
const MAX_ROTATION_Y = THREE.MathUtils.degToRad(6);
const DRAG_ROTATION_SPEED = 0.008;
const WHEEL_ROTATION_SPEED = 0.003;

const Card = ({ texture, index, radius, cardWidth, cardHeight }) => {
    const angle = (index / TotalCard) * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    return (
        <mesh position={[x, 0, z]} rotation={[0, Math.PI / 2 - angle, 0]}>
            <planeGeometry args={[cardWidth, cardHeight]} />
            <meshBasicMaterial map={texture} side={THREE.DoubleSide} />
        </mesh>
    );
};

const Experience = () => {
    const textures = useTexture(IMAGE_URL);
    const groupRef = useRef(null);
    const targetRotationYRef = useRef(0);
    const dragStartRef = useRef(null);
    const { gl, size } = useThree();
    const isMobile = size.width < 640;
    const radius = isMobile ? 1.5 : RADIUS;
    const cardWidth = isMobile ? 1.2 : CARD_W;
    const cardHeight = isMobile ? 1.5 : CARD_H;

    useMemo(() => {
        textures.forEach((tex) => {
            tex.minFilter = THREE.LinearFilter;
            tex.magFilter = THREE.LinearFilter;
            tex.colorSpace = THREE.SRGBColorSpace;
        });
    }, [textures]);

    useEffect(() => {
        const canvas = gl.domElement;

        const handlePointerDown = (event) => {
            if (event.button !== 0) return;

            dragStartRef.current = {
                pointerId: event.pointerId,
                clientX: event.clientX,
                rotationY: targetRotationYRef.current,
            };
            canvas.setPointerCapture(event.pointerId);
            canvas.style.cursor = "grabbing";
        };

        const handlePointerMove = (event) => {
            const dragStart = dragStartRef.current;
            if (!dragStart || dragStart.pointerId !== event.pointerId) return;

            targetRotationYRef.current =
                dragStart.rotationY +
                (event.clientX - dragStart.clientX) * DRAG_ROTATION_SPEED;
        };

        const endDrag = (event) => {
            if (dragStartRef.current?.pointerId !== event.pointerId) return;
            dragStartRef.current = null;
            canvas.style.cursor = "";
        };

        const handleWheel = (event) => {
            const horizontalDelta = event.shiftKey ? event.deltaY : event.deltaX;
            if (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
                targetRotationYRef.current += horizontalDelta * WHEEL_ROTATION_SPEED;
            }
        };

        canvas.addEventListener("pointerdown", handlePointerDown);
        canvas.addEventListener("pointermove", handlePointerMove);
        canvas.addEventListener("pointerup", endDrag);
        canvas.addEventListener("pointercancel", endDrag);
        canvas.addEventListener("wheel", handleWheel, { passive: true });

        return () => {
            canvas.removeEventListener("pointerdown", handlePointerDown);
            canvas.removeEventListener("pointermove", handlePointerMove);
            canvas.removeEventListener("pointerup", endDrag);
            canvas.removeEventListener("pointercancel", endDrag);
            canvas.removeEventListener("wheel", handleWheel);
            canvas.style.cursor = "";
        };
    }, [gl]);

    useFrame(({ pointer }, delta) => {
        const group = groupRef.current;
        if (!group) return;

        const targetRotationX = -THREE.MathUtils.clamp(pointer.y, -1, 1) * MAX_ROTATION_X;
        const targetRotationY =
            targetRotationYRef.current +
            THREE.MathUtils.clamp(pointer.x, -1, 1) * MAX_ROTATION_Y;
        const lerpAmount = 1 - Math.exp(-6 * delta);

        group.rotation.x = THREE.MathUtils.lerp(
            group.rotation.x,
            targetRotationX,
            lerpAmount,
        );
        group.rotation.y = THREE.MathUtils.lerp(
            group.rotation.y,
            targetRotationY,
            lerpAmount,
        );
    });

    return (
        <group ref={groupRef}>
            {textures.map((texture, index) => (
                <Card
                    key={index}
                    texture={texture}
                    index={index}
                    radius={radius}
                    cardWidth={cardWidth}
                    cardHeight={cardHeight}
                />
            ))}
        </group>
    );
};

export default Experience;