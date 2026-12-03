
export async function processInBatches(items, batchSize, processItem) {
  if (!Array.isArray(items)) {
    throw new TypeError("Items must be an array.");
  }

  if (!Number.isInteger(batchSize) || batchSize < 1) {
    throw new RangeError("Batch size must be a positive integer.");
  }

  if (typeof processItem !== "function") {
    throw new TypeError("processItem must be a function.");
  }

  const results = [];

  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);

    const batchResults = await Promise.all(
      batch.map((item, index) =>
        processItem(item, i + index)
      )
    );

    results.push(...batchResults);
  }

  return results;
}
