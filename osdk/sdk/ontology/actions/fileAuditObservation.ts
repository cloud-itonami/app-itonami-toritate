import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileAuditObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    findingDescription: {
      displayName: 'FindingDescription';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    remediationRequired: {
      displayName: 'RemediationRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Records a new audit finding with severity classification and determines whether remediation is required.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly observationId: ActionParam.PrimitiveType<'string'>;

    readonly observedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly remediationRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new audit finding with severity classification and determines whether remediation is required.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileAuditObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileAuditObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new audit finding with severity classification and determines whether remediation is required.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [findingDescription]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} observationId
 * @param {ActionParam.PrimitiveType<"timestamp">} observedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [remediationRequired]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileAuditObservation extends ActionDefinition<fileAuditObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileAuditObservation';
    description: 'Records a new audit finding with severity classification and determines whether remediation is required.';
    displayName: 'File Audit Observation';
    modifiedEntities: {
      AuditObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: fileAuditObservation.ParamsDefinition;
    rid: 'ri.action.file-audit-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-audit-observation';

    signatures: fileAuditObservation.Signatures;
  };
  apiName: 'fileAuditObservation';
  type: 'action';
  unsanitizedApiName: 'file-audit-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileAuditObservation: fileAuditObservation = {
  apiName: 'fileAuditObservation',
  type: 'action',
  unsanitizedApiName: 'file-audit-observation',
  osdkMetadata: $osdkMetadata,
};
