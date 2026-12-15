import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KouzaAccount } from './KouzaAccount.js';
import type { KouzaStatementDocument } from './KouzaStatementDocument.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace KouzaInstitution {
  export type PropertyKeys =
    | 'accountId'
    | 'apiEndpoint'
    | 'countryCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'institutionId'
    | 'institutionName'
    | 'isActive'
    | 'supportedAccountTypes'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly institution: $SingleLinkAccessor<KouzaAccount>;
    readonly issuedDocuments: KouzaStatementDocument.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccountId'
     */
    readonly accountId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApiEndpoint'
     */
    readonly apiEndpoint: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CountryCode'
     */
    readonly countryCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InstitutionId'
     */
    readonly institutionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'InstitutionName'
     */
    readonly institutionName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupportedAccountTypes'
     */
    readonly supportedAccountTypes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KouzaInstitution, KouzaInstitution.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KouzaInstitution.Props = keyof KouzaInstitution.Props,
  > = $Osdk.Instance<KouzaInstitution, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KouzaInstitution.Props = keyof KouzaInstitution.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KouzaInstitution extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KouzaInstitution';
  primaryKeyApiName: 'institutionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KouzaInstitution.ObjectSet;
    props: KouzaInstitution.Props;
    linksType: KouzaInstitution.Links;
    strictProps: KouzaInstitution.StrictProps;
    requiredProps: 'institutionId';
    apiName: 'KouzaInstitution';
    description: 'An external financial institution (bank, broker, card issuer, custodian) that kouza aggregates data from.';
    displayName: 'Financial Institution';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      institution: $ObjectMetadata.Link<KouzaAccount, false>;
      issuedDocuments: $ObjectMetadata.Link<KouzaStatementDocument, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'institutionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccountId'
       */
      accountId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApiEndpoint'
       */
      apiEndpoint: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CountryCode'
       */
      countryCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstitutionId'
       */
      institutionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstitutionName'
       */
      institutionName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupportedAccountTypes'
       */
      supportedAccountTypes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.KouzaInstitution';
    status: 'ACTIVE';
    titleProperty: 'institutionId';
    type: 'object';
    visibility: undefined;
  };
}

export const KouzaInstitution = {
  type: 'object',
  apiName: 'KouzaInstitution',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'institutionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KouzaInstitution',
  },
} satisfies KouzaInstitution & { internalDoNotUseMetadata: { rid: string } } as KouzaInstitution;
