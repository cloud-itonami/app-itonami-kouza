import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateInstitutionConnection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountId: {
      displayName: 'AccountId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    apiEndpoint: {
      displayName: 'ApiEndpoint';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    countryCode: {
      displayName: 'CountryCode';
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
    supportedAccountTypes: {
      displayName: 'SupportedAccountTypes';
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
   * Mark an institution connection as inactive, halting further data pulls from that source.
   */
  export interface Params {
    readonly accountId?: ActionParam.PrimitiveType<'string'> | null;

    readonly apiEndpoint?: ActionParam.PrimitiveType<'string'> | null;

    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly institutionId: ActionParam.PrimitiveType<'string'>;

    readonly institutionName: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly supportedAccountTypes: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an institution connection as inactive, halting further data pulls from that source.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateInstitutionConnection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateInstitutionConnection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an institution connection as inactive, halting further data pulls from that source.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [accountId]
 * @param {ActionParam.PrimitiveType<"string">} [apiEndpoint]
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} institutionId
 * @param {ActionParam.PrimitiveType<"string">} institutionName
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} supportedAccountTypes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateInstitutionConnection extends ActionDefinition<deactivateInstitutionConnection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateInstitutionConnection';
    description: 'Mark an institution connection as inactive, halting further data pulls from that source.';
    displayName: 'Deactivate Institution Connection';
    modifiedEntities: {
      KouzaInstitution: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateInstitutionConnection.ParamsDefinition;
    rid: 'ri.action.deactivate-institution-connection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-institution-connection';

    signatures: deactivateInstitutionConnection.Signatures;
  };
  apiName: 'deactivateInstitutionConnection';
  type: 'action';
  unsanitizedApiName: 'deactivate-institution-connection';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateInstitutionConnection: deactivateInstitutionConnection = {
  apiName: 'deactivateInstitutionConnection',
  type: 'action',
  unsanitizedApiName: 'deactivate-institution-connection',
  osdkMetadata: $osdkMetadata,
};
