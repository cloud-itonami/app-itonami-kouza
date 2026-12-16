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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    connectionActive: {
      displayName: 'ConnectionActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    guardrailPolicyRef: {
      displayName: 'GuardrailPolicyRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    institutionName: {
      displayName: 'InstitutionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    institutionType: {
      displayName: 'InstitutionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastConnectionCheck: {
      displayName: 'LastConnectionCheck';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Deactivates an institution connection by setting connectionActive to false and recording the check timestamp.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly connectionActive: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guardrailPolicyRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly institutionName: ActionParam.PrimitiveType<'string'>;

    readonly institutionType: ActionParam.PrimitiveType<'string'>;

    readonly lastConnectionCheck?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deactivates an institution connection by setting connectionActive to false and recording the check timestamp.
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
 * Deactivates an institution connection by setting connectionActive to false and recording the check timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} connectionActive
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [guardrailPolicyRef]
 * @param {ActionParam.PrimitiveType<"string">} institutionName
 * @param {ActionParam.PrimitiveType<"string">} institutionType
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastConnectionCheck]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateInstitutionConnection extends ActionDefinition<deactivateInstitutionConnection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateInstitutionConnection';
    description: 'Deactivates an institution connection by setting connectionActive to false and recording the check timestamp.';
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
