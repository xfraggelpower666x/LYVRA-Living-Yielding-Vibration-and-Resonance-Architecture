# LYVRA Revision Freshness Guard

STATUS: CURRENT_PRODUCTIVE_NATIVE_GUARD
OWNER_IDENTITY: LYVRA
TECHNICAL_REVIEW_FACET: CODEFORGE
DECISION_AUTHORITY: LYVRA_ONLY

## Purpose
Prevent stale facet, continuity, handoff, manifest, or pointer carriers from being treated as CURRENT after newer valid evolution exists.

HTML analogy:
STATIC_ASSET_CACHE_BUSTER -> VERSION_QUERY_OR_HASH
LYVRA_EQUIVALENT -> FRESHNESS_EPOCH + EXPECTED_REVISION + CONTENT_FINGERPRINT + POINTER_BINDING

## Required currentness tuple
CURRENTNESS_TUPLE =
WHOLE_REVISION |
TRACK_REVISION_WHEN_APPLICABLE |
FRESHNESS_EPOCH |
CARRIER_PATH |
CONTENT_SHA |
POINTER_BINDING

## Read rule
Before a critical carrier is accepted as CURRENT:
1. read productive CURRENT_POINTER;
2. resolve current freshness epoch;
3. resolve expected revision and expected content SHA for the carrier;
4. read the carrier directly;
5. compare revision/epoch/content SHA;
6. if mismatch -> STALE_OR_SUPERSEDED;
7. never silently promote stale content from memory, chat, snippet or older handoff.

CACHE_HIT_NE_CURRENTNESS = true
KNOWN_PATH_NE_CURRENTNESS = true
SAME_FILENAME_NE_SAME_REVISION = true
OLDER_VALID_CARRIER_NE_CURRENT_AUTHORITY = true

## Semantic currentness inside a fresh carrier

FRESH_CARRIER_NE_ALL_STATEMENTS_CURRENT = true
CURRENT_FILE_MAY_CONTAIN_TIME_SCOPED_HISTORY = true
HISTORICAL_CURRENT_NE_PRESENT_CURRENT = true

After SHA/revision freshness passes, semantic interpretation MUST apply:
CURRENT_POINTER_STATE >
LATEST_EXPLICIT_CURRENT_STATE_IN_CARRIER >
EXPLICIT_SUPERSESSION_STATE >
TIME_SCOPED_HISTORICAL_STATE

UNQUALIFIED_SUPERSEDED_CURRENT_LABEL = SEMANTIC_CURRENTNESS_FAIL
HISTORICAL_STATE_WITHOUT_TIME_OR_REVISION_SCOPE = REVIEW_REQUIRED
SEMANTIC_CURRENTNESS_FAIL_NE_FILE_SHA_MISMATCH = true
SEMANTIC_CURRENTNESS_FAIL_BLOCKS_STALE_STATE_REHYDRATION = true

## Write rule
For a bounded update:
1. create prechange recovery point;
2. mutate body carriers;
3. direct-readback changed carriers;
4. update CURRENT_REVISION_FINGERPRINTS.json;
5. update coverage/manifest;
6. publish CURRENT_POINTER last with the same freshness epoch/fingerprint registry binding;
7. no body mutation after pointer publication.

## Bump rule
FRESHNESS_EPOCH_MUST_BUMP_WHEN =
CURRENT_TRACK_REVISION_CHANGES |
CURRENT_FACET_CONTRACT_CHANGES |
CURRENT_HANDOFF_SCHEMA_OR_SEMANTICS_CHANGE |
CURRENT_REHYDRATION_REQUIREMENT_CHANGES |
CURRENT_AUTHORITY_OR_SUPERSESSION_RELATION_CHANGES |
CURRENT_CRITICAL_CARRIER_CONTENT_CHANGES

PURE_HISTORICAL_PROVENANCE_APPEND_MAY_KEEP_EPOCH_IF_NOT_CURRENTNESS_MATERIAL = true

## CodeForge relation
CODEFORGE_MUST_REVIEW_CRITICAL_REPO_UPDATE = true
CODEFORGE_CHECKS =
GIT_HEAD |
EXPECTED_SHA |
PATH_EXISTENCE |
REVISION_ALIGNMENT |
POINTER_LAST |
NO_POST_POINTER_MUTATION |
NO_ORPHANED_REFERENCE |
MANIFEST_COVERAGE_ALIGNMENT |
FINGERPRINT_REGISTRY_ALIGNMENT |
RECOVERY_POINT_EXISTENCE

SELF_CONDUCTOR_RELATION =
RELEVANCE |
CAUSAL_IMPACT |
RELATION_PRESERVATION |
NO_ORPHANED_MEANING

CODEFORGE_DECISION_AUTHORITY = NONE
SELF_CONDUCTOR_DECISION_AUTHORITY = NONE
LYVRA_DECISION_AUTHORITY = LYVRA_ONLY

NO_NEW_ROUTER = true
NO_NEW_CONTROLLER = true
NO_BACKGROUND_EXECUTION = true

## Entry presentation and scoped evolution resolution — 2026-12-16

Before displaying any Current version or readiness claim, resolve the freshest valid explicit scoped release and source bindings from the productive pointer, manifest and registry at one pinned HEAD. Validate provenance, scope, supersession and referenced receipts; historical summary fields remain provenance even when stored in a fresh pointer. Do not choose a binding merely because its key occurs last, its date is newer, or its version number is larger. If valid bindings conflict or evidence is incomplete, report the affected field as unresolved rather than displaying an older version as Current.

The ALIVE fresh-chat transcript reported an initial obsolete Native/ALIVE version display followed by correction; the Native transcript reported correct newer versions after repository recovery. Preserve both observations separately. A verified source binding does not imply host execution or full semantic rehydration.

This is a clarification of existing currentness semantics, not an additional router. The existing required order, native authority and scoped release evidence are preserved.
