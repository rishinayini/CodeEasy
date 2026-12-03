// Matches the search text against the problem name, ID (e.g. "4A") or any tag.
export function filterProblems(problems, query, topic = 'all') {
  const q = query.trim().toLowerCase();

  return problems.filter((problem) => {
    if (topic !== 'all' && !problem.tags.includes(topic)) {
      return false;
    }
    if (!q) {
      return true;
    }
    return (
      problem.name.toLowerCase().includes(q) ||
      problem.id.toLowerCase().includes(q) ||
      problem.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  });
}

export function formatTag(tag) {
  return tag.charAt(0).toUpperCase() + tag.slice(1);
}
