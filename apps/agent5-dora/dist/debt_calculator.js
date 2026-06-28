"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DebtCalculator = void 0;
const shared_core_1 = require("@redbank/shared-core");
class DebtCalculator {
    calculateTdi(componentComplexity, riskWeight) {
        const tdi = componentComplexity * riskWeight;
        return tdi;
    }
    analyzeArchitectureDebt(component, isMonolith, hasDirectDbCoupling) {
        shared_core_1.logger.info(`Analyzing Tech Debt for component: ${component}`);
        let complexity = 5; // Base complexity
        let riskWeight = 0.2; // Base risk
        let techRadarState = "ADOPT";
        if (isMonolith)
            complexity += 10;
        if (hasDirectDbCoupling) {
            riskWeight = 1.0; // Critical Risk Weight
            techRadarState = "HOLD"; // Slated for active decommissioning
        }
        const tdi = this.calculateTdi(complexity, riskWeight);
        shared_core_1.logger.info(`Calculated Technical Debt Index (TDI): ${tdi.toFixed(2)}`);
        shared_core_1.logger.info(`Enterprise Tech Radar Assignment: [${techRadarState}]`);
        if (riskWeight >= 1.0) {
            shared_core_1.logger.warn(`Action Plan: Automatically creating Jira epic TECH-DEBT-REFACTOR for Strangler Fig decoupling tasks.`);
        }
    }
}
exports.DebtCalculator = DebtCalculator;
