# Low-Level Design (LLD)

## 1. Introduction
This document details the code-level implementation schemas, execution patterns, and resiliency loops operating within the `apps/` and `packages/` Monorepo boundaries of the **RedBank Agentive EA**.

## 2. The AI-Native Execution Pattern
Every Agent Microservice strictly adheres to the cognitive execution pattern inside its `index.ts`:

1. **Top Bread (Pre-Processing & Caching):** The Agent's Node.js harness gathers context and passes it through `Sanitizer.maskPii()`. It checks the `SemanticCache` (pgvector).
2. **The Meat (Compute-Aware Inference):** The sanitized context is passed to the localized `vLLMClient`. The client invokes `askSLM()` (cheap extraction) or `askLLM()` (heavy reasoning).
3. **Bottom Bread (Post-Processing):** The output is validated via Zod and passed to deterministic Business Logic classes. For example, Agent 2 synthesizes **PostgreSQL LLD Schemas**:
   - `tbl_accounts` for BIAN Consumer Accounts
   - `tbl_cards` (CDE Isolated) for Card Authorizations

### 2.1 Multi-Agent Component Integration (Level 3)
![Component Diagram](c4_component.svg)

## 3. Human-In-The-Loop (HITL) & Stateful Orchestration
We utilize **Temporal.io** to manage stateful workflows. When an agent invokes the `HitlManager`, Temporal durably persists the workflow state. Execution resumes only upon a cryptographically signed approval via the Enterprise IdP (verifying DPoP tokens).

![HITL Sequence](seq_hitl.svg)

## 4. Zero-Trust Incident Response (Hardware Kill Switch)
Agent 3 (Scoper) actively monitors DB topologies for CBUAE, PCI-DSS v4, and GDPR violations. If a rogue agent attempts a direct CDE boundary bypass:
1. Agent 3 generates a **Targeted Risk Analysis (TRA)** report.
2. The `KillSwitch` service autonomously revokes the rogue agent's **SPIFFE identity** via the Istio Service Mesh.
3. Scales its Kubernetes pod to zero and freezes vector database write-access for auditing.

![Kill Switch Sequence](seq_killswitch.svg)

## 5. Automated Error Recovery (Self-Healing)
LLMs are non-deterministic. If `vLLMClient` returns malformed JSON, `Zod` throws a `SyntaxError`. The Node.js client catches this, amends the prompt with the exact Error Stack Trace, and retries the inference.
