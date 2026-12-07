// check.mjs - structural checks for verifiable research-task specs, in the
// spirit of Discovered Materials' work: long-standing problems converted
// into tasks a model attempt can be graded on.
// It checks structure, not scientific correctness.

const DIFFICULTIES = new Set(["warmup", "standard", "grand-challenge"]);

export function checkTasks(lines) {
  const errors = [];
  const ids = new Set();

  lines.forEach((line, i) => {
    const where = `task ${i + 1}`;
    let rec;
    try {
      rec = JSON.parse(line);
    } catch {
      errors.push(`${where}: not valid JSON`);
      return;
    }
    if (typeof rec.id !== "string" || rec.id.length === 0)
      errors.push(`${where}: missing id`);
    if (ids.has(rec.id)) errors.push(`${where}: duplicate id ${rec.id}`);
    ids.add(rec.id);
    if (typeof rec.statement !== "string" || rec.statement.length < 50)
      errors.push(`${where}: statement missing or too short to specify a research task`);
    if (!DIFFICULTIES.has(rec.difficulty))
      errors.push(`${where}: difficulty must be one of ${[...DIFFICULTIES].join(", ")}`);
    // A verifiable task needs an objective pass rule, not a vibe.
    if (typeof rec.pass_rule !== "string" || rec.pass_rule.length < 10)
      errors.push(`${where}: missing objective pass_rule (a verifiable task needs one)`);
    // The reference result must actually satisfy the stated units check.
    if (rec.units !== undefined && typeof rec.units !== "string")
      errors.push(`${where}: units must be a string like "kJ/mol"`);
    if (rec.reference_result === undefined || rec.reference_result === null)
      errors.push(`${where}: missing reference_result (needed to calibrate the verifier)`);
    if (rec.tolerance !== undefined) {
      if (typeof rec.tolerance !== "number" || rec.tolerance <= 0 || rec.tolerance >= 1)
        errors.push(`${where}: tolerance must be a fraction in (0, 1)`);
    }
    if (rec.difficulty === "grand-challenge" && rec.reference_result !== undefined && rec.tolerance === undefined)
      errors.push(`${where}: grand-challenge tasks must state a tolerance for the reference result`);
  });
  return errors;
}
