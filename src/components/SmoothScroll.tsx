"use client"; // <--- BU ŞART! Çünkü Lenis tarayıcıyı manipüle edecek.

import { ReactLenis } from "lenis/react";

function SmoothScrolling({ children }: { children: React.ReactNode }) {
    return (
        <ReactLenis root options={{ lerp: 1, duration: 0.5 }}>
            {children}
        </ReactLenis>
    );
}

export default SmoothScrolling;