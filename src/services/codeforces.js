// Public REST API, no key needed: https://codeforces.com/apiHelp
const API_URL = 'https://codeforces.com/api/problemset.problems';

// Keep the catalog beginner-friendly, like the Figma design (800-rated problems).
const MAX_RATING = 1000;

let pendingRequest = null;

function toProblem(raw, solvedCounts) {
  const id = `${raw.contestId}${raw.index}`;
  return {
    id,
    contestId: raw.contestId,
    index: raw.index,
    name: raw.name,
    rating: raw.rating,
    tags: raw.tags ?? [],
    solvedCount: solvedCounts.get(id) ?? 0,
    url: `https://codeforces.com/problemset/problem/${raw.contestId}/${raw.index}`,
  };
}

async function requestProblems() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Codeforces API responded with status ${response.status}.`);
  }

  const data = await response.json();
  if (data.status !== 'OK') {
    throw new Error(data.comment || 'Codeforces API returned an error.');
  }

  const solvedCounts = new Map(
    data.result.problemStatistics.map((stat) => [`${stat.contestId}${stat.index}`, stat.solvedCount]),
  );

  return data.result.problems
    .filter((p) => p.contestId && p.rating && p.rating <= MAX_RATING)
    .map((p) => toProblem(p, solvedCounts))
    .sort((a, b) => b.solvedCount - a.solvedCount); // most-solved first
}

// The response is large, so it's fetched once and shared by every page.
// A failed request is not cached, so "Try again" makes a fresh call.
export function fetchProblems() {
  if (!pendingRequest) {
    pendingRequest = requestProblems().catch((error) => {
      pendingRequest = null;
      throw error;
    });
  }
  return pendingRequest;
}

export function clearProblemsCache() {
  pendingRequest = null;
}
