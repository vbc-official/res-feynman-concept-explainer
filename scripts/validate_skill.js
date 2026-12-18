#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
