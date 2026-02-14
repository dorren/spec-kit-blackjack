# Spec-Kit Blackjack Constitution

## Core Principles

### I. Specification-First Development
Every feature or change MUST begin with a formal specification document. Specifications MUST include: clear acceptance criteria, design rationale, affected components, and stakeholder sign-off. Implementation begins only after specification is approved and no changes proceed without specification updates.

### II. Test-Driven Validation (NON-NEGOTIABLE)
Test cases MUST be written and approved BEFORE implementation code is written. Red-Green-Refactor cycle is strictly enforced: tests fail → implementation → tests pass → refactor. All code changes require corresponding test coverage. Acceptance tests validate specification compliance.

### III. Planning and Task Breakdown
Every initiative MUST follow the Spec-Kit planning workflow: analyze requirements → create detailed plan with milestones → break into discrete tasks → assign ownership. Plans document dependencies, risks, and resource estimates. Ad-hoc work without formal planning is prohibited.

### IV. Clarity and Documentation
All code MUST be accompanied by clear comments explaining intent and design decisions. Specification documents serve as the source of truth. Documentation updates are non-optional when behavior changes. Examples and usage patterns MUST be provided for public interfaces.

### V. Iterative Review and Validation
All deliverables undergo multi-stage review: specification review (validation of requirements), implementation review (code quality and test coverage), and integration validation (end-to-end testing). Feedback loops are incorporated into task workflow. No code merges without passing all validation gates.

## Development Workflow

The project follows the Spec-Kit workflow framework with six core phases:

1. **Clarify**: Define requirements and gather stakeholder input
2. **Plan**: Create detailed implementation plans with task breakdown
3. **Specify**: Write formal specification documents with acceptance criteria
4. **Implement**: Execute tasks following Test-Driven Development
5. **Validate**: Execute integration testing and specification compliance checks
6. **Review**: Conduct multi-level review before integration

Each phase is tracked using Spec-Kit task management with clear ownership and acceptance criteria.

## Governance

This Constitution supersedes all other practices and guidance documents. All team members, agents, and automated systems MUST verify compliance with these core principles in every action.

**Amendment Procedure:**
- All proposed amendments MUST document: rationale for change, affected principles, migration plan for existing work
- Amendments require explicit approval and documentation before implementation
- Version MUST increment following semantic versioning rules
- All deprecated practices MUST be clearly marked with sunset dates

**Compliance Verification:**
- All pull requests and code reviews MUST verify Constitution compliance
- Specification documents MUST be present before implementation begins
- Test coverage MUST meet project standards (tracked during implementation)
- Planning documents MUST exist for all non-trivial work

**Guidance Integration:**
Runtime development guidance is documented in agent prompt files located in `.github/prompts/` directory. These prompts provide implementation details but MUST NOT contradict this Constitution.

**Version**: 1.0.0 | **Ratified**: 2026-02-14 | **Last Amended**: 2026-02-14
