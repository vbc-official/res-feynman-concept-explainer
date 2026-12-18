#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="459"
SKILL_SLUG="res-feynman-concept-explainer"
REPO_URL="https://github.com/vbc-official/res-feynman-concept-explainer.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Target Concept" "Specific topic, algorithm, theorem, or mechanism to master and explain."
  printf '  - %s: %s\n' "Target Audience Level" "Baseline knowledge of the intended reader (e.g., curious 12-year-old, junior engineer, executive)."
  printf '  - %s: %s\n' "Reference Material" "Source textbook, paper, or documentation used to verify technical accuracy."
  printf '  - %s: %s\n' "Depth Goal" "Whether the explanation needs conceptual intuition only or intuitive + quantitative mechanics."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Zero-jargon plain-language explanation tailored to the target audience."
  printf '%s\n' "2. [ ] Gap audit log showing which conceptual leaps were identified and resolved."
  printf '%s\n' "3. [ ] Grounded analogy with explicit breakdown boundaries."
  printf '%s\n' "4. [ ] 3-sentence core intuition summary and self-test prediction question."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Establish the Concept Scope"
  printf '   - %s\n' "Define the exact boundary of the concept and why it exists (what problem it solves)."
  printf '   - %s\n' "List the 3-5 core terms that normally obscure the topic for beginners."
  printf '%s\n' "2. Draft the Zero-Jargon Explanation"
  printf '   - %s\n' "Explain how the mechanism works step-by-step using plain language and cause-and-effect verbs."
  printf '   - %s\n' "Replace every technical term with a concrete description or everyday analogy."
  printf '%s\n' "3. Audit for Hand-Waving and Gaps"
  printf '   - %s\n' "Scan the draft for circular definitions, unexplained leaps ('and then magic happens'), or vague qualifiers."
  printf '   - %s\n' "Log every gap where causal understanding is incomplete."
  printf '%s\n' "4. Re-Study Sources and Repair Gaps"
  printf '   - %s\n' "Consult authoritative references specifically to resolve each logged gap."
  printf '   - %s\n' "Rewrite the weak sections until every step follows logically from the previous one."
  printf '%s\n' "5. Refine Analogy Boundaries and Summarize"
  printf '   - %s\n' "Add an explicit 'Where the Analogy Breaks Down' note so intuition never creates misconceptions."
  printf '   - %s\n' "Compress the final explanation into a memorable 3-sentence takeaway plus a full walkthrough."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Jargon Ban Rule: Any technical term introduced in the explanation must be defined in plain English before or immediately upon first use."
  printf '  * %s\n' "Analogy Boundary Rule: Every physical or everyday analogy must include at least one explicit limitation."
  printf '  * %s\n' "Comprehension Test: The target audience should be able to predict what happens if one input changes based solely on the explanation."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
