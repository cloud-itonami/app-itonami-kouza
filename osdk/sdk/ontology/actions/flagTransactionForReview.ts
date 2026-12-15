import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagTransactionForReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountId: {
      displayName: 'AccountId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    amount: {
      displayName: 'Amount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    counterpartyName: {
      displayName: 'CounterpartyName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPending: {
      displayName: 'IsPending';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    transactionDate: {
      displayName: 'TransactionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    transactionId: {
      displayName: 'TransactionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Flag a transaction record for human review without altering its value or status.
   */
  export interface Params {
    readonly accountId: ActionParam.PrimitiveType<'string'>;

    readonly amount: ActionParam.PrimitiveType<'double'>;

    readonly counterpartyName?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPending?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly transactionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly transactionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag a transaction record for human review without altering its value or status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagTransactionForReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagTransactionForReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flag a transaction record for human review without altering its value or status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accountId
 * @param {ActionParam.PrimitiveType<"double">} amount
 * @param {ActionParam.PrimitiveType<"string">} [counterpartyName]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPending]
 * @param {ActionParam.PrimitiveType<"timestamp">} transactionDate
 * @param {ActionParam.PrimitiveType<"string">} transactionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagTransactionForReview extends ActionDefinition<flagTransactionForReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagTransactionForReview';
    description: 'Flag a transaction record for human review without altering its value or status.';
    displayName: 'Flag Transaction for Review';
    modifiedEntities: {
      KouzaTransaction: {
        created: true;
        modified: false;
      };
    };
    parameters: flagTransactionForReview.ParamsDefinition;
    rid: 'ri.action.flag-transaction-for-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-transaction-for-review';

    signatures: flagTransactionForReview.Signatures;
  };
  apiName: 'flagTransactionForReview';
  type: 'action';
  unsanitizedApiName: 'flag-transaction-for-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagTransactionForReview: flagTransactionForReview = {
  apiName: 'flagTransactionForReview',
  type: 'action',
  unsanitizedApiName: 'flag-transaction-for-review',
  osdkMetadata: $osdkMetadata,
};
