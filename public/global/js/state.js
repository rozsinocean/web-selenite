export const state = JSON.parse(localStorage.getItem("appState")) || {
  home_current_page: "view_all",
  profile_current_page: "view_all",
  current_profile: null,
};

export function setState(updates) {
  Object.assign(state, updates);
  localStorage.setItem("appState", JSON.stringify(state));
}
