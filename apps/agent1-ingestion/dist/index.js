"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const shared_core_1 = require("@redbank/shared-core");
const security_lib_1 = require("@redbank/security-lib");
const jama_connector_1 = require("./jama_connector");
/**
 * PRD REQ-001 & REQ-002: Ingestion Agent
 * Polls Jira, pulls XHTML from Confluence, and maps to BIAN Service Domains.
 */
async function startAgent1() {
    shared_core_1.logger.info('--- Agent 1: AI-Native Ingestion Executing ---');
    // 1. Mock Event: Jira Webhook Trigger (State 0)
    const rawWebhook = {
        ticketId: "JIRA-COR-401",
        description: "Expose API securely. User PII test: user@redbank.local 4111-2222-3333-4444",
        confluencePageId: "CONF-99281"
    };
    // Mock Confluence XHTML Retrieval
    const mockConfluenceXHTML = `
        <ac:structured-macro ac:name="bian-mapping">
            <ac:parameter ac:name="domain">Consumer Account & Card Authorization</ac:parameter>
            <ac:rich-text-body>
                <p>Needs to expose GET /balance and POST /authorize.</p>
            </ac:rich-text-body>
        </ac:structured-macro>
    `;
    // 2. Pre-Processing: Sanitize payloads (Stored XSS / PII Prevention)
    const sanitizedContext = security_lib_1.Sanitizer.maskPii(rawWebhook.description + " | Context: " + mockConfluenceXHTML);
    // 3. Compute-Aware Routing: Use heavy LLM (70B) for complex BIAN domain inference.
    const llm = new shared_core_1.vLLMClient();
    const prompt = `Analyze the following context and map to BIAN Service Domains. Context: ${sanitizedContext}`;
    // The LLM will return a structured JSON response containing the BIAN mappings
    const llmOutput = await llm.askLLM(prompt);
    // Mock the deterministic output of the LLM for BIAN mapping based on the PRD
    const mappedDomains = {
        bianDomains: ["Consumer Account", "Card Authorization"],
        intents: ["GET_BALANCE", "POST_AUTHORIZE"],
        ...llmOutput
    };
    shared_core_1.logger.info(`[Agent 1] Successfully mapped Confluence context to BIAN Service Domains: ${mappedDomains.bianDomains.join(', ')}`);
    // 4. Post-Processing: Deterministic Business Logic
    const connector = new jama_connector_1.JamaConnector();
    const rtmRecord = await connector.syncJiraToJama({ ticketId: rawWebhook.ticketId, mappedDomains });
    const matrix = connector.generateTraceabilityMatrix([rtmRecord]);
    shared_core_1.logger.info(`[Post-Process] Final Traceability Matrix generated.`);
}
startAgent1().catch(err => shared_core_1.logger.error(`Agent 1 Error: ${err}`));
