export declare class vLLMClient {
    private endpoint;
    private totalCostUsd;
    private COST_PER_TOKEN_LLM;
    private COST_PER_TOKEN_SLM;
    constructor(endpoint?: string);
    private calculateCost;
    /**
     * Compute-Aware Routing: Routes simple queries to the fast SLM (e.g. LLaMA-3-8B).
     */
    askSLM(prompt: string): Promise<any>;
    /**
     * Routes complex reasoning tasks to the heavy LLM (e.g. LLaMA-3-70B).
     * Incorporates Semantic Caching, Error Recovery, and FinOps.
     */
    askLLM(prompt: string, maxRetries?: number): Promise<any>;
}
