export const initialUIState = {
  theme: "light",
  isSidebarOpen: false,
  playerSettings: {
    playbackRate: 1,
    volume: 1,
    muted: false,
  },
};

export function uiReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_THEME":
      return {
        ...state,
        theme: state.theme === "light" ? "dark" : "light",
      };

    default:
      return state;
  }
}