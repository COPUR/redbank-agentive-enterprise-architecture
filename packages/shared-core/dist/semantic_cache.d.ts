export declare class SemanticCache {
    private static cache;
    /**
     * Checks if a semantically identical prompt exists in the vector database.
     * Prevents waking the GPU for identical workloads.
     */
    static check(promptHash: string): Promise<any | null>;
    static store(promptHash: string, response: any): Promise<void>;
}
