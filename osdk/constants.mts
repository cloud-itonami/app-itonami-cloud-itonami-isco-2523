export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2523" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-252-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitynetworkarchitecture" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2523" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Network Architecture" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 2523 (Computer Network Professionals) ontology modeling network infrastructure, governance workflows, and physical-AI measurement for community-scale network architecture." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-network-architecture-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "NetworkArchitecture": "entityId",
  "NetworkNode": "entityId",
  "GovernanceWorkflow": "entityId",
  "PhysicalAiMeasurement": "entityId",
  "IdentityRecord": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "deploy-node": {
    "objectType": "NetworkNode",
    "primaryKey": "entityId"
  },
  "initiate-governance": {
    "objectType": "GovernanceWorkflow",
    "primaryKey": "entityId"
  },
  "approve-decision": {
    "objectType": "GovernanceWorkflow",
    "primaryKey": "entityId"
  },
  "run-physics-probe": {
    "objectType": "PhysicalAiMeasurement",
    "primaryKey": "entityId"
  },
  "verify-identity": {
    "objectType": "IdentityRecord",
    "primaryKey": "entityId"
  },
  "commit-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
