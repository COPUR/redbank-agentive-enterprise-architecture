# Change Advisory Board (CAB) Presentation Deck
**Audience:** Site Reliability Engineers (SREs), Release Managers, IT Ops Leads.
**Objective:** Secure deployment sign-off by demonstrating operational resilience, stateful workflow durability, self-healing, automated HITL fail-safes, and SAGA orchestration limits.

---

## Slide 1: Deployment & Monorepo Operations
**Title:** Fine-Grained, GitOps-Driven Microservices (RedBank Agentive EA)
- **Structure:** The repository utilizes `npm workspaces` separating shared cognitive libraries from deployable EA `apps/`.
- **Deployment:** Each agent is independently containerized and deployed to AWS EKS via ArgoCD.
- **Observability:** Centralized Winston logging guarantees that PII is masked (Zero-Trust Log Filter) prior to Datadog/Splunk ingestion. FinOps token costs are logged in real-time.

---

## Slide 2: Stateful Orchestration (Temporal.io)
**Title:** Replacing Legacy Monoliths with Durable Execution
- **Risk:** Long-running processes (e.g., waiting days for a CAB IdP approval) consume unsustainable Node.js RAM.
- **Solution:** Stateful Actor-Model Workflows.
- **Execution:** We utilize `Temporal.io` to persist the workflow state durably to disk. Node.js execution threads are suspended and freed, resuming only upon DPoP-verified external signal hydration.

---

## Slide 3: Automated Error Recovery (Self-Healing)
**Title:** Resilient AI Inference Pipelines & SAGA Rollbacks
- **Risk:** The LLM generates malformed JSON, or a downstream service fails, crashing the pipeline.
- **Solution:** The `vLLMClient` features a Self-Healing loop, and the `KafkaManager` executes **SAGA Compensating Rollbacks**.
- **Execution:** If validation fails, the agent retries internally. If a domain transaction fails, Kafka broadcasts the rollback event to maintain eventual consistency.

---

## Slide 4: Human-in-the-Loop (HITL)
**Title:** Retaining Human Authority on Critical Paths
- We do not allow the AI to deploy high-risk changes autonomously.
- **Mechanism:** The `HitlManager` intercepts critical actions (e.g., massive infrastructure provisioning).
- **Execution:** It explicitly halts the Temporal workflow and dispatches a webhook to the `#architecture-cab` Slack channel. Execution resumes only upon cryptographic IdP sign-off (OAuth 2.1) by a Human Release Manager.

---

## Slide 5: DORA Metrics & Semantic Triangle Validation
**Title:** Continuous Semantic Reconciliation & Velocity Tracking
- Agent 5 (DORA Auditor) continuously checks the **Semantic Triangle** (HLDs vs BRDs vs Source Code) for architectural drift.
- Calculates anonymized chapter-level **DORA metrics** (Deployment Frequency, Lead Time, MTTR, CFR) to monitor velocity without compromising psychological safety.
- **Action:** If architectural drift is detected, Agent 5 generates a Technical Debt Epic and marks the domain as `HOLD` on the Enterprise Tech Radar.
