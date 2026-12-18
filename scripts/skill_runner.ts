import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
