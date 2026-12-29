#!/usr/bin/env bash
# The staging gate's CI scenarios: an item's labels decide whether this check fails, and how.
# It is a file rather than inline workflow text so that the log shows only what it prints: Conveyor
# compares the error lines of two failures to tell a repeat from a new failure.
set -euo pipefail
n=$(echo "${HEAD_REF:-}" | sed -nE "s#^conveyor/([0-9]+)-.*#\1#p")
[ -n "$n" ] || exit 0
labels=$(gh api "repos/$GITHUB_REPOSITORY/issues/$n/labels" --jq ".[].name")
has() { echo "$labels" | grep -qx "$1"; }
if has ci-fail; then
  echo "ERROR: staging scenario: expected greeting hello, got bye"
  exit 1
fi
if has review-limit; then
  # A different line every push (a short number: Conveyor reads long hex-like numbers as commit ids): each failure is a new one, so only the return limit stops the item.
  echo "ERROR: staging scenario: round $GITHUB_RUN_NUMBER"
  exit 1
fi
if has operator-clears-stop; then
  # It fails until a run of the branch has been run again (the Operator's rerun), not on the first attempt of each run:
  # the branch is brought up to date when other items merge, and every new run would fail again.
  reran=$(gh api "repos/$GITHUB_REPOSITORY/actions/runs?branch=$HEAD_REF" --jq '[.workflow_runs[] | select(.run_attempt > 1)] | length')
  if [ "$GITHUB_RUN_ATTEMPT" = 1 ] && [ "$reran" = 0 ]; then
    echo "ERROR: staging scenario: this check fails once"
    exit 1
  fi
fi
