"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StrategicDecisionHelper = void 0;
const shared_core_1 = require("@redbank/shared-core");
class StrategicDecisionHelper {
    weights = {
        sovereignty: 0.30,
        apiCustomization: 0.20,
        sla: 0.25,
        tco: 0.25
    };
    evaluateBuildVsBuy(customBuild, buySaaS) {
        shared_core_1.logger.info("Evaluating Build vs Buy matrix...");
        const buildScore = (customBuild.sovereignty * this.weights.sovereignty) +
            (customBuild.apiCustomization * this.weights.apiCustomization) +
            (customBuild.sla * this.weights.sla) +
            (customBuild.tco * this.weights.tco);
        const buyScore = (buySaaS.sovereignty * this.weights.sovereignty) +
            (buySaaS.apiCustomization * this.weights.apiCustomization) +
            (buySaaS.sla * this.weights.sla) +
            (buySaaS.tco * this.weights.tco);
        shared_core_1.logger.info(`Custom Build Score: ${buildScore.toFixed(2)} | Commercial SaaS Score: ${buyScore.toFixed(2)}`);
        if (buildScore >= buyScore) {
            shared_core_1.logger.info("Recommendation: Build Custom is selected (due to strict CBUAE data residency mandates).");
            return 'BUILD_CUSTOM';
        }
        else {
            shared_core_1.logger.info("Recommendation: Buy Commercial SaaS is selected.");
            return 'BUY_SAAS';
        }
    }
}
exports.StrategicDecisionHelper = StrategicDecisionHelper;
