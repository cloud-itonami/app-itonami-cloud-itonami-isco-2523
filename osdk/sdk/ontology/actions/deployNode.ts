import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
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
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    nodeRole: {
      displayName: 'NodeRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signalStrengthDbm: {
      displayName: 'SignalStrengthDbm';
      multiplicity: false;
      nullable: false;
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
   * Deploy a new network node into the community architecture and register it with the governance workflow.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnline: ActionParam.PrimitiveType<'boolean'>;

    readonly nodeRole: ActionParam.PrimitiveType<'string'>;

    readonly signalStrengthDbm: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploy a new network node into the community architecture and register it with the governance workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deploy a new network node into the community architecture and register it with the governance workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOnline
 * @param {ActionParam.PrimitiveType<"string">} nodeRole
 * @param {ActionParam.PrimitiveType<"double">} signalStrengthDbm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployNode extends ActionDefinition<deployNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployNode';
    description: 'Deploy a new network node into the community architecture and register it with the governance workflow.';
    displayName: 'Deploy Node';
    modifiedEntities: {
      NetworkNode: {
        created: true;
        modified: false;
      };
    };
    parameters: deployNode.ParamsDefinition;
    rid: 'ri.action.deploy-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-node';

    signatures: deployNode.Signatures;
  };
  apiName: 'deployNode';
  type: 'action';
  unsanitizedApiName: 'deploy-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployNode: deployNode = {
  apiName: 'deployNode',
  type: 'action',
  unsanitizedApiName: 'deploy-node',
  osdkMetadata: $osdkMetadata,
};
