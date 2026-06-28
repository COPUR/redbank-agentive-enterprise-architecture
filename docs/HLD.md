# High-Level Design (HLD)

## 1. Introduction
This document outlines the High-Level Design for the **RedBank Agentive EA (Enterprise Architecture)**, engineered specifically to map business capabilities (BIAN Service Domains) while solving the physical bottlenecks of scaling AI and complying with strict data residency laws.

## 2. Overcoming Thermodynamic Limits (AI-Native Scaling)
Traditional architectures scale linearly with traffic. AI workloads scale exponentially with decision complexity. To solve this, our framework implements two core AI-Native pillars:

- **Compute-Aware Routing (Model Cascading):** Waking up a 70B parameter model for basic text extraction is thermodynamic malpractice. Our agents dynamically route simple tasks to Small Language Models (SLMs) and reserve the 70B Heavy LLM solely for complex architectural reasoning.
- **Semantic Caching:** Every prompt is semantically hashed. If a similar intent is found in our `pgvector` database, the answer is returned instantly, bypassing the GPU inference engine entirely.

## 3. Infrastructure & Network Topologies (AWS)
To ensure absolute Data Sovereignty, all components operate within isolated VPC subnets on Amazon Web Services.

- **EKS Application Nodes:** Agent pods (`agent1-5`), the `agent-gateway`, and the `temporal-orchestrator` run on localized EKS clusters.
- **SAGA Event Backbone:** All agents broadcast state changes via an isolated **AWS MSK (Kafka)** cluster implementing strict Event-Driven SAGA Orchestration.
- **Stateful Actor Runtimes:** Temporal.io manages durable states. If an agent requires Human approval, the state is persisted and the pod's RAM is freed.
- **GPU Inference Nodes:** Private `g5.12xlarge` instances host the `vLLM` container. The internet gateway is disabled on this subnet.

## 4. Visualizing the Architecture (C4 Model)

### 4.1 System Context (Level 1)
![Context Diagram](c4_context.svg)

### 4.2 Container Boundaries (Level 2)
![Container Diagram](c4_container.svg)

## 5. Enterprise Architecture Integration
- **BIAN Mappings:** Agents map Confluence and Jira contexts directly into BIAN Service Domains (e.g., Consumer Account and Card Authorization).
- **Zero-Trust Identity:** The architecture enforces **OAuth 2.1 (FAPI2)**, **mTLS**, and **DPoP (Demonstrating Proof-of-Possession)** before any GitOps automation or human approval can execute.

## 6. Security & FinOps Mechanisms
- **Cognitive Security (Streaming DLP):** The `agent-gateway` routes all ingress through a fast Security SLM (Llama-Guard) to explicitly block Prompt Injection.
- **FinOps Tracking:** The internal `vLLMClient` calculates token costs on every GPU inference attempt, attributing budgets directly to the originating Agent.
