# Content provenance

The initial set was supplied by the project owner on 26 November 2026 as:

- `GATE_CS_Model_Questions_English.pdf` — “English translation of supplied model set,” ten multiple-choice questions, explicitly not an official GATE paper.
- `GATE_CS_Model_Answer_Key_English.pdf` — answers and short explanations, with notes on the deadlock assumptions, inherent ambiguity, and C sequencing.

Original question numbers and option order are retained. The site uses shorter subject labels for navigation, typesets mathematics, and expands the solutions. The supplied keys are A, B, B, C, C, C, C, A, B, D. There are no source-assigned marks. Difficulty labels are editorial, not official.

The source PDFs are not bundled into the public repository. Their source text is attributed on each question; the code's MIT license does not relicense third-party material.

## Additional references

- GATE 2027 question pattern and marking: https://gate2027.iitm.ac.in/question_paper_pattern
- Q5: Elaine Rich, *Automata, Computability and Complexity*, example “An Inherently Ambiguous Language,” university-hosted textbook: https://www.rose-hulman.edu/class/cs/csse474/textbook/WholeBook.pdf. The explanation identifies the inherent-ambiguity result as a theorem; it does not claim that two parses in one grammar prove it.
- Q10: SEI CERT EXP30-C, citing the C standard's unsequenced-side-effect rule: https://github.com/cmu-sei/secure-coding-standards/blob/main/content/4.sei-cert-c-coding-standard/03.rules/09.expressions-exp/02.exp30-c.md

Corrections should retain source attribution, increment the question revision, and explain the reason in the commit or pull request.
