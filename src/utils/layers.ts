// Pure layer-shell state logic (no gi imports, so `bun test` can load it).

/** Shape of `hyprctl layers -j`: monitor -> level -> surfaces. */
export type HyprlandLayers = Record<string, { levels: Record<string, { namespace: string }[]> }>;

export const hasLayer = (layers: HyprlandLayers, namespace: string) =>
  Object.values(layers).some(({ levels }) =>
    Object.values(levels).some((surfaces) => surfaces.some((s) => s.namespace === namespace)),
  );

/** New visibility of `namespace` after a Hyprland event, or null if the event is unrelated. */
export const layerEventVisibility = (event: string, args: string, namespace: string) => {
  if (args !== namespace) return null;
  if (event === 'openlayer') return true;
  if (event === 'closelayer') return false;
  return null;
};
