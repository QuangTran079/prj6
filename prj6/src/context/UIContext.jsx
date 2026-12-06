import {
  createContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";

import { initialUIState, uiReducer } from "./uiReducer";

export const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [state, dispatch] = useReducer(
    uiReducer,
    initialUIState
  );

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);

  const value = useMemo(
    () => ({
      state,
      dispatch,
    }),
    [state, dispatch]
  );

  return (
    <UIContext.Provider value={value}>
      {children}
    </UIContext.Provider>
  );
}