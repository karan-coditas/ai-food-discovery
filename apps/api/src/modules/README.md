# Business modules

One folder per delivery module (`M-NN`), created by `/build-task`:

```
src/modules/<module-slug>/
  <entity>.routes.ts       # HTTP only: parse with zod schemas from @dabba/shared, call the service
  <entity>.service.ts      # business rules (// BR-NN), authorisation, transactions
  <entity>.repository.ts   # SQL only, parameterised
  <entity>.service.test.ts         # unit: REQ-NNN/AC-N TC-NNN
  <entity>.routes.int.test.ts      # integration against real Postgres
```

Register each module's routes in `src/app.ts`. See `.claude/rules/backend-node.md`.
