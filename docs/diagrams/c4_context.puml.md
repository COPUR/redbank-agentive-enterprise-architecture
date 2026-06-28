\@startuml c4_context

!include
https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Context.puml

LAYOUT_WITH_LEGEND()

title System Context Diagram - RedBank Agentive-Architecture-Framework

Person(architect, \"Enterprise Architect\", \"Manages architectural
blueprints, DDD context boundaries, and reviews compliance.\")

Person(ciso, \"Compliance / CISO Office\", \"Audits security policies,
reviews TRA reports, and configures hard-stops.\")

Person(sre, \"DevOps / SRE Lead\", \"Tracks delivery velocity (DORA) and
reviews system bottleneck reports.\")

System(harness, \"Agent-FTE-Architect Harness\", \"Automates E2E SDLC
design, review, regulatory verification, and code reconciliation.\")

System_Ext(jira, \"Jira REST API\", \"Manages requirements backlog and
engineering tasks.\")

System_Ext(confluence, \"Confluence REST API\", \"Hosts Product
Requirements Documents (PRDs) and Space Templates.\")

System_Ext(jama, \"Jama Software\", \"Maintains requirements
traceability and compliance coverage mapping.\")

System_Ext(github, \"GitHub / GitOps\", \"Hosts microservices code
repositories and CI/CD triggers.\")

System_Ext(argocd, \"ArgoCD\", \"Handles container orchestration GitOps
deployments.\")

Rel(architect, confluence, \"Manages PRD Space Templates in\")

Rel(confluence, jira, \"Generates backlog issues from approved tables
in\")

Rel(jira, jama, \"Synchronizes bidirectionally with\")

Rel(jira, harness, \"Dispatches webhook triggers to\")

Rel(harness, confluence, \"Fetches storage format of approved PRDs
from\")

Rel(harness, github, \"Validates source-code and opens PRs on\")

Rel(harness, argocd, \"Syncs validated schemas to\")

Rel(ciso, harness, \"Audits and receives TRA reports from\")

Rel(sre, harness, \"Analyzes DORA and bottleneck telemetry in\")

\@enduml
