export declare class Sanitizer {
    /**
     * Replaces sensitive PANs, IBANs, and PII with masked strings.
     */
    static maskPii(context: string): string;
}
