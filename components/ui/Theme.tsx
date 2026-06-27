"use client";

import { ReactNode } from "react";

interface ThemeProps {
  children: ReactNode;
}

export function Theme({ children }: ThemeProps) {
  return <div className="min-h-screen">{children}</div>;
}
