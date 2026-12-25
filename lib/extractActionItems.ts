export type ActionItem = {
  task: string;
  owner: string | null;
  deadline: string | null;
};

const sentenceEndPattern = /[.!?]+(?:\s+|$)|\n+/;

function cleanText(value: string): string {
  return value
    .replace(/^[-*\u2022]\s*/, "")
    .replace(/[.!?]+$/, "")
    .trim();
}

function extractDeadline(taskText: string): {
  task: string;
  deadline: string | null;
} {
  const deadlineMatch = taskText.match(/\s+by\s+(.+)$/i);

  if (!deadlineMatch) {
    return { task: cleanText(taskText), deadline: null };
  }

  const deadline = cleanText(deadlineMatch[1]);
  const task = cleanText(taskText.slice(0, deadlineMatch.index));

  return {
    task,
    deadline: deadline || null,
  };
}

export function extractActionItems(notes: string): ActionItem[] {
  if (!notes.trim()) {
    return [];
  }

  const sentences = notes
    .split(sentenceEndPattern)
    .map(cleanText)
    .filter(Boolean);

  return sentences.flatMap((sentence): ActionItem[] => {
    const willMatch = sentence.match(/^(.+?)\s+will\s+(.+)$/i);

    if (willMatch) {
      const owner = cleanText(willMatch[1]);
      const deadlineResult = extractDeadline(willMatch[2]);

      return deadlineResult.task
        ? [
            {
              task: deadlineResult.task,
              owner: owner || null,
              deadline: deadlineResult.deadline,
            },
          ]
        : [];
    }

    const imperativeMatch = sentence.match(
      /^(prepare|review|send|schedule|create|update|finish|draft|share|book|call|email|organize|contact|complete)\b\s+(.+)$/i,
    );

    if (imperativeMatch) {
      const deadlineResult = extractDeadline(sentence);

      return deadlineResult.task
        ? [
            {
              task: deadlineResult.task,
              owner: null,
              deadline: deadlineResult.deadline,
            },
          ]
        : [];
    }

    return [];
  });
}
