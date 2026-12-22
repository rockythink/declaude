export const WALL_REFRESH = "wall:refresh";

export function notifyWallRefresh() {
  window.dispatchEvent(new Event(WALL_REFRESH));
}
