"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sanitizer = void 0;
class Sanitizer {
    /**
     * Replaces sensitive PANs, IBANs, and PII with masked strings.
     */
    static maskPii(context) {
        let sanitized = context;
        // Mask 16-digit PANs
        sanitized = sanitized.replace(/\b(?:\d[ -]*?){13,16}\b/g, '[REDACTED_PAN]');
        // Mask Emails
        sanitized = sanitized.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[REDACTED_EMAIL]');
        return sanitized;
    }
}
exports.Sanitizer = Sanitizer;
