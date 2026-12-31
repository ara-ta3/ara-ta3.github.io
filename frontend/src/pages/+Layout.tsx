import React from "react";
import ErrorBoundary from "@/components/ErrorBoundary";
import Header from "@/components/Header";
import "@/index.css";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Header />
      <main>
        <ErrorBoundary>{children}</ErrorBoundary>
      </main>
    </>
  );
};

export { Layout };
