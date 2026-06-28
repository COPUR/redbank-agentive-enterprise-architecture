"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const shared_core_1 = require("@redbank/shared-core");
const security_lib_1 = require("@redbank/security-lib");
const schema_generator_1 = require("./schema_generator");
/**
 * PRD REQ-002: Topology Mapper
 * Queries CMDB GraphQL and synthesizes PostgreSQL LLD schemas mapping
 * to integration design API boundaries.
 */
async function startAgent2() {
    shared_core_1.logger.info('--- Agent 2: AI-Native Topographer Executing ---');
    // Mock CMDB GraphQL Query for live operational application topologies
    const rawCmdbPayload = "query { application(id: 'APP-992') { databases { name, type, contains_pii } } } - PAN context: 4111-1111-1111-1111";
    const sanitizedCmdb = security_lib_1.Sanitizer.maskPii(rawCmdbPayload);
    const llm = new shared_core_1.vLLMClient();
    // Compute-Aware Routing: Use SLM (8B) for simple CMDB extraction (Fast, Cheap)
    const slmOutput = await llm.askSLM(sanitizedCmdb);
    shared_core_1.logger.info(`[SLM Extraction] Extracted entities: ${slmOutput.recommendedDatabases}`);
    // Compute-Aware Routing: Use LLM (70B) for complex Architectural Split reasoning (Slow, Expensive)
    const prompt = `Determine topological split for ${slmOutput.recommendedDatabases}. Map to GET /api/v1/accounts/{accountId}/balance and POST /api/v1/cards/authorize boundaries.`;
    const llmOutput = await llm.askLLM(prompt);
    shared_core_1.logger.info(`[LLM Reasoning] Topological boundary recommendation generated for Account and Card services.`);
    // PRD REQ-002: Generate LLD schemas defining entity schemas and API paths.
    const generator = new schema_generator_1.SchemaGenerator();
    const accountSql = generator.generateAccountSchema();
    const cardSql = generator.generateCardSchema();
    shared_core_1.logger.info(`[Post-Process] SQL LLD schemas generated successfully for integration design.`);
}
startAgent2().catch(err => shared_core_1.logger.error(`Agent 2 Error: ${err}`));
