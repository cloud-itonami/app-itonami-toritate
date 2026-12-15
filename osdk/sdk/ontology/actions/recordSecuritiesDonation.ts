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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    donationId: {
      displayName: 'DonationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    donorAnonymized: {
      displayName: 'DonorAnonymized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    fairMarketValueYen: {
      displayName: 'FairMarketValueYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    retailEquivValueYen: {
      displayName: 'RetailEquivValueYen';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Registers a donated securities gift, computes fair market and retail-equivalent valuations, and ensures donor PII is excluded.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly donationId: ActionParam.PrimitiveType<'string'>;

    readonly donorAnonymized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fairMarketValueYen: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly receivedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly retailEquivValueYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a donated securities gift, computes fair market and retail-equivalent valuations, and ensures donor PII is excluded.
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
 * Registers a donated securities gift, computes fair market and retail-equivalent valuations, and ensures donor PII is excluded.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} donationId
 * @param {ActionParam.PrimitiveType<"boolean">} [donorAnonymized]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fairMarketValueYen
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} receivedAt
 * @param {ActionParam.PrimitiveType<"double">} [retailEquivValueYen]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSecuritiesDonation extends ActionDefinition<recordSecuritiesDonation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSecuritiesDonation';
    description: 'Registers a donated securities gift, computes fair market and retail-equivalent valuations, and ensures donor PII is excluded.';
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
