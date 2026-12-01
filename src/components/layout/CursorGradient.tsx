"use client";

import React, { useEffect, useRef } from "react";

export function CursorGradient() {
    const orbRef = useRef<HTMLDivElement | null>(null);
    const targetPos = useRef({ x: 0, y: 0 });
    const currentPos = useRef({ x: 0, y: 0 });
    const isActive = useRef(false);

    useEffect(() => {
        const orb = orbRef.current;
        if (!orb) return;

        // Nonaktifkan jika pengguna mengaktifkan preferensi reduce-motion
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (prefersReducedMotion) return;

        const orbHalfSize = 280; // setengah dari ukuran 560px

        const handleMouseMove = (e: MouseEvent) => {
            targetPos.current = { x: e.clientX, y: e.clientY };

            if (!isActive.current) {
                isActive.current = true;
                currentPos.current = { x: e.clientX, y: e.clientY };
                orb.style.opacity = "1";
            }
        };

        const handleMouseLeave = () => {
            isActive.current = false;
            orb.style.opacity = "0";
        };

        let frameId: number;
        const animate = () => {
            currentPos.current.x +=
                (targetPos.current.x - currentPos.current.x) * 0.12;
            currentPos.current.y +=
                (targetPos.current.y - currentPos.current.y) * 0.12;

            orb.style.transform = `translate3d(${currentPos.current.x - orbHalfSize
                }px, ${currentPos.current.y - orbHalfSize}px, 0)`;

            frameId = window.requestAnimationFrame(animate);
        };

        window.addEventListener("mousemove", handleMouseMove, { passive: true });
        document.addEventListener("mouseleave", handleMouseLeave);
        frameId = window.requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseleave", handleMouseLeave);
            window.cancelAnimationFrame(frameId);
        };
    }, []);

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
            <div
                ref={orbRef}
                style={{
                    width: "560px",
                    height: "560px",
                    background:
                        "radial-gradient(circle, rgba(108, 99, 255, 0.24) 0%, rgba(37, 33, 59, 0.09) 40%, rgba(108, 99, 255, 0) 72%)",
                }}
                className="rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
            />
        </div>
    );
}