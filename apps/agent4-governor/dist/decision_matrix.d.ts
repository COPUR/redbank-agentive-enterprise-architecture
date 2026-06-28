type Score = 1 | 2 | 3;
export interface DecisionScores {
    sovereignty: Score;
    apiCustomization: Score;
    sla: Score;
    tco: Score;
}
export declare class StrategicDecisionHelper {
    private weights;
    evaluateBuildVsBuy(customBuild: DecisionScores, buySaaS: DecisionScores): 'BUILD_CUSTOM' | 'BUY_SAAS';
}
export {};
