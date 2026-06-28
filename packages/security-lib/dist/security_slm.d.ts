export declare class SecuritySLM {
    /**
     * Streams incoming payloads through a fast, lightweight SLM (e.g., Llama-Guard-8B)
     * Detects Prompt Injections, Jailbreaks, and Stored XSS prior to cognitive execution.
     */
    static inspectPayload(payload: string): Promise<{
        isSafe: boolean;
        reason?: string;
    }>;
}
