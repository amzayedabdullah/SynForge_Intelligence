import type { Metadata } from "next";
import "./globals.css";

if (
  typeof window === "undefined" &&
  typeof globalThis.localStorage !== "undefined" &&
  typeof globalThis.localStorage.getItem !== "function"
) {
  const noopStorage: Storage = {
    length: 0,
    clear: () => {},
    getItem: () => null,
    key: () => null,
    removeItem: () => {},
    setItem: () => {},
  };
  Object.defineProperty(globalThis, "localStorage", {
    value: noopStorage,
    configurable: true,
    writable: true,
  });
}

export const metadata: Metadata = {
  title: "SynForge Intelligence | Factory Brain",
  description: "Industrial intelligence and operations command centre.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}