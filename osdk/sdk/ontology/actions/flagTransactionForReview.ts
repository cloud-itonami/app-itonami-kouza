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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flaggedForReview: {
      displayName: 'FlaggedForReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceDocumentRef: {
      displayName: 'SourceDocumentRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    transactionAmount: {
      displayName: 'TransactionAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    transactionCategory: {
      displayName: 'TransactionCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transactionTimestamp: {
      displayName: 'TransactionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Flags a transaction for manual review by setting the flaggedForReview property to true.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flaggedForReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceDocumentRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly transactionAmount: ActionParam.PrimitiveType<'double'>;

    readonly transactionCategory: ActionParam.PrimitiveType<'string'>;

    readonly transactionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a transaction for manual review by setting the flaggedForReview property to true.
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
 * Flags a transaction for manual review by setting the flaggedForReview property to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [flaggedForReview]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceDocumentRef]
 * @param {ActionParam.PrimitiveType<"double">} transactionAmount
 * @param {ActionParam.PrimitiveType<"string">} transactionCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} transactionTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagTransactionForReview extends ActionDefinition<flagTransactionForReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagTransactionForReview';
    description: 'Flags a transaction for manual review by setting the flaggedForReview property to true.';
    displayName: 'Flag Transaction For Review';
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
