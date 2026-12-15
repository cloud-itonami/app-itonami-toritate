import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace signFinancialAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationId: {
      displayName: 'AttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attestationStatus: {
      displayName: 'AttestationStatus';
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
    reportingPeriodEnd: {
      displayName: 'ReportingPeriodEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reportingPeriodStart: {
      displayName: 'ReportingPeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    signedAt: {
      displayName: 'SignedAt';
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
   * Signs a financial attestation for a reporting period, transitioning its status from draft to signed.
   */
  export interface Params {
    readonly attestationId: ActionParam.PrimitiveType<'string'>;

    readonly attestationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reportingPeriodEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reportingPeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly signedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Signs a financial attestation for a reporting period, transitioning its status from draft to signed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: signFinancialAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<signFinancialAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Signs a financial attestation for a reporting period, transitioning its status from draft to signed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationId
 * @param {ActionParam.PrimitiveType<"string">} [attestationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportingPeriodEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} reportingPeriodStart
 * @param {ActionParam.PrimitiveType<"timestamp">} signedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface signFinancialAttestation extends ActionDefinition<signFinancialAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'signFinancialAttestation';
    description: 'Signs a financial attestation for a reporting period, transitioning its status from draft to signed.';
    displayName: 'Sign Financial Attestation';
    modifiedEntities: {
      FinancialAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: signFinancialAttestation.ParamsDefinition;
    rid: 'ri.action.sign-financial-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sign-financial-attestation';

    signatures: signFinancialAttestation.Signatures;
  };
  apiName: 'signFinancialAttestation';
  type: 'action';
  unsanitizedApiName: 'sign-financial-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const signFinancialAttestation: signFinancialAttestation = {
  apiName: 'signFinancialAttestation',
  type: 'action',
  unsanitizedApiName: 'sign-financial-attestation',
  osdkMetadata: $osdkMetadata,
};
