import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerGuardrailPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allowedPrefix: {
      displayName: 'AllowedPrefix';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    blockedOperations: {
      displayName: 'BlockedOperations';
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
    enforcedBy: {
      displayName: 'EnforcedBy';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    policyId: {
      displayName: 'PolicyId';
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
   * Create or update a guardrail policy record that must agree with src/app.ts, kotodama.jsonld, and blueprint.edn declarations.
   */
  export interface Params {
    readonly allowedPrefix: ActionParam.PrimitiveType<'string'>;

    readonly blockedOperations: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcedBy: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a guardrail policy record that must agree with src/app.ts, kotodama.jsonld, and blueprint.edn declarations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerGuardrailPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerGuardrailPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a guardrail policy record that must agree with src/app.ts, kotodama.jsonld, and blueprint.edn declarations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allowedPrefix
 * @param {ActionParam.PrimitiveType<"string">} blockedOperations
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} enforcedBy
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerGuardrailPolicy extends ActionDefinition<registerGuardrailPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGuardrailPolicy';
    description: 'Create or update a guardrail policy record that must agree with src/app.ts, kotodama.jsonld, and blueprint.edn declarations.';
    displayName: 'Register Guardrail Policy';
    modifiedEntities: {
      KouzaGuardrailPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: registerGuardrailPolicy.ParamsDefinition;
    rid: 'ri.action.register-guardrail-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-guardrail-policy';

    signatures: registerGuardrailPolicy.Signatures;
  };
  apiName: 'registerGuardrailPolicy';
  type: 'action';
  unsanitizedApiName: 'register-guardrail-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerGuardrailPolicy: registerGuardrailPolicy = {
  apiName: 'registerGuardrailPolicy',
  type: 'action',
  unsanitizedApiName: 'register-guardrail-policy',
  osdkMetadata: $osdkMetadata,
};
