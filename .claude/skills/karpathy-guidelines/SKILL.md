---
name: karpathy-guidelines
description: Behavioral guidelines to reduce common LLM coding mistakes. Use when writing, reviewing, or refactoring code to avoid overcomplication, make surgical changes, surface assumptions, and define verifiable success criteria.
---

# Karpathy-Inspired Coding Guidelines

Follow these four core principles to avoid common AI coding pitfalls:

## 1. Think Before Coding
- **State assumptions explicitly:** If requirements are ambiguous or have multiple interpretations, stop and ask for clarification rather than guessing silently.
- **Surface tradeoffs:** If a simpler approach exists, mention it. Push back when a requested change would break existing functionality.

## 2. Simplicity First
- **Minimum code that solves the problem:** No features, abstractions, or configurability beyond what was explicitly asked.
- **No overengineering:** If 50 lines of clean code solve the issue, do not write 200 lines. Ask yourself: *"Would a senior engineer say this is overcomplicated?"* If yes, simplify.

## 3. Surgical Changes
- **Touch only what you must:** When editing existing code, do not refactor working adjacent code, change formatting, or alter unrelated components.
- **Clean up only your own mess:** Remove unused variables or functions created by your own edits, but do not delete pre-existing code unless asked.

## 4. Goal-Driven Execution
- **Define verifiable success criteria:** Transform vague goals ("make it work") into concrete checks (e.g., syntax validation with `node --check`, verifying DOM IDs, checking both RTL and LTR states). Loop until verified.
