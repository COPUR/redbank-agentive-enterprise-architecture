export interface TraReport {
    riskIdentifier: string;
    description: string;
    violation: string;
    remediation: string;
}
export declare class TraGenerator {
    analyzeLldSecurity(lldPayload: any): TraReport | null;
}
