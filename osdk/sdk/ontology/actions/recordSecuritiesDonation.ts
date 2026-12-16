import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSecuritiesDonation {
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
    donationDate: {
      displayName: 'DonationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    donorDid: {
      displayName: 'DonorDid';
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
    isCharterCompliant: {
      displayName: 'IsCharterCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    shareCount: {
      displayName: 'ShareCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    tickerSymbol: {
      displayName: 'TickerSymbol';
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
   * Records an incoming securities donation and validates charter gate compliance.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly donationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly donorDid?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCharterCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly shareCount: ActionParam.PrimitiveType<'integer'>;

    readonly tickerSymbol: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an incoming securities donation and validates charter gate compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSecuritiesDonation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSecuritiesDonation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an incoming securities donation and validates charter gate compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} donationDate
 * @param {ActionParam.PrimitiveType<"string">} [donorDid]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCharterCompliant]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} shareCount
 * @param {ActionParam.PrimitiveType<"string">} tickerSymbol
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSecuritiesDonation extends ActionDefinition<recordSecuritiesDonation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSecuritiesDonation';
    description: 'Records an incoming securities donation and validates charter gate compliance.';
    displayName: 'Record Securities Donation';
    modifiedEntities: {
      SecuritiesDonation: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSecuritiesDonation.ParamsDefinition;
    rid: 'ri.action.record-securities-donation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-securities-donation';

    signatures: recordSecuritiesDonation.Signatures;
  };
  apiName: 'recordSecuritiesDonation';
  type: 'action';
  unsanitizedApiName: 'record-securities-donation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSecuritiesDonation: recordSecuritiesDonation = {
  apiName: 'recordSecuritiesDonation',
  type: 'action',
  unsanitizedApiName: 'record-securities-donation',
  osdkMetadata: $osdkMetadata,
};
