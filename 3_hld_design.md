# Part 3: High-Level Design (HLD) - RedBank Agentive-Architecture-Framework

## 3.1 Multi-Agent Event-Driven Loop

The multi-agent orchestrator operates as a reactive event-driven system
over Apache Kafka (AWS MSK):

┌──────────────────────────────┐

│ Jira Event │

└──────────────┬───────────────┘

│

▼

┌────────────────────────────────────────────────────────────┐

│ THE AGENTIVE HARNESS │

│ │

│ ┌───────────────┐ ┌───────────────┐ │

│ │ Agent 1 │ ───────► │ Agent 2 │ │

│ │ Ingestion & │ │ Topology │ │

│ │ BIAN Mapping │ │ & LLD Schema │ │

│ └───────────────┘ └───────┬───────┘ │

│ │ │

│ ▼ │

│ ┌───────────────┐ │

│ │ Agent 3 │ │

│ │ Compliance │ │

│ │ Scoper Gate │ │

│ └───────┬───────┘ │

│ │ (If Valid) │

│ ▼ │

│ ┌───────────────┐ ┌───────────────┐ │

│ │ Agent 5 │ ◄─────── │ Agent 4 │ │

│ │ Reconciler │ │ Governance │ │

│ │ & DORA SRE │ │ & Sign-offs │ │

│ └───────────────┘ └───────────────┘ │

└────────────────────────────────────────────────────────────┘

## 3.2 Workflow States and Operational Logic

- **State 0: \[Jira Ingestion\]**: Ingestion and parsing of Jira backlog
  items. Agent 1 queries Confluence using Page ID references to retrieve
  storage formats.

- **State 1: \[Doc & CMDB Context Assembly\]**: Agent 1 and Agent 2
  assemble design contexts. Active topologies are extracted from CMDB
  GraphQL APIs to perform relational mapping.

- **State 2: \[Regulatory Sandwich Validation\]**: Agent 3 intercepts
  LLD schemas. Evaluates payloads for compliance. Minor issues are
  auto-remediating; critical blocks trigger build failures and TRA
  reports.

- **State 3: \[IdP Verification & Notification Dispatch\]**: Agent 4
  maps permissions via Enterprise IdP, verifies voter roles (RBAC), and
  triggers sign-off notifications.

- **State 4: \[Google Workspace Slide Generation & Repo Sync\]**: Agent
  4 compiles presentation decks and syncs approved architectural
  metadata to ArgoCD GitOps Git trees.
