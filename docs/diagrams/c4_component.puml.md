\@startuml c4_component

!include
https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Component.puml

LAYOUT_WITH_LEGEND()

title Component Diagram - Agent 3 (Compliance Scoper Gate)

Container(kafka_bus, \"Messaging Backbone\", \"Apache Kafka (AWS MSK)\",
\"Publishes compliance-alerts, lld-generation, and audit-status
messages.\")

Container(local_llm_engine, \"Stateless Compute Engine\", \"vLLM / AWS
EKS GPU Node\", \"Provides localized reasoning over private LLaMA-3-70B
model.\")

ContainerDb(vector_db, \"Regulatory Database\", \"PostgreSQL
(pgvector)\", \"Hosts active legal and regulatory texts mapped as vector
embeddings.\")

Container_Boundary(agent3_boundary, \"Agent 3 (Compliance Scoper
Service)\") {

Component(consumer, \"Kafka Consumer Component\", \"Spring Kafka\",
\"Listens to \'lld-generation-topic\' for incoming design schemas.\")

Component(vector_scanner, \"Vector Rule Scanner Component\", \"Spring
AI\", \"Performs semantic cosine-similarity searches on local pgvector
databases.\")

Component(validator, \"Regulatory Validator Core\", \"Spring Boot
Service\", \"Coordinates compliance checks against PCI-DSS v4, GDPR, and
CBUAE Open Finance Circular 3/2025.\")

Component(sanitizer, \"Log Sanitization Remediator\", \"Spring Common
Library\", \"Programmatically injects cryptographic masking classes into
build logs for minor PII risks.\")

Component(hardstop_mgr, \"Compliance Hard-Stop Manager\", \"GitOps Hook
Trigger\", \"Signals pipeline build failures and freezes target ArgoCD
branches upon critical violations.\")

Component(tra_generator, \"TRA Report Generator\", \"fpdf2 / ReportLab
Generator\", \"Compiles highly structured PDF Targeted Risk Analysis
(TRA) logs.\")

Component(producer, \"Kafka Publisher Component\", \"Spring Kafka\",
\"Publishes final audit decisions and alerts to \'compliance-alerts\'
topic.\")

}

Rel(kafka_bus, consumer, \"Consumes LLD payload from\")

Rel(consumer, validator, \"Passes payload schema to\")

Rel(validator, vector_scanner, \"Queries rule contexts from\")

Rel(vector_scanner, vector_db, \"Executes cosine-similarity searches
in\")

Rel(validator, local_llm_engine, \"Executes reasoning validation over\")

Rel(validator, sanitizer, \"Triggers log sanitization in\")

Rel(validator, hardstop_mgr, \"Triggers hard-stop in\")

Rel(hardstop_mgr, tra_generator, \"Requests TRA report compilation
from\")

Rel(validator, producer, \"Passes final audit decision to\")

Rel(producer, kafka_bus, \"Publishes audit alert to\")

\@enduml
