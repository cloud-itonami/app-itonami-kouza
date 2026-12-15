import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestStatementDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountId: {
      displayName: 'AccountId';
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
    documentId: {
      displayName: 'DocumentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentType: {
      displayName: 'DocumentType';
      multiplicity: false;
      nullable: false;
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
    institutionId: {
      displayName: 'InstitutionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    periodEnd: {
      displayName: 'PeriodEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    periodStart: {
      displayName: 'PeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    storageUri: {
      displayName: 'StorageUri';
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
   * Record a new statement document received from an institution into the read-only document store.
   */
  export interface Params {
    readonly accountId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentId: ActionParam.PrimitiveType<'string'>;

    readonly documentType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly institutionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly periodEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly periodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly storageUri?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new statement document received from an institution into the read-only document store.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestStatementDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestStatementDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new statement document received from an institution into the read-only document store.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accountId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentId
 * @param {ActionParam.PrimitiveType<"string">} documentType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [institutionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [periodEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} periodStart
 * @param {ActionParam.PrimitiveType<"string">} [storageUri]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestStatementDocument extends ActionDefinition<ingestStatementDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestStatementDocument';
    description: 'Record a new statement document received from an institution into the read-only document store.';
    displayName: 'Ingest Statement Document';
    modifiedEntities: {
      KouzaStatementDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestStatementDocument.ParamsDefinition;
    rid: 'ri.action.ingest-statement-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-statement-document';

    signatures: ingestStatementDocument.Signatures;
  };
  apiName: 'ingestStatementDocument';
  type: 'action';
  unsanitizedApiName: 'ingest-statement-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestStatementDocument: ingestStatementDocument = {
  apiName: 'ingestStatementDocument',
  type: 'action',
  unsanitizedApiName: 'ingest-statement-document',
  osdkMetadata: $osdkMetadata,
};
