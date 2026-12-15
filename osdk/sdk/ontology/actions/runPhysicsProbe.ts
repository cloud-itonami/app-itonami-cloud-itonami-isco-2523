import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runPhysicsProbe {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPassing: {
      displayName: 'IsPassing';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    measurementScore: {
      displayName: 'MeasurementScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    probeMap: {
      displayName: 'ProbeMap';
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
   * Execute the physics.edn measurement probe on kotoba.robotics.process for a network node.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPassing: ActionParam.PrimitiveType<'boolean'>;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly measurementScore: ActionParam.PrimitiveType<'double'>;

    readonly probeMap: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute the physics.edn measurement probe on kotoba.robotics.process for a network node.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runPhysicsProbe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runPhysicsProbe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute the physics.edn measurement probe on kotoba.robotics.process for a network node.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPassing
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"double">} measurementScore
 * @param {ActionParam.PrimitiveType<"string">} probeMap
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runPhysicsProbe extends ActionDefinition<runPhysicsProbe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runPhysicsProbe';
    description: 'Execute the physics.edn measurement probe on kotoba.robotics.process for a network node.';
    displayName: 'Run Physics Probe';
    modifiedEntities: {
      PhysicalAiMeasurement: {
        created: true;
        modified: false;
      };
    };
    parameters: runPhysicsProbe.ParamsDefinition;
    rid: 'ri.action.run-physics-probe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-physics-probe';

    signatures: runPhysicsProbe.Signatures;
  };
  apiName: 'runPhysicsProbe';
  type: 'action';
  unsanitizedApiName: 'run-physics-probe';
  osdkMetadata: typeof $osdkMetadata;
}

export const runPhysicsProbe: runPhysicsProbe = {
  apiName: 'runPhysicsProbe',
  type: 'action',
  unsanitizedApiName: 'run-physics-probe',
  osdkMetadata: $osdkMetadata,
};
