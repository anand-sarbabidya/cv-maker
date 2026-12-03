"use client";

import { createContext, useContext, type ReactNode } from "react";

type PreviewEditContextValue = {
  editable: boolean;
  onFieldChange: (path: string, value: string) => void;
};

const PreviewEditContext = createContext<PreviewEditContextValue>({
  editable: false,
  onFieldChange: () => undefined,
});

export function PreviewEditProvider({
  editable,
  onFieldChange,
  children,
}: {
  editable: boolean;
  onFieldChange: (path: string, value: string) => void;
  children: ReactNode;
}) {
  return (
    <PreviewEditContext.Provider value={{ editable, onFieldChange }}>
      {children}
    </PreviewEditContext.Provider>
  );
}

export function usePreviewEdit() {
  return useContext(PreviewEditContext);
}
