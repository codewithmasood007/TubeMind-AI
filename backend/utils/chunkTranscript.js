export function chunkTranscript(
  segments,
  { maxChars = 1800, overlapChars = 250 } = {}
) {
  if (!Array.isArray(segments) || segments.length === 0) {
    throw new Error("Transcript segments must be a non-empty array.");
  }

  if (
    !Number.isInteger(maxChars) ||
    !Number.isInteger(overlapChars) ||
    maxChars <= 0 ||
    overlapChars < 0 ||
    overlapChars >= maxChars
  ) {
    throw new Error("Invalid chunk size or overlap configuration.");
  }

  const chunks = [];
  let currentSegments = [];
  let currentText = "";

  function saveChunk() {
    if (currentSegments.length === 0) return;

    chunks.push({
      text: currentText.trim(),
      start: currentSegments[0].start,
      end:
        currentSegments[currentSegments.length - 1].start +
        currentSegments[currentSegments.length - 1].duration,
      segmentCount: currentSegments.length,
    });
  }

  for (const segment of segments) {
    if (
      typeof segment.text !== "string" ||
      !Number.isFinite(segment.start) ||
      !Number.isFinite(segment.duration) ||
      segment.start < 0 ||
      segment.duration < 0
    ) {
      throw new Error("Invalid transcript segment.");
    }

    const segmentText = segment.text.trim();

    if (!segmentText) continue;

    const proposedText = currentText
      ? `${currentText} ${segmentText}`
      : segmentText;

    if (currentText && proposedText.length > maxChars) {
      saveChunk();

      // Preserve recent text overlap for context between chunks.
      const previousSegments = [...currentSegments];
      let overlapSegments = [];
      let overlapText = "";

      for (let i = previousSegments.length - 1; i >= 0; i--) {
        const candidate = previousSegments[i];
        const candidateText = candidate.text.trim();
        const nextText = overlapText
          ? `${candidateText} ${overlapText}`
          : candidateText;

        if (nextText.length > overlapChars) break;

        overlapSegments.unshift(candidate);
        overlapText = nextText;
      }

      currentSegments = overlapSegments;
      currentText = overlapText;

      const nextText = currentText
        ? `${currentText} ${segmentText}`
        : segmentText;

      // Keep a single oversized segment intact rather than losing words.
      if (currentText && nextText.length > maxChars) {
        currentSegments = [];
        currentText = "";
      }
    }

    currentSegments.push(segment);
    currentText = currentText
      ? `${currentText} ${segmentText}`
      : segmentText;
  }

  saveChunk();

  return chunks.map((chunk, index) => ({
    chunkIndex: index,
    ...chunk,
  }));
}