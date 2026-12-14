---
name: writing-tests
description: This skill should be used when the user asks to "write tests", "add test coverage", "test this endpoint/component/model/command", "fix failing tests", or otherwise requests automated tests. Provides the testing philosophy for this repo - positive, negative, and varied-input coverage - and which tests to run (only the one you wrote). Stack specifics (framework, runner, fixtures) live in `.claude/rules/testing.md`.
version: 1.0.0
---

# Writing Tests

## Overview

A feature isn't "tested" because a happy-path request returns success. Every test task produces three kinds of
coverage: correct behavior, deliberate failure cases, and varied input values. `.claude/rules/testing.md` has this
project's runner, suite layout, database/fixture behavior and special cases; read it first.

## Running tests (strict)

- Run **only the test you are writing** (single-test / single-file command from `CLAUDE.md`). When the file is
  finished, one whole-file run.
- **Do not** run the full suite, the formatter/linter or static analysis - not at the end, not "just once". The
  maintainer runs the CI gate by hand.

## The three kinds of coverage

### 1. Positive - correct behavior

Exercise the golden path the way a real caller would and assert on **side effects**, not just the response:
- records created/changed with the right values (reload from the store before asserting)
- events/jobs/notifications/emails actually dispatched - with the real code path triggered (faking and asserting
  without triggering the action is not a test)
- related records updated, not just the primary one

### 2. Negative - drive every failure path

For every place a request or call can fail, write a test that causes exactly that failure and asserts it is handled as
designed, not merely "doesn't crash":
- validation failures -> the specific errors / status code
- missing records -> not found; unauthorized -> forbidden; unauthenticated -> redirect/401
- conflicting or already-done state (double submit) -> blocked **and assert nothing was mutated** (the
  unchanged-state assertion is the point, not the status code alone)
- a failure halfway through a multi-step operation -> nothing partial is left behind

When such a test finds a real bug, fix the bug - never weaken the assertion to match broken behavior.

### 3. Varied input

Don't test one value forever. Use the boundaries that matter for the domain:
- zero, negative, min/max length and size; empty vs `null` vs missing; whitespace-only; unicode/umlauts
- ties and edge distributions that force the real logic to run instead of a simple special case
- many near-identical cases -> a parameterized/data-provider test, not copy-pasted methods

## Checklist before calling a feature "tested"

- [ ] Happy path including side effects
- [ ] Every validation rule has a test that trips it
- [ ] Every not-found / forbidden / conflict branch has a test
- [ ] At least one test asserts state is **unchanged** after a rejected action
- [ ] At least one boundary/edge input per numeric or collection input
- [ ] The new test file ran green on its own (and nothing broader was run)

## Keep this skill accurate

Add a short "Reference tests in this repo" list here once the project has good examples (auth flow, scheduler,
external-service fake, ...) so agents can copy the pattern instead of inventing one.
