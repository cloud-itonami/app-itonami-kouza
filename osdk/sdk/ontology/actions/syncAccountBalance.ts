import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncAccountBalance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountId: {
      displayName: 'AccountId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    accountType: {
      displayName: 'AccountType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    currentBalance: {
      displayName: 'CurrentBalance';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    documentId: {
      displayName: 'DocumentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    institutionName: {
      displayName: 'InstitutionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    transactionId: {
      displayName: 'TransactionId';
      multiplicity: false;
      nullable: true;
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
   * Trigger a read-only refresh of the account balance from the source institution. Does not modify any funds.
   */
  export interface Params {
    readonly accountId: ActionParam.PrimitiveType<'string'>;

    readonly accountType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode: ActionParam.PrimitiveType<'string'>;

    readonly currentBalance?: ActionParam.PrimitiveType<'double'> | null;

    readonly documentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly institutionName: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly transactionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a read-only refresh of the account balance from the source institution. Does not modify any funds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncAccountBalance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncAccountBalance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a read-only refresh of the account balance from the source institution. Does not modify any funds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accountId
 * @param {ActionParam.PrimitiveType<"string">} accountType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currencyCode
 * @param {ActionParam.PrimitiveType<"double">} [currentBalance]
 * @param {ActionParam.PrimitiveType<"string">} [documentId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} institutionName
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} [transactionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncAccountBalance extends ActionDefinition<syncAccountBalance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncAccountBalance';
    description: 'Trigger a read-only refresh of the account balance from the source institution. Does not modify any funds.';
    displayName: 'Sync Account Balance';
    modifiedEntities: {
      KouzaAccount: {
        created: true;
        modified: false;
      };
    };
    parameters: syncAccountBalance.ParamsDefinition;
    rid: 'ri.action.sync-account-balance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-account-balance';

    signatures: syncAccountBalance.Signatures;
  };
  apiName: 'syncAccountBalance';
  type: 'action';
  unsanitizedApiName: 'sync-account-balance';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncAccountBalance: syncAccountBalance = {
  apiName: 'syncAccountBalance',
  type: 'action',
  unsanitizedApiName: 'sync-account-balance',
  osdkMetadata: $osdkMetadata,
};
