# discovered-verifiable-task-check

A small structural checker for verifiable research-task specs (one JSON task
per line), in the spirit of Discovered Materials' work: long-standing
problems converted into tasks a model attempt can be graded on.

## What it checks

- Every task has a unique `id`, a real-length `statement`, and a
  `difficulty` of warmup / standard / grand-challenge.
- Every task states an objective `pass_rule` - a verifiable task cannot be
  graded on vibes.
- A `reference_result` is present to calibrate the verifier, `units` is a
  string when given, and `tolerance` is a fraction in (0, 1).
- Grand-challenge tasks must state a tolerance for the reference result.

## What it does not check

It checks structure, not whether a task is scientifically correct or
well-posed. The fixtures are synthetic and use invented numbers.

## Run the tests

```
node --test
```

10 tests, all passing on Node 20+.
