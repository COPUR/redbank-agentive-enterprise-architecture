# RedBank Agentive EA
## Architecture Master Codex (AI-Native)

**Classification:** RESTRICTED / INTERNAL ONLY
**Purpose:** Master inventory of the Monorepo architecture for the **RedBank Agentive EA**, integrating strict BIAN Mappings, DPoP Zero-Trust, and SAGA orchestration across the Multi-Agent Fleet.

---

### 1. Root Workspace Configuration
- **Build System:** `npm workspaces` enabling local module resolution across `@redbank/` boundaries.
- **Language:** TypeScript 5.3+ strictly enforced.

### 2. Applications Tier (`apps/`)
Deployable microservice pods running on AWS EKS orchestrating EA business logic.

| Application | Domain | Responsibility & Integrations |
| :--- | :--- | :--- |
| `agent-gateway` | Edge | **Cognitive Orchestration Layer**. Streams all ingress payloads through a fast `SecuritySLM` to detect Prompt Injections and validates incoming **DPoP / OAuth 2.1** tokens. |
| `temporal-orchestrator` | Orchestration | Uses a Stateful Actor-Model (Temporal.io) to manage durable workflows, pausing indefinitely without consuming RAM while awaiting IdP-verified human approvals. |
| `agent1-ingestion` | Business | Ingests Jira PRDs and Confluence XHTML. Automatically checks `SemanticCache` and maps textual business requirements to strict **BIAN Service Domains** (Consumer Account, Card Auth). |
| `agent2-topographer` | Data | **Topology Mapper**. Queries the CMDB GraphQL endpoints to extract topologies and synthesizes the exact **PostgreSQL LLD Schemas** (`tbl_accounts`, `tbl_cards`) representing the mapped BIAN integration boundaries. |
| `agent3-scoper` | Compliance | **Regulatory Enforcer**. Validates schemas against pgvector CBUAE, GDPR, and PCI-DSS rules. Generates **Targeted Risk Analysis (TRA)** on boundary violations and triggers the **Deterministic Kill Switch** (REQ-SEC-03). |
| `agent4-governor` | Governance | **Governance Facilitator**. Evaluates Custom Build vs SaaS matrices. Integrates with Enterprise IdP and `HitlManager` to capture cryptographically signed ARB/CAB sign-offs using mTLS and DPoP. |
| `agent5-dora` | Technology | **SWE Intelligence & DORA Auditor**. Audits implementation source code against design specs (**Semantic Triangle Checks**) and computes anonymized, chapter-level DORA metrics for Tech Debt indexing. |

### 3. Shared Libraries Tier (`packages/`)
Internal dependencies published securely across the workspace.

| Package | Responsibility |
| :--- | :--- |
| `@redbank/shared-core` | Universal Zod Schemas. Contains `vLLMClient` (Compute-Aware Routing), `HitlManager`, and `KafkaManager` (which provides the **SAGA Orchestration Pattern** broadcast and compensating rollback interfaces). |
| `@redbank/security-lib` | Zero-Trust guards. Contains `Sanitizer` (PII masking and Log Filtering), `SecuritySLM`, and `KillSwitch` (Istio SPIFFE identity revocation and memory freeze). |
