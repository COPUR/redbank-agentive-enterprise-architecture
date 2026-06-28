export interface RTMReport {
    jiraTicket: string;
    jamaRequirementId: string;
    complianceMatch: string;
    status: 'VERIFIED' | 'FAILED_MAPPING';
}
export declare class JamaConnector {
    private jamaApiEndpoint;
    syncJiraToJama(jiraPayload: any): Promise<RTMReport>;
    generateTraceabilityMatrix(reports: RTMReport[]): string;
}
