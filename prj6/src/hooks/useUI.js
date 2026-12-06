import { useContext } from "react";

import { UIContext } from "../context/UIContext";

export function useUI() {
  const context = useContext(UIContext);

  if (context === null) {
    throw new Error("useUI phải được sử dụng bên trong UIProvider.");
  }

  return context;
}