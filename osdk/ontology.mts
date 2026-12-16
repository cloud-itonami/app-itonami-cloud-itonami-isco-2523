import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objNetworkArchitecture = defineObject({
  apiName: "NetworkArchitecture",
  displayName: "Network Architecture",
  pluralDisplayName: "Network Architectures",
  description: "A community-scale network topology or design artifact governed by the ISCO-08 2523 blueprint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topologyType: str(),
    coverageRadiusMeters: dbl(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkNode = defineObject({
  apiName: "NetworkNode",
  displayName: "Network Node",
  pluralDisplayName: "Network Nodes",
  description: "An individual node (router, switch, access point) within a community network architecture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeRole: str(),
    signalStrengthDbm: dbl(),
    isOnline: bool(),
    deployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceWorkflow = defineObject({
  apiName: "GovernanceWorkflow",
  displayName: "Governance Workflow",
  pluralDisplayName: "Governance Workflows",
  description: "A langgraph StateGraph workflow (intake → advise → govern → decide → commit/hold) for network architecture decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currentStage: str(),
    requiresApproval: bool(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalAiMeasurement = defineObject({
  apiName: "PhysicalAiMeasurement",
  displayName: "Physical AI Measurement",
  pluralDisplayName: "Physical AI Measurements",
  description: "A measurement probe result from the physical-AI bot running physics.edn on kotoba.robotics.process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    probeMap: str(),
    measurementScore: dbl(),
    isPassing: bool(),
    measuredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityRecord = defineObject({
  apiName: "IdentityRecord",
  displayName: "Identity Record",
  pluralDisplayName: "Identity Records",
  description: "An identity artifact used in the network architecture governance and authentication pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    identityType: str(),
    trustLevel: int(),
    isVerified: bool(),
    issuedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording governance decisions and network changes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    isImmutable: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsNode = defineLink({
  apiName: "containsNode",
  one: {
    object: objNetworkArchitecture,
    metadata: {
      apiName: "nodes",
      displayName: "nodes",
      pluralDisplayName: "nodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetworkNode,
    metadata: {
      apiName: "architecture",
      displayName: "architecture",
      pluralDisplayName: "architecture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernsWorkflow = defineLink({
  apiName: "governsWorkflow",
  one: {
    object: objNetworkArchitecture,
    metadata: {
      apiName: "workflows",
      displayName: "workflows",
      pluralDisplayName: "workflows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceWorkflow,
    metadata: {
      apiName: "architecture",
      displayName: "architecture",
      pluralDisplayName: "architecture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesMeasurement = defineLink({
  apiName: "producesMeasurement",
  one: {
    object: objNetworkNode,
    metadata: {
      apiName: "measurements",
      displayName: "measurements",
      pluralDisplayName: "measurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicalAiMeasurement,
    metadata: {
      apiName: "node",
      displayName: "node",
      pluralDisplayName: "node",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthenticatesIdentity = defineLink({
  apiName: "authenticatesIdentity",
  one: {
    object: objNetworkNode,
    metadata: {
      apiName: "identities",
      displayName: "identities",
      pluralDisplayName: "identities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityRecord,
    metadata: {
      apiName: "node",
      displayName: "node",
      pluralDisplayName: "node",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordsAudit = defineLink({
  apiName: "recordsAudit",
  one: {
    object: objGovernanceWorkflow,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "workflow",
      displayName: "workflow",
      pluralDisplayName: "workflow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDeployNode = defineCreateObjectAction({
  objectType: objNetworkNode,
  apiName: "deploy-node",
  displayName: "Deploy Node",
  description: "Deploy a new network node into the community architecture and register it with the governance workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeRole: reqStr(),
    signalStrengthDbm: reqDbl(),
    isOnline: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateGovernance = defineCreateObjectAction({
  objectType: objGovernanceWorkflow,
  apiName: "initiate-governance",
  displayName: "Initiate Governance",
  description: "Start a new governance workflow for a network architecture change request, entering the intake stage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentStage: reqStr(),
    requiresApproval: reqBool(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveDecision = defineCreateObjectAction({
  objectType: objGovernanceWorkflow,
  apiName: "approve-decision",
  displayName: "Approve Decision",
  description: "Human-approval interrupt action to approve a pending decision in the governance workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentStage: reqStr(),
    requiresApproval: reqBool(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunPhysicsProbe = defineCreateObjectAction({
  objectType: objPhysicalAiMeasurement,
  apiName: "run-physics-probe",
  displayName: "Run Physics Probe",
  description: "Execute the physics.edn measurement probe on kotoba.robotics.process for a network node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    probeMap: reqStr(),
    measurementScore: reqDbl(),
    isPassing: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyIdentity = defineCreateObjectAction({
  objectType: objIdentityRecord,
  apiName: "verify-identity",
  displayName: "Verify Identity",
  description: "Verify and elevate the trust level of an identity record used in network authentication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    identityType: reqStr(),
    trustLevel: reqInt(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "commit-audit-entry",
  displayName: "Commit Audit Entry",
  description: "Commit an immutable audit ledger entry recording a governance decision or network change.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    isImmutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
