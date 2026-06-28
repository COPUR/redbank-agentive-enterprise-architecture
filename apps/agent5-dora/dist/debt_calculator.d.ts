export declare class DebtCalculator {
    calculateTdi(componentComplexity: number, riskWeight: number): number;
    analyzeArchitectureDebt(component: string, isMonolith: boolean, hasDirectDbCoupling: boolean): void;
}
