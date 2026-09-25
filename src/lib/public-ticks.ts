import { createServerFn } from "@tanstack/react-start";

export type PublicTick = {
  sha: string;
  message: string;
  author: string;
  iso: string;
  url: string;
};

export type PublicTicks = {
  ok: boolean;
  status: number;
  readAt: string;
  ticks: PublicTick[];
  note: string;
};

export const fetchPublicTicks = createServerFn({ method: "GET" }).handler(
  async (): Promise<PublicTicks> => {
    const readAt = new Date().toISOString();
    try {
      const res = await fetch(
        "https://api.github.com/repos/digenova77-ui/dualiscapax-landing/commits?per_page=12",
        {
          headers: {
            Accept: "application/vnd.github+json",
            "User-Agent": "botswarms-floor",
          },
        },
      );
      if (!res.ok) {
        return {
          ok: false,
          status: res.status,
          readAt,
          ticks: [],
          note:
            res.status === 403
              ? "GitHub refused the read (rate). Roster is the file. No live run was claimed."
              : `GitHub answered ${res.status}. Nothing invented in its place.`,
        };
      }
      const data = (await res.json()) as Array<{
        sha?: string;
        html_url?: string;
        commit?: {
          message?: string;
          author?: { name?: string; date?: string };
        };
      }>;
      const ticks: PublicTick[] = (Array.isArray(data) ? data : []).slice(0, 8).map((row) => ({
        sha: (row.sha ?? "").slice(0, 7),
        message: (row.commit?.message ?? "").split("\n")[0].slice(0, 140),
        author: row.commit?.author?.name ?? "unknown",
        iso: row.commit?.author?.date ?? "",
        url: row.html_url ?? "https://github.com/digenova77-ui/dualiscapax-landing/commits",
      }));
      return {
        ok: true,
        status: 200,
        readAt,
        ticks,
        note: "Public commits on dualiscapax-landing. Not a workflow trigger.",
      };
    } catch {
      return {
        ok: false,
        status: 0,
        readAt,
        ticks: [],
        note: "The public commit read did not complete. The clock still only shows the roster.",
      };
    }
  },
);
