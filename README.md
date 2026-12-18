# Mastering Complex Technical Topics via the Feynman Technique (Làm chủ chủ đề kỹ thuật phức tạp qua phương pháp Feynman)

> **Category / Danh mục:** Research, Learning & Critical Thinking | **Repository:** `vbc-official/res-feynman-concept-explainer` | **License:** MIT

- **EN:** Applies Richard Feynman's four-step learning loop to strip away jargon, expose hidden comprehension gaps, and produce crystal-clear, analogy-driven explanations of complex topics.
- **VI:** **Làm chủ chủ đề kỹ thuật phức tạp qua phương pháp Feynman** - Áp dụng vòng lặp học tập bốn bước của Richard Feynman để gột bỏ thuật ngữ khó, phơi bày lỗ hổng hiểu biết và tạo lời giải thích sắc nét giàu phép ẩn dụ.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Mastering Complex Technical Topics via the Feynman Technique** (**Làm chủ chủ đề kỹ thuật phức tạp qua phương pháp Feynman**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Learning a dense technical, mathematical, or scientific domain where jargon masks shallow understanding.
- Preparing to teach, document, or present a complex architecture or concept to non-specialist stakeholders.
- Testing whether you truly understand a mechanism versus merely recognizing its terminology.

**Sample Prompts (EN / VI):**
- *"Use `res-feynman-concept-explainer` to execute Mastering Complex Technical Topics via the Feynman Technique for my current project."*
- *"Áp dụng skill `res-feynman-concept-explainer` (Làm chủ chủ đề kỹ thuật phức tạp qua phương pháp Feynman) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Mastering Complex Technical Topics via the Feynman Technique."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Plain-Language Constraint: If you cannot explain a concept using everyday words and concrete causal steps, you do not yet understand it.
- Gap-Driven Iteration: Treat every stumble, hand-wave, or jargon fallback as a diagnostic signal pointing to what must be studied next.
- Honest Analogies: Use analogies to build intuition, while explicitly stating where each analogy breaks down.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Target Concept** | Specific topic, algorithm, theorem, or mechanism to master and explain. |
| **Target Audience Level** | Baseline knowledge of the intended reader (e.g., curious 12-year-old, junior engineer, executive). |
| **Reference Material** | Source textbook, paper, or documentation used to verify technical accuracy. |
| **Depth Goal** | Whether the explanation needs conceptual intuition only or intuitive + quantitative mechanics. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Target Concept": "<Specific topic, algorithm, theorem, or mechanism>",
  "Target Audience Level": "<Baseline knowledge of the intended reader (e.g.,>",
  "Reference Material": "<Source textbook, paper, or documentation used to>",
  "Depth Goal": "<Whether the explanation needs conceptual intuiti>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Establish the Concept Scope
  - Define the exact boundary of the concept and why it exists (what problem it solves).
  - List the 3-5 core terms that normally obscure the topic for beginners.

### Step 2: Draft the Zero-Jargon Explanation
  - Explain how the mechanism works step-by-step using plain language and cause-and-effect verbs.
  - Replace every technical term with a concrete description or everyday analogy.

### Step 3: Audit for Hand-Waving and Gaps
  - Scan the draft for circular definitions, unexplained leaps ('and then magic happens'), or vague qualifiers.
  - Log every gap where causal understanding is incomplete.

### Step 4: Re-Study Sources and Repair Gaps
  - Consult authoritative references specifically to resolve each logged gap.
  - Rewrite the weak sections until every step follows logically from the previous one.

### Step 5: Refine Analogy Boundaries and Summarize
  - Add an explicit 'Where the Analogy Breaks Down' note so intuition never creates misconceptions.
  - Compress the final explanation into a memorable 3-sentence takeaway plus a full walkthrough.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Jargon Ban Rule: Any technical term introduced in the explanation must be defined in plain English before or immediately upon first use.
- Analogy Boundary Rule: Every physical or everyday analogy must include at least one explicit limitation.
- Comprehension Test: The target audience should be able to predict what happens if one input changes based solely on the explanation.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Mistaking name-dropping ('it uses gradient descent and backpropagation') for causal explanation.
- [!] Oversimplifying to the point of factual inaccuracy.
- [!] Skipping the gap-audit step and polishing surface prose instead of fixing missing mechanics.

### Verification Checklist
- [ ] Zero-jargon plain-language explanation tailored to the target audience.
- [ ] Gap audit log showing which conceptual leaps were identified and resolved.
- [ ] Grounded analogy with explicit breakdown boundaries.
- [ ] 3-sentence core intuition summary and self-test prediction question.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/res-feynman-concept-explainer.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\res-feynman-concept-explainer` (Windows) or `~/.gemini/config/plugins/res-feynman-concept-explainer` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/res-feynman-concept-explainer/` into `.agents/skills/res-feynman-concept-explainer` or `.claude/skills/res-feynman-concept-explainer`.

### Repository Layout / Cấu trúc tệp
```text
res-feynman-concept-explainer/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/res-feynman-concept-explainer/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
