# Part 6: Risks and Tech Debts - RedBank Agentive-Architecture-Framework

## 6.1 Performance Overhead of Localized LLM Inference

- **Risk**: Localized inference of heavy models (Llama-3-70B) on private
  GPU nodes introduces a 3.5-second latency overhead per validation
  step, impacting GitOps delivery pipelines.

- **Mitigation**: Implement TensorRT-LLM and vLLM response caching,
  executing deep evaluations only during Pull Request reviews on
  standard Git release branches.

## 6.2 SAGA Distributed Out-of-Order Rollbacks

- **Risk**: Under heavy network load, compensating rollback events on
  Kafka may arrive out of order, leading to momentary financial balance
  imbalances in the ledger.

- **Mitigation**: Enforce transaction state-locking and optimistic
  concurrency controls on tbl_accounts tables.

## 6.3 Semantic Triangle Model Drift

- **Risk**: Out-of-band master branch hotfixes bypass the HLD/LLD model,
  creating drift between design specifications and the running code.

- **Mitigation**: Enforce Git branch policies blocking direct commits to
  master. Run Agent 5\'s Semantic Triangle reconciliation on every
  ArgoCD sync cycle.
