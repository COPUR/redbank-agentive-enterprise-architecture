# Part 8: TOGAF 10 Agile, Tech Radar, & Enterprise Governance - RedBank Agentive-Architecture-Framework

## 8.1 TOGAF 10 --- Agile Practices Integration

Under TOGAF 10 agile practices, enterprise architecture is transformed
from static, heavyweight documentation into an iterative, dynamic, and
continuous feedback loop. The **Agent-FTE-Architect** framework achieves
this by implementing:

- **Architectural Guardrails over Gatekeepers**: Replacing manual design
  reviews with automated, real-time \"Harness\" gates.

- **Architecture-as-Code (AaC)**: Storing HLD/LLD configurations, ADRs,
  and BIAN-compliant metadata in the Git repository as machine-readable
  JSON schemas, allowing the architecture to evolve alongside code.

## 8.2 Agile Scrum & TOGAF Collaboration (Meetings in ADM & SDLC)

The framework integrates Agile Scrum ceremonies directly with the phases
of the TOGAF Architecture Development Method (ADM):

┌──────────────────────────────────────────────┐

│ Sprint Planning \[Phase A/B/C/D\] │

│ - Ingests Confluence PRD & maps BIAN │

└──────────────────────┬───────────────────────┘

│

▼

┌──────────────────────────────────────────────┐

│ Daily Standup \[Phase G - Gov\] │

│ - Agent 3 scans commits for compliance │

└──────────────────────┬───────────────────────┘

│

▼

┌──────────────────────────────────────────────┐

│ Sprint Review \[Phase E/F - Solutions\] │

│ - Agent 5 verifies running code vs Spec │

└──────────────────────┬───────────────────────┘

│

▼

┌──────────────────────────────────────────────┐

│ Sprint Retro \[Phase H - Change Mgmt\] │

│ - Computes DORA SRE metrics & debt score │

└──────────────────────────────────────────────┘

1.  **Sprint Planning (ADM Phase A: Vision / Phase B-D: BDAT
    Architecture)**:

    - *Process*: Product owners approve PRDs via the Comala Workflow.
      The *Blueprint Creator App* transfers values to a structured
      table.

    - *Agent Action*: Agent 1 (Ingestion) intercepts this event, maps
      capabilities to BIAN boundaries, and checks Jama Software for
      previous capability reuse. Programmatic Jira backlog cards are
      generated, preventing redundant engineering.

2.  **Daily Standup (ADM Phase G: Implementation Governance)**:

    - *Process*: Engineers execute commits on feature branches.

    - *Agent Action*: In the CI/CD pipeline, Agent 3 (Regulatory Scoper)
      and Agent 5 (SWE chapter SRE) run continuous scans. If any code
      bypasses CDE boundaries or introduces raw PII in logging targets,
      a pipeline hard-stop is triggered, and a TRA is generated,
      instantly alerting the team during standup.

3.  **Sprint Review & Demo (ADM Phase E: Opportunities & Solutions /
    Phase F: Migration Planning)**:

    - *Process*: Deploying working software increments to standard
      staging environments.

    - *Agent Action*: Agent 5 executes a **Semantic Triangle Check**
      (reconciling code, specifications, and requirements) to prove to
      architects and stakeholders that the physical deployment perfectly
      matches the approved logical blueprint.

4.  **Sprint Retrospective (ADM Phase H: Architecture Change
    Management)**:

    - *Process*: Analyzing team velocity, quality, and technical debt.

    - *Agent Action*: Agent 5 computes anonymized DORA metrics and SRE
      bottleneck summaries to optimize delivery performance.
      Simultaneously, our **Debt Management Engine** calculates
      code-quality debt scores to automatically insert refactoring cards
      into the next sprint\'s backlog.

## 8.3 RedBank Enterprise Tech Radar

The Tech Radar is continually updated by Agent 5 and is structured
around four enterprise rings:

ASSESS HOLD

┌──────────────┐ ┌──────────────┐

│ - Braintrust │ │ - Oracle DB │

│ - DPoP TLS │ │ Monolith │

│ - CMDB CDC │ │ - Plaintext │

│ Sync │ │ PII Logs │

└──────┬───────┘ └──────┬───────┘

│ │

▼ ▼

ADOPT TRIAL

┌──────────────┐ ┌──────────────┐

│ - Spring 3.2 │ │ - Local LLM │

│ - Kafka MSK │ │ (vLLM) │

│ - PostgreSQL │ │ - pgvector │

│ - mTLS FAPI2 │ │ - SAGA MSK │

└──────────────┘ └──────────────┘

- **ADOPT**: Standard technologies approved for broad production use:
  Spring Boot 3.2, Apache Kafka (AWS MSK), PostgreSQL RDS Multi-AZ, mTLS
  FAPI2, GitHub Actions, ArgoCD.

- **TRIAL**: Deployed in production-ready sandbox and pilot projects:
  Localized LLM inference (vLLM on private EKS nodes), pgvector
  PostgreSQL, SAGA transaction patterns.

- **ASSESS**: Technologies undergoing Proof of Technology (PoT)
  evaluations: Braintrust AI Tracing, DPoP token-bindings,
  Webhook-driven CMDB Change Data Capture (CDC) synchronization loops.

- **HOLD**: Deprecated technologies or practices slated for active
  decommissioning: Monolithic Oracle DB cross-table direct dependencies,
  plaintext/unencrypted logging of customer credentials and PII.

## 8.4 Debt Management & Strategic Decision Helper

### 8.4.1 Business Vertical Follow-up

Our agents track capabilities across our three primary business
verticals: **Corporate Banking**, **Retail Payments**, and **Open
Wealth**. This provides the C-level and business leads with immediate
visibility into the technical status and regulatory compliance posture
of each line of business.

### 8.4.2 Debt Management Engine

The Debt Management Engine programmatically audits the repository,
calculating an overall **Technical Debt Index (TDI)**: \$\$\\text{TDI} =
\\sum (\\text{Component Complexity} \\times \\text{Risk Weight})\$\$

- *Identified Debt (Cards Domain)*: Monolithic co-located tables with
  direct Oracle DB schema couplings are assigned a Critical Risk Weight
  (1.0).

- *Action Plan*: The engine automatically creates an epic card in Jira
  labeled TECH-DEBT-REFACTOR to prioritize Strangler Fig decoupling
  tasks.

### 8.4.3 Strategic Decision Helper (Build vs. Buy alternative matrix)

For newly proposed services, the agent utilizes a weighted trade-off
analysis matrix:

  ------------------------------------------------------------------------------------
  **Evaluation      **Weight**     **Build Custom  **Buy          **Recommendation**
  Factor**                         (e.g., custom   Commercial     
                                   Proxy)**        (e.g., Datadog 
                                                   LLM)**         
  ----------------- -------------- --------------- -------------- --------------------
  **Sovereignty     30%            3 (100% Private 1 (Public SaaS **Build Custom is
  Compliance**                     VPC)            endpoint)      selected**

  **API             20%            3 (High,        2 (Limited     Due to strict CBUAE
  Customization**                  spring-based)   partner API)   data

  **Operational     25%            2 (In-house SRE 3 (Cloud       residency mandates,
  SLA**                            load)           provider       cloud
                                                   backed)        

  **Total Cost (3yr 25%            3 (Low          1 (High SaaS   hosting must remain
  TCO)**                           licensing fee)  seat pricing)  local.

  **Weighted        **100%**       **2.75**        **1.70**       
  Score**                                                         
  ------------------------------------------------------------------------------------

## 8.5 Software AG Alfabet & CMDB CDC Integration

### 8.5.1 API-Driven Alfabet Updates

Our Enterprise Architecture is fully integrated with **Software AG
Alfabet** to prevent \"design drift\":

- Upon a successful ArgoCD GitOps deployment sync, Agent 4 triggers a
  POST payload to Software AG Alfabet REST APIs:

  - POST /alfabet/api/v2/applications/{appId}/interfaces

- The payload registers the updated active API gateway endpoints, BIAN
  service mappings, and schemas directly in the enterprise catalog,
  automating standard TOGAF ADM Phase G reporting.

### 8.5.2 CMDB Change Data Capture (CDC) Synchronization

To keep our logical model aligned with physical runtime assets, we
implement a Change Data Capture (CDC) loop:

1.  **CMDB Updates**: Any physical infrastructure changes (e.g., new
    container node groups or RDS read-replicas) are captured on the CMDB
    (ServiceNow) layer.

2.  **Event Broadcast**: The CMDB publishes a CDC event to the Apache
    Kafka **cmdb-cdc-updates** topic.

3.  **Agent Reconciliation**: Agent 5 consumes this event and runs a
    **Semantic Triangle Check** comparing the newly detected physical
    resources with our logical Git-driven HLD schemas. Any unauthorized
    modifications are logged as \"Drift Deviations\" in our Tech Radar.
