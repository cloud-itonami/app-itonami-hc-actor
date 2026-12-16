export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hc-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hc-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hcactormurakumo" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHcActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Murakumo Actor Planning Boundary" as const;
export const ONTOLOGY_SUMMARY = "Pure-functional planning boundary ontology for the hc.murakumo actor, governing effect descriptions, DID identity, contract validation, and storage profiles without any execution or network side-effec" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hcActorMurakumoToRepositoryAnchor",
    "fromObject": "ActorManifest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hcActorMurakumoToCanonicalParent",
    "fromObject": "ActorManifest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/hc-actor-murakumo-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorManifest": "entityId",
  "DidDocument": "entityId",
  "EffectDescription": "entityId",
  "ContractTestSuite": "entityId",
  "MurakumoPlan": "entityId",
  "StorageProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-murakumo-plan": {
    "objectType": "MurakumoPlan",
    "primaryKey": "entityId"
  },
  "publish-did-document": {
    "objectType": "DidDocument",
    "primaryKey": "entityId"
  },
  "revise-actor-manifest": {
    "objectType": "ActorManifest",
    "primaryKey": "entityId"
  },
  "update-storage-profile": {
    "objectType": "StorageProfile",
    "primaryKey": "entityId"
  },
  "validate-contract-suite": {
    "objectType": "ContractTestSuite",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
