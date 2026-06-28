\@startuml c4_container

!include
https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Container.puml

LAYOUT_WITH_LEGEND()

title Container Diagram - RedBank Agentive-Architecture-Framework

System_Boundary(harness_boundary, \"Agent-FTE-Architect Harness\") {

Container(agent1, \"Agent 1 (Ingestion Service)\", \"Spring Boot /
Java\", \"Polls Jira webhooks, pulls Confluence XHTML formats, and
aligns logical features to BIAN service domains.\")

Container(agent2, \"Agent 2 (Topology Mapper)\", \"Spring Boot / Java\",
\"Queries CMDB GraphQL, drafts low-level design schemas, API routes, and
SAGA structures.\")

Container(agent3, \"Agent 3 (Compliance Scoper Gate)\", \"Spring Boot /
Java\", \"Intercepts LLDs, executes pgvector compliance audits, and
triggers auto-remediations or pipeline hard-stops.\")

Container(agent4, \"Agent 4 (Governance Facilitator)\", \"Spring Boot /
Java\", \"Verifies OIDC RBAC voter permissions, orchestrates sign-offs,
and generates slides/sync configurations.\")

Container(agent5, \"Agent 5 (SWE Quality & DORA SRE)\", \"Spring Boot /
Java\", \"Performs Semantic Triangle checks on GitHub code, and tracks
anonymized DORA metrics.\")

ContainerDb(postgres, \"Harness Database (pgvector)\", \"PostgreSQL RDS
Multi-AZ\", \"Holds active regulatory texts (CBUAE, PCI, GDPR), log
audit traces, and SAGA state metrics.\")

ContainerDb(kafka, \"Messaging Backbone\", \"Apache Kafka (AWS MSK)\",
\"Publishes state changes across internal topics (arch-ingestion,
lld-generation, compliance-alerts, saga-tx-events).\")

Container(local_llm, \"Stateless Compute Engine\", \"vLLM / AWS EKS GPU
Node\", \"Localized private instance of LLaMA-3-70B running inside
sovereign VPC boundary.\")

}

System_Ext(atlassian, \"Atlassian Suite (Jira/Confluence)\", \"SaaS
Enterprise Planning\")

System_Ext(github_ext, \"GitHub VCS\", \"Source Repository\")

Rel(atlassian, agent1, \"Dispatches Jira webhooks to\")

Rel(agent1, confluence, \"Fetches XHTML format from\")

Rel(agent1, kafka, \"Emits JSON context payload to
\'arch-ingestion-topic\' of\")

Rel(kafka, agent2, \"Consumes context payload from\")

Rel(agent2, kafka, \"Emits LLD schema to \'lld-generation-topic\' of\")

Rel(kafka, agent3, \"Consumes LLD schema from\")

Rel(agent3, postgres, \"Queries semantic rules in\")

Rel(agent3, local_llm, \"Validates design logic against local\", \"vLLM
API / JSON\")

Rel(agent3, kafka, \"Emits audit status to \'compliance-alerts\' of\")

Rel(kafka, agent4, \"Consumes audit status from\")

Rel(agent4, argocd, \"Syncs approved metadata to\")

Rel(github_ext, agent5, \"Triggers Semantic Triangle check on\")

\@enduml
