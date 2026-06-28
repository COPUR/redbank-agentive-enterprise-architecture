"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemaGenerator = void 0;
const shared_core_1 = require("@redbank/shared-core");
class SchemaGenerator {
    generateAccountSchema() {
        shared_core_1.logger.info("Generating tbl_accounts schema...");
        return `
-- PostgreSQL: Account Service Database
CREATE TABLE tbl_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    account_number VARCHAR(34) UNIQUE NOT NULL, -- IBAN format
    balance NUMERIC(18,2) NOT NULL DEFAULT 0.00,
    customer_id UUID NOT NULL,
    currency VARCHAR(3) NOT NULL DEFAULT 'AED',
    status VARCHAR(10) NOT NULL DEFAULT 'ACTIVE'
);
        `.trim();
    }
    generateCardSchema() {
        shared_core_1.logger.info("Generating tbl_cards schema (CDE Isolated)...");
        return `
-- PostgreSQL: Card Service Database (CDE)
CREATE TABLE tbl_cards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    card_token VARCHAR(64) UNIQUE NOT NULL, -- SHA-256 PAN token
    expiry_date VARCHAR(5) NOT NULL, -- MM/YY
    status VARCHAR(10) NOT NULL DEFAULT 'ACTIVE',
    credit_limit NUMERIC(15,2) NOT NULL DEFAULT 0.00
);
        `.trim();
    }
}
exports.SchemaGenerator = SchemaGenerator;
