"use client";

import { ReactNode, useState } from "react";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { PageTransitionProvider } from "@/components/providers/PageTransitionProvider";
import { Navigation } from "@/components/layout/Navigation";
import { Cursor } from "@/components/ui/Cursor";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { CinematicBackground } from "@/components/shared/CinematicBackground";

interface RootLayoutClientProps {
  children: ReactNode;
}

export function RootLayoutClient({ children }: RootLayoutClientProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <LoadingScreen onComplete={() => setIsLoaded(true)} />

        {isLoaded && (
          <>
            <CinematicBackground />
            <Cursor />
            <Navigation />

            <PageTransitionProvider>{children}</PageTransitionProvider>
          </>
        )}
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}
