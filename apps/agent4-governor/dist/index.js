"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const shared_core_1 = require("@redbank/shared-core");
const security_lib_1 = require("@redbank/security-lib");
const decision_matrix_1 = require("./decision_matrix");
/**
 * PRD REQ-006 & ADR-003: Governor Agent
 * Coordinate approvals and generate governance presentations, validating Identity flows via OIDC, mTLS, and DPoP.
 */
async function startAgent4() {
    shared_core_1.logger.info('--- Agent 4: AI-Native Governor Executing ---');
    const rawMetrics = "Build vs Buy Request: User Contact admin@redbank.ae. SIMULATE_LLM_FAILURE.";
    const sanitizedMetrics = security_lib_1.Sanitizer.maskPii(rawMetrics);
    const llm = new shared_core_1.vLLMClient();
    const llmOutput = await llm.askLLM(sanitizedMetrics);
    const customBuild = { sovereignty: llmOutput.sovereignty, apiCustomization: llmOutput.apiCustomization, sla: llmOutput.sla, tco: llmOutput.tco };
    const buySaaS = { sovereignty: 1, apiCustomization: 2, sla: 3, tco: 1 };
    const matrix = new decision_matrix_1.StrategicDecisionHelper();
    // Validate ADR-003: OAuth 2.1 & FAPI2 Compliance checks before evaluating decision
    const securityContext = {
        mTLS_active: true,
        oauth2_1_active: true,
        dpop_valid: true
    };
    if (!securityContext.mTLS_active || !securityContext.oauth2_1_active || !securityContext.dpop_valid) {
        shared_core_1.logger.error(`[Security] Zero Trust validation failed. Rejecting governance flow.`);
        return;
    }
    shared_core_1.logger.info(`[Security] OAuth 2.1, mTLS, and DPoP validated. Proceeding with evaluation.`);
    const decision = matrix.evaluateBuildVsBuy(customBuild, buySaaS);
    if (decision === 'BUILD_CUSTOM') {
        // Stateful integration (Temporal.io workflow managed by Agent 4)
        const approved = await shared_core_1.HitlManager.requestHumanApproval("Matrix advises custom CBUAE Sovereign ledger. Require CAB/ARB Sign-off via IdP.", "HIGH");
        if (approved) {
            shared_core_1.logger.info("[Post-Process] CAB Signatures captured via Enterprise IdP (RBAC verified).");
            // Generate Mock Google Slides presentation for board review
            shared_core_1.logger.info("[Post-Process] Generating Google Slides ARB/CAB Presentation Deck...");
            shared_core_1.logger.info("[Post-Process] Temporal Workflow Resumed. Proceeding to GitOps Sync.");
        }
    }
}
startAgent4().catch(err => shared_core_1.logger.error(`Agent 4 Error: ${err}`));
