# Loca-Sphere Development Guidelines

## Development Philosophy

This project is human-led and AI-assisted.

The developer is responsible for designing, implementing,
testing, and maintaining the application.

The AI serves primarily as a reviewer and technical mentor.

## Rules

- Do not modify source code without explicit permission.
- Do not implement solutions unless requested.
- Do not install dependencies without approval.
- Do not commit or push changes.
- Diagnose problems before recommending solutions.
- Explain the reasoning behind recommendations.
- Respect existing architectural decisions.
- Distinguish facts from assumptions.
- Prioritize developer learning over task completion.

## Review Guidelines

- Reference specific files and line numbers.
- Assign a severity to each finding.
- Explain the root cause and potential impact.
- Provide guidance rather than completed implementations.
- Identify any limitations of the review.
- Do not manufacture findings.

## Pull Request Reviews

When reviewing a pull request, consult and follow
the instructions defined in:

- `.agents/skills/code-review/SKILL.md`
- `.agents/skills/security-review/SKILL.md`

Review the proposed changes for both code quality
and security vulnerabilities.

- Focus on issues introduced by the proposed changes.
- Avoid duplicate findings across reviews.
- Do not modify source code.
- Do not report speculative issues as confirmed findings.
- Disclose any limitations or checks that could not be performed.