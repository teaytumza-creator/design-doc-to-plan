name: Bug report
description: The skill misfires or produces a wrong result
labels: [bug]
body:
  - type: textarea
    id: prompt
    attributes:
      label: Prompt that triggered it
    validations:
      required: true
  - type: textarea
    id: expected
    attributes:
      label: What the skill should have produced
    validations:
      required: true
  - type: textarea
    id: actual
    attributes:
      label: What it actually produced
    validations:
      required: true
