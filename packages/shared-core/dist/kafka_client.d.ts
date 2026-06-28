export declare class KafkaManager {
    private clientId;
    private brokers;
    constructor(clientId: string, brokers?: string[]);
    connectProducer(): Promise<void>;
    /**
     * ADR-002: Event-Driven SAGA Orchestration Pattern
     * All state changes are broadcast as events.
     */
    broadcastSagaState(sagaId: string, eventName: string, payload: any): Promise<void>;
    /**
     * ADR-002: SAGA Compensating Rollback
     * Triggers compensating transactions to maintain eventual consistency if a downstream service fails.
     */
    executeSagaCompensatingRollback(sagaId: string, originalEvent: string, reason: string): Promise<void>;
    sendEvent(topic: string, eventName: string, payload: any): Promise<void>;
    connectConsumer(groupId: string): Promise<void>;
    subscribeToTopic(topic: string, handler: (message: any) => void): Promise<void>;
}
