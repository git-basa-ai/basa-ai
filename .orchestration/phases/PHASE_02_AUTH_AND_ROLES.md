# Phase 02 - Auth and Roles

## Objective

Implement secure access and role-aware application boundaries.

## Scope

- login flow
- session/token strategy
- learner, teacher, coordinator, admin route guards
- role-based API protection

## Deliverables

- auth pages
- protected frontend route groups
- backend auth endpoints
- current user endpoint
- role middleware/dependencies

## Risks

- overcomplicated auth setup
- unclear role permissions
- leaking teacher/admin data into learner contexts

## Exit Criteria

- each role can access only its own scope
- protected APIs reject invalid access
- auth errors are user-friendly
