import { getProtocolTitle } from "./protocols";

type DashboardSession = {
  protocol_id: string;
  stress_before: number;
  stress_after: number | null;
  created_at: string;
};

export function average(values: number[]) {
  if (values.length === 0) {
    return 0;
  }

  return values.reduce((total, value) => total + value, 0) / values.length;
}

export function mostUsedProtocol(sessions: DashboardSession[]) {
  if (sessions.length === 0) {
    return "Nessuna sessione";
  }

  const counts = sessions.reduce<Record<string, number>>((acc, session) => {
    acc[session.protocol_id] = (acc[session.protocol_id] ?? 0) + 1;
    return acc;
  }, {});

  const [protocolId] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  return getProtocolTitle(protocolId);
}

export function currentStreak(createdAtValues: string[]) {
  const dates = new Set(
    createdAtValues.map((value) => {
      const date = new Date(value);
      return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
    })
  );

  if (dates.size === 0) {
    return 0;
  }

  const today = new Date();
  let cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  const day = 24 * 60 * 60 * 1000;
  let streak = 0;

  while (dates.has(cursor)) {
    streak += 1;
    cursor -= day;
  }

  return streak;
}
