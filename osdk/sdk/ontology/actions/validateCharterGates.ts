import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateCharterGates {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    charterGatePassed: {
      displayName: 'CharterGatePassed';
      multiplicity: false;
      nullable: true;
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
    endedAt: {
      displayName: 'EndedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    engagementId: {
      displayName: 'EngagementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    engagementScope: {
      displayName: 'EngagementScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    startedAt: {
      displayName: 'StartedAt';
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
   * Runs the toritate charter gate tests to verify that an auditor engagement meets Tier-B governance requirements before proceeding.
   */
  export interface Params {
    readonly charterGatePassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly engagementId: ActionParam.PrimitiveType<'string'>;

    readonly engagementScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the toritate charter gate tests to verify that an auditor engagement meets Tier-B governance requirements before proceeding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateCharterGates.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateCharterGates.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the toritate charter gate tests to verify that an auditor engagement meets Tier-B governance requirements before proceeding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [charterGatePassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endedAt
 * @param {ActionParam.PrimitiveType<"string">} engagementId
 * @param {ActionParam.PrimitiveType<"string">} [engagementScope]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateCharterGates extends ActionDefinition<validateCharterGates.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateCharterGates';
    description: 'Runs the toritate charter gate tests to verify that an auditor engagement meets Tier-B governance requirements before proceeding.';
    displayName: 'Validate Charter Gates';
    modifiedEntities: {
      ExternalAuditorEngagement: {
        created: true;
        modified: false;
      };
    };
    parameters: validateCharterGates.ParamsDefinition;
    rid: 'ri.action.validate-charter-gates';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-charter-gates';

    signatures: validateCharterGates.Signatures;
  };
  apiName: 'validateCharterGates';
  type: 'action';
  unsanitizedApiName: 'validate-charter-gates';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateCharterGates: validateCharterGates = {
  apiName: 'validateCharterGates',
  type: 'action',
  unsanitizedApiName: 'validate-charter-gates',
  osdkMetadata: $osdkMetadata,
};
