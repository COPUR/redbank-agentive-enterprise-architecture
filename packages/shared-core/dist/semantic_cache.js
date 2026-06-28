"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SemanticCache = void 0;
const index_1 = require("./index");
class SemanticCache {
    // Simulates a pgvector cache
    static cache = new Map();
    /**
     * Checks if a semantically identical prompt exists in the vector database.
     * Prevents waking the GPU for identical workloads.
     */
    static async check(promptHash) {
        index_1.logger.info(`[Semantic Cache] Checking pgvector for intent match: ${promptHash}...`);
        if (this.cache.has(promptHash)) {
            index_1.logger.info(`[Semantic Cache] Cache Hit! Bypassing GPU. Saving $0.2000.`);
            return this.cache.get(promptHash);
        }
        index_1.logger.info(`[Semantic Cache] Cache Miss. Waking inference engine.`);
        return null;
    }
    static async store(promptHash, response) {
        this.cache.set(promptHash, response);
    }
}
exports.SemanticCache = SemanticCache;
