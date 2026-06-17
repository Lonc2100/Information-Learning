export function averageTokenCost(records) {
  let total = 0;

  for (const record of records) {
    total += record.costUsd;
  }

  return total / records.length;
}

export function formatUsageSummary(records) {
  const average = averageTokenCost(records);
  return `Average token cost: $${average.toFixed(2)}`;
}
