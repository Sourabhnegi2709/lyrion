import { lazy, Suspense, useEffect, useRef, useState } from "react";

const Three = lazy(() => import("./Three"));

export default function LazyThree({ style, ...props }) {
    const containerRef = useRef(null);
    const [shouldLoad, setShouldLoad] = useState(
        () => typeof window === "undefined" || !("IntersectionObserver" in window),
    );

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        if (!("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                setShouldLoad(true);
                observer.disconnect();
            },
            { rootMargin: "200px" },
        );

        observer.observe(container);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={containerRef}
            style={{ height: "100%", width: "100%", ...style }}
        >
            {shouldLoad && (
                <Suspense fallback={null}>
                    <Three {...props} style={style} />
                </Suspense>
            )}
        </div>
    );
}
