export declare class HitlManager {
    /**
     * Suspends agent execution and requests explicit human review.
     * Simulates sending a slack message/Jira ticket for CAB sign-off.
     */
    static requestHumanApproval(context: string, riskLevel: 'HIGH' | 'CRITICAL'): Promise<boolean>;
}
