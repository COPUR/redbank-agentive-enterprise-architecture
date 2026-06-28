"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vLLMClient = void 0;
const index_1 = require("./index");
const semantic_cache_1 = require("./semantic_cache");
class vLLMClient {
    endpoint;
    totalCostUsd = 0;
    // Model pricing
    COST_PER_TOKEN_LLM = 0.0004; // 70B Model
    COST_PER_TOKEN_SLM = 0.00005; // 8B Model
    constructor(endpoint = 'http://vllm.redbank.local:8000') {
        this.endpoint = endpoint;
    }
    calculateCost(tokens, costPerToken) {
        const cost = tokens * costPerToken;
        this.totalCostUsd += cost;
        return cost;
    }
    /**
     * Compute-Aware Routing: Routes simple queries to the fast SLM (e.g. LLaMA-3-8B).
     */
    async askSLM(prompt) {
        index_1.logger.info(`[Compute-Aware Router] Routing to fast SLM (8B) for simple extraction...`);
        const runCost = this.calculateCost(200, this.COST_PER_TOKEN_SLM);
        index_1.logger.info(`[FinOps] Token Cost (SLM): +$${runCost.toFixed(5)} USD.`);
        // Mock simple response
        return { recommendedDatabases: ["tbl_accounts_slm"], costEstimate: 1000 };
    }
    /**
     * Routes complex reasoning tasks to the heavy LLM (e.g. LLaMA-3-70B).
     * Incorporates Semantic Caching, Error Recovery, and FinOps.
     */
    async askLLM(prompt, maxRetries = 3) {
        const cacheHash = Buffer.from(prompt).toString('base64').substring(0, 10);
        const cachedResponse = await semantic_cache_1.SemanticCache.check(cacheHash);
        if (cachedResponse)
            return cachedResponse;
        let attempts = 0;
        let lastError = null;
        while (attempts < maxRetries) {
            attempts++;
            index_1.logger.info(`[vLLM-70B] Inference Attempt ${attempts}/${maxRetries}...`);
            const runCost = this.calculateCost(500, this.COST_PER_TOKEN_LLM);
            index_1.logger.info(`[FinOps] Token Cost (LLM): +$${runCost.toFixed(4)} USD. Session: $${this.totalCostUsd.toFixed(4)}`);
            try {
                if (attempts === 1 && prompt.includes('SIMULATE_LLM_FAILURE')) {
                    throw new SyntaxError("Unexpected token ' in JSON at position 45");
                }
                let mockResponse = { status: "OK" };
                if (prompt.includes('JIRA-COR-401')) {
                    mockResponse = { inferredDomain: "Consumer Account Service", confidence: 0.98 };
                }
                else if (prompt.includes('CMDB')) {
                    mockResponse = { recommendedDatabases: ["tbl_accounts", "tbl_cards"], costEstimate: 4500 };
                }
                else if (prompt.includes('FAPI2') || prompt.includes('CDE')) {
                    mockResponse = { isValid: false, flaggedViolations: ["CDE_DIRECT_ACCESS_DETECTED"] };
                }
                else if (prompt.includes('Buy')) {
                    mockResponse = { sovereignty: 3, apiCustomization: 3, sla: 2, tco: 3 };
                }
                else {
                    mockResponse = { techRadar: "HOLD", complexityScore: 15 };
                }
                index_1.logger.info(`[vLLM-70B] Valid semantic JSON response received.`);
                await semantic_cache_1.SemanticCache.store(cacheHash, mockResponse); // Store in cache for future hits
                return mockResponse;
            }
            catch (err) {
                lastError = err;
                index_1.logger.warn(`[Recovery Loop] LLM Hallucination/Parse Error detected: ${err.message}`);
                index_1.logger.warn(`[Recovery Loop] Amending prompt and retrying...`);
            }
        }
        throw new Error(`LLM Inference ultimately failed: ${lastError?.message}`);
    }
}
exports.vLLMClient = vLLMClient;
