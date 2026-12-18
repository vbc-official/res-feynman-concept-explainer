#!/usr/bin/env python3
"""Python runner and input validator for res-feynman-concept-explainer."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "459",
  "slug": "res-feynman-concept-explainer",
  "title": "Mastering Complex Technical Topics via the Feynman Technique",
  "description": "Applies Richard Feynman's four-step learning loop to strip away jargon, expose hidden comprehension gaps, and produce crystal-clear, analogy-driven explanations of complex topics.",
  "category": "Research, Learning & Critical Thinking",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Target Concept",
      "detail": "Specific topic, algorithm, theorem, or mechanism to master and explain."
    },
    {
      "field": "Target Audience Level",
      "detail": "Baseline knowledge of the intended reader (e.g., curious 12-year-old, junior engineer, executive)."
    },
    {
      "field": "Reference Material",
      "detail": "Source textbook, paper, or documentation used to verify technical accuracy."
    },
    {
      "field": "Depth Goal",
      "detail": "Whether the explanation needs conceptual intuition only or intuitive + quantitative mechanics."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Establish the Concept Scope",
      "actions": [
        "Define the exact boundary of the concept and why it exists (what problem it solves).",
        "List the 3-5 core terms that normally obscure the topic for beginners."
      ]
    },
    {
      "stepTitle": "Draft the Zero-Jargon Explanation",
      "actions": [
        "Explain how the mechanism works step-by-step using plain language and cause-and-effect verbs.",
        "Replace every technical term with a concrete description or everyday analogy."
      ]
    },
    {
      "stepTitle": "Audit for Hand-Waving and Gaps",
      "actions": [
        "Scan the draft for circular definitions, unexplained leaps ('and then magic happens'), or vague qualifiers.",
        "Log every gap where causal understanding is incomplete."
      ]
    },
    {
      "stepTitle": "Re-Study Sources and Repair Gaps",
      "actions": [
        "Consult authoritative references specifically to resolve each logged gap.",
        "Rewrite the weak sections until every step follows logically from the previous one."
      ]
    },
    {
      "stepTitle": "Refine Analogy Boundaries and Summarize",
      "actions": [
        "Add an explicit 'Where the Analogy Breaks Down' note so intuition never creates misconceptions.",
        "Compress the final explanation into a memorable 3-sentence takeaway plus a full walkthrough."
      ]
    }
  ],
  "rules": [
    "Jargon Ban Rule: Any technical term introduced in the explanation must be defined in plain English before or immediately upon first use.",
    "Analogy Boundary Rule: Every physical or everyday analogy must include at least one explicit limitation.",
    "Comprehension Test: The target audience should be able to predict what happens if one input changes based solely on the explanation."
  ],
  "pitfalls": [
    "Mistaking name-dropping ('it uses gradient descent and backpropagation') for causal explanation.",
    "Oversimplifying to the point of factual inaccuracy.",
    "Skipping the gap-audit step and polishing surface prose instead of fixing missing mechanics."
  ],
  "checklist": [
    "Zero-jargon plain-language explanation tailored to the target audience.",
    "Gap audit log showing which conceptual leaps were identified and resolved.",
    "Grounded analogy with explicit breakdown boundaries.",
    "3-sentence core intuition summary and self-test prediction question."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
