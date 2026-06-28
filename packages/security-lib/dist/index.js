"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KillSwitch = exports.SecuritySLM = exports.Sanitizer = void 0;
exports.maskPII = maskPII;
exports.sanitizeLogs = sanitizeLogs;
exports.verifyDpopSignature = verifyDpopSignature;
const shared_core_1 = require("@redbank/shared-core");
var sanitizer_1 = require("./sanitizer");
Object.defineProperty(exports, "Sanitizer", { enumerable: true, get: function () { return sanitizer_1.Sanitizer; } });
var security_slm_1 = require("./security_slm");
Object.defineProperty(exports, "SecuritySLM", { enumerable: true, get: function () { return security_slm_1.SecuritySLM; } });
var kill_switch_1 = require("./kill_switch");
Object.defineProperty(exports, "KillSwitch", { enumerable: true, get: function () { return kill_switch_1.KillSwitch; } });
function maskPII(text) {
    return text.replace(/\b\d{16}\b/g, "[MASKED_PAN]");
}
function sanitizeLogs(logEntry) {
    return maskPII(logEntry);
}
async function verifyDpopSignature(token) {
    shared_core_1.logger.info("Verifying DPoP signature...");
    return true; // Implementation mock
}
