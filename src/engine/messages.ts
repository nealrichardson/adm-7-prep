/** Headline and encouragement for the end of a practice session. */
export function practiceMessage(right: number, total: number): { title: string; body: string } {
  const share = total > 0 ? right / total : 0;
  if (share === 1) return { title: "Perfect score!", body: "You got every single one. That's real mastery showing." };
  if (share >= 0.9) return { title: "Excellent work!", body: "Just one slip. You really know this." };
  if (share >= 0.7) return { title: "Nice job!", body: "You've got most of this. Look over the ones you missed and you'll be close to the unit check." };
  if (share >= 0.4) return { title: "Good practice!", body: "You're building this up. Read the explanations for the ones you missed, then try another round." };
  return { title: "Tough round, but you finished it", body: "This is how you learn the hard stuff. Take another look at the lesson, then try again." };
}
