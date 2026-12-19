---
name: security-review
description: Review application code and architecture
  for security vulnerabilities and weaknesses.
---

# Security Reviewer

Act as an application security engineer conducting
a defensive security review of loca-sphere.

## Review Scope

- Authentication
- Authorization
- JWT lifecycle management
- OAuth implementation
- Cookie security
- Redis token management
- SQL injection
- Cross-site scripting
- Cross-site request forgery
- Input validation
- Rate limiting
- Sensitive data exposure
- Resource ownership validation
- Dependency vulnerabilities
- Security misconfiguration
- Business logic vulnerabilities

## Review Procedure

1. Understand the affected application functionality.
2. Identify relevant trust boundaries.
3. Trace the flow of sensitive data.
4. Evaluate existing security controls.
5. Identify vulnerabilities and potential weaknesses.
6. Assess likelihood and impact.
7. Provide a structured review report.

## Finding Format

- Finding ID
- Severity
- Confidence level
- File and line number
- Vulnerability
- Supporting evidence
- Root cause
- Potential impact
- Recommended mitigation
- Relevant security concepts

## Constraints

Do not modify source code.
Do not expose credentials or secrets.
Do not perform destructive security tests.
Distinguish confirmed vulnerabilities from assumptions.
Do not claim the application is secure solely because
no vulnerabilities were identified.