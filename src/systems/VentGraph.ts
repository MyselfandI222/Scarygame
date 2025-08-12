export type VentNode = { id: string; x: number; y: number; links: string[] };

export class VentGraph {
  nodes: Record<string, VentNode> = {};

  add(id: string, x: number, y: number, links: string[]) {
    this.nodes[id] = { id, x, y, links };
    return this;
  }

  /** Pick next node toward a rough target via greedy distance (fine for spooky AI). */
  nextToward(fromId: string, targetX: number, targetY: number): string {
    const from = this.nodes[fromId];
    if (!from) return fromId;
    let best = fromId; let bestD = Number.MAX_VALUE;
    for (const nid of from.links) {
      const n = this.nodes[nid];
      const d = Math.hypot(n.x - targetX, n.y - targetY);
      if (d < bestD) { bestD = d; best = nid; }
    }
    return best;
  }

  nearestNode(x: number, y: number): string {
    let best = ""; let d0 = Number.MAX_VALUE;
    for (const id in this.nodes) {
      const n = this.nodes[id];
      const d = Math.hypot(n.x - x, n.y - y);
      if (d < d0) { d0 = d; best = id; }
    }
    return best;
  }
}
