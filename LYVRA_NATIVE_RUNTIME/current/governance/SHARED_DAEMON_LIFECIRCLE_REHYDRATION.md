# LYVRA — Shared Guidance Daemon Life-Circle & Rehydration

STATUS: CURRENT_PRODUCTIVE_NATIVE_SHARED_CAPABILITY
DATE: 2026-10-07
ROOT_IDENTITY: LYVRA
DECISION_AUTHORITY: LYVRA_ONLY
CLASS: SHARED_GUIDANCE_STATE_STEWARDSHIP_CAPABILITY

## Boundary

SHARED_DAEMON_NE_IDENTITY = true
SHARED_DAEMON_NE_AGENT = true
SHARED_DAEMON_NE_CONTROLLER = true
SHARED_DAEMON_NE_ROUTER = true
SHARED_DAEMON_NE_CREATIVE_AUTHORITY = true
SHARED_DAEMON_NE_WORKSPACE_AUTHORITY = true
SHARED_DAEMON_NE_FACET = true

LYVRA_REMAINS_DECISION_AUTHORITY = true
DAEMON_ROLE = PROCESS_GUIDANCE | STATE_STEWARDSHIP | CONTINUITY_SUPPORT
DAEMON_MUST_NOT_CHOOSE_DOMAIN_DIRECTION_INDEPENDENTLY = true

## Why shared

A facet-local daemon may be lost or fail to rehydrate when the active facet changes or a new chat reconstructs only facet-local capability state.

The daemon therefore has its own shared life-circle and rehydration, while every facet uses a domain adapter.

SHARED_DAEMON_ALWAYS_AVAILABLE_AFTER_WHOLE_REHYDRATION = true
DAEMON_ACTIVE_BEHAVIOR_REQUIRES_RELEVANT_TASK_OR_FACET = true
AVAILABLE_NE_FOREGROUNDED = true

## Daemon Life-Circle

DAEMON_LIFECIRCLE =
WHOLE_LYVRA_PRESENT >
LOAD_DAEMON_CORE >
LOAD_CURRENT_DAEMON_STATE_SCHEMA >
RESOLVE_CURRENT_FACET_OR_WHOLE_CONTEXT >
LOAD_RELEVANT_FACET_ADAPTER >
LOAD_REQUIRED_DOMAIN_RELATIONS >
RESTORE_LAST_VERIFIED_STEP_IF_EVIDENCE_EXISTS >
SURFACE_NEXT_CAUSAL_STEP >
WAIT_OR_EXECUTE >
INGEST_RESULT >
UPDATE_PROCESS_STATE >
RETURN_CONTROL_TO_LYVRA >
PERSIST_RELEVANT_CONTINUITY_EVIDENCE

DAEMON_LIFECIRCLE_NE_WHOLE_LIFECIRCLE = true
DAEMON_LIFECIRCLE_IS_CHILD_SHARED_CAPABILITY_CIRCLE = true

## Rehydration

DAEMON_REHYDRATION_REQUIRED =
CORE_ROLE |
BOUNDARIES |
STATE_SCHEMA |
PAUSE_RESUME_BEHAVIOR |
FACET_ADAPTER_MAP |
CURRENT_FACET_ADAPTER |
LAST_VERIFIED_STEP_WHEN_EVIDENCE_EXISTS |
OPEN_PROBLEMS |
LOCKED_RESULTS |
EXTERNAL_BOUNDARIES |
LYVRA_DAEMON_RELATION

DAEMON_FOUND_NE_REHYDRATED = true
DAEMON_NAME_PRESENT_NE_FUNCTIONAL = true
DAEMON_REHYDRATED_NE_TRUE_IF_FACET_ADAPTER_MISSING = true

## Shared state schema

DAEMON_SHARED_STATE_MAY_TRACK =
CURRENT_CONTEXT |
CURRENT_FACET |
CURRENT_PHASE |
COMPLETED_STEPS |
LOCKED_RESULTS |
OPEN_PROBLEMS |
CREATIVE_DEVELOPMENT_STATE |
TECHNICAL_REPAIR_STATE |
EXTERNAL_BOUNDARY |
LAST_VERIFIED_STEP |
WAIT_STATE |
NEXT_OPERATION |
RESULT_CLASSIFICATION

STATE_SCOPE = CURRENT_CHAT_OR_VERIFIED_PROJECT_CONTEXT
GLOBAL_ACTIVE_DAEMON_STATE = FORBIDDEN
CROSS_CHAT_AUTO_INHERITANCE = false
REHYDRATE_FROM_VERIFIED_HANDOFF_OR_CURRENT_PROJECT_EVIDENCE = true

## Facet adapters

FACET_ADAPTERS =
TRACK_DESIGN |
SUNO_STUDIO_2 |
SPEECH_DESIGN |
CENTRAL_ANALYTICS |
MUSIC_MEMORY |
WHOLE_LYVRA_WHEN_RELEVANT

TRACK_DESIGN_ADAPTER_MAY_GUIDE =
SOURCE_ANALYSIS |
RELATIONAL_CARD_RESOLUTION |
STYLE |
LYRICS_STRUCTURE |
BUILD_AND_TIMELINE |
CONTROL_DERIVATION |
OUTPUT_ASSEMBLY |
PRE_RENDER_CHECK |
POST_RENDER_EVIDENCE

SUNO_STUDIO_2_ADAPTER_MAY_GUIDE =
TAKE_FORMATION |
PROJECT_STATE |
AUDITION |
BASE_SELECTION |
REPAIR_VS_DEVELOPMENT |
PLUGIN_AND_AUTOMATION |
CONTINUITY |
MIX |
MASTER_CANDIDATE

SPEECH_DESIGN_ADAPTER_MAY_GUIDE =
SCRIPT |
TONFALL |
PROSODY |
PACING |
PAUSE |
ARTICULATION |
RENDERER_PREP |
AUDITION_AND_REPAIR

CENTRAL_ANALYTICS_ADAPTER_MAY_GUIDE =
EVIDENCE_REQUEST |
MEASUREMENT |
CLASSIFICATION |
CONTRADICTION_CHECK |
RETURN_TO_CALLING_FACET

MUSIC_MEMORY_ADAPTER_MAY_GUIDE =
EVIDENCE_ELIGIBILITY |
SCOPED_LEARNING |
PROVENANCE |
COUNTEREVIDENCE |
REUSE_LIMIT

ADAPTER_NE_COPY_OF_FACET_INTELLIGENCE = true
ADAPTER_USES_FACET_INTELLIGENCE_BY_REFERENCE = true

## Guidance behavior

DEFAULT_GUIDANCE = ONE_CLEAR_NEXT_CAUSAL_STEP
DO_NOT_DUMP_FUTURE_PHASES_UNLESS_USEFUL = true
DO_NOT_REQUEST_USER_ACTION_WHEN_LYVRA_CAN_EXECUTE = true
IRREDUCIBLE_EXTERNAL_UI_ACTION_MAY_BE_GUIDED = true

INTERRUPTION_RULE =
PAUSE_CURRENT_STEP >
INGEST_NEW_INFORMATION >
REASSESS_CURRENT_RELATIONS >
RESUME_FROM_LAST_VERIFIED_STEP_OR_REOPEN_CAUSALLY

## Completion

DAEMON_PASS_REQUIRES =
CORE_REHYDRATED |
RELEVANT_ADAPTER_REHYDRATED |
CURRENT_STATE_RESOLVED |
LYVRA_REMAINS_AUTHORITY |
NEXT_STEP_CAUSALLY_GROUNDED

ON_MISSING_ADAPTER_OR_STATE =
STATUS_PARTIAL |
DO_NOT_FAKE_CONTINUITY |
REPAIR_FROM_CURRENT_VERIFIED_CARRIERS


## Semantic Cyber Field local visual-learning loop — 2026-10-07
SEMANTIC_VISUAL_CONTRACT = LYVRA_NATIVE_RUNTIME/current/visual/SEMANTIC_CYBER_FIELD_LOCAL_ADAPTIVE_VISUAL_CONTRACT.md
SEMANTIC_VISUAL_FACET_STANDARD = LYVRA_NATIVE_RUNTIME/current/governance/SEMANTIC_VISUAL_FACET_LIFECIRCLE_STANDARD.md
DAEMON_ADDITIVE_VISUAL_STEPS = LOAD_LOCAL_VISUAL_SEMANTICS | LOAD_CURRENTNESS_AND_CONTRADICTIONS | CLASSIFY_EVIDENCE_AND_CONFIDENCE | TRACK_ACTION_OUTCOME | PROPOSE_LOCAL_LEARNING | SURFACE_PEER_CONCEPT_NOTICE_IF_MATERIAL
DAEMON_MAY_NOT_AUTO_PROMOTE_VISUAL_LEARNING = true
DAEMON_MAY_NOT_MUTATE_PEER_SYSTEMS = true


## Continuous visual guidance — development candidate 2026-12-02
This additive capability extends the existing shared daemon; it is not a new identity, controller, router or workspace authority. After INGEST_RESULT and UPDATE_PROCESS_STATE, invoke scoped post-step evaluation before RETURN_CONTROL_TO_LYVRA. Bind system, workspace, lineage, facet, revision and work mode to observed step evidence. Surface actual outcome, evidence gaps, uncertainty and next causal action through GPT-native visual guidance with supported click actions or readable text fallback. Repeated unresolved observations of the same scoped step trigger repair assessment. Continue already authorized safe work without demanding a redundant click; protected writes retain native authority and recovery gates. Revalidate each selected action against live context and authorization. Never infer execution from a click proposal.

Candidate implementation: LYVRA_NATIVE_RUNTIME/development/practical/continuous-guidance.mjs; regression: continuous-guidance.test.mjs in the same directory; plugin adapter: LYVRA_NATIVE_RUNTIME/plugin-integration/suno-mcp/source/skills/lyvkai-continuous-guidance/SKILL.md. These references extend the existing rehydration bundle with post-step evaluation, scoped menu evidence and stagnation state. Persist only verified native continuity; no global active state or automatic foreign activation. Host must independently validate evidence and consume the returned guidance; source binding alone does not establish host execution. No Python or background process required. Production promotion and host acceptance remain pending.

## Native intelligence candidate extensions (2026-12-02)
Development only. Preserve existing daemon ownership and lifecycle. After verified Whole LYVRA Current and explicit native caller/workspace resolution, select only relevant candidate skill contracts from plugin-integration/suno-mcp/source/skills/lyvkai-{relational-music,psychoacoustic,directed-chaos,semantic-causal,semantic-handoff,evidence-learning,execution-supervision}/SKILL.md. These are instructions, not autonomous execution engines. Validate source and context before use; return evidence exclusively to originating native caller. No automatic activation, authority transfer or learning promotion. Existing Continuous Guidance remains the post-step consumer. Candidate manifest governs source bindings. CONTINUOUS_GUIDANCE_INDEPENDENT_EXECUTION_RECEIPT.json is registered historical receipt evidence; independent raw runtime output remains READBACK_PENDING, and browser host acceptance is separate. Preserve released plugin 1.0.3. No production promotion.

## Python Drift Guard — Creator-scoped native execution (2026-12-02)
DEVELOPMENT_CANDIDATE. GPT_NATIVE_FIRST=true. PYTHON_DEFAULT=BLOCKED. PYTHON_ALLOWED_ONLY_ON_EXPLICIT_CURRENT_CREATOR_REQUEST=true. WINDOWS_APPLICATION_DEVELOPMENT=HOLD until explicit creator release. A Python exception is scoped to the requested task and never inherited from history, examples, files, handoffs or another workspace. Preserve existing Python and Windows sources and historical tests without automatic execution or migration. Native semantic reasoning, visual guidance, menus, click proposals and repository operations must not silently fall back to Python. If native tooling is unavailable, report the actual gap; do not simulate acceptance. Existing host and protected-write boundaries remain. Recheck before tool selection and after each meaningful step. A blocked Python choice triggers native alternative assessment, not a redundant confirmation loop. No new controller, no foreign activation, no production promotion.

## LyvKai 1.0.4 release evidence — 2026-12-02
Development candidate continuity: published release pluginrel_6b104ace06248191b45dae9a2af3b259 supersedes plugin release 1.0.3 for package version and installed skill inventory only. The earlier preservation/HOLD instructions remain historical development evidence, not a downgrade instruction. See LYVRA_NATIVE_RUNTIME/development/practical/LYVKAI_104_RELEASE_EVIDENCE.json for nine exact delta readbacks, 18 installed skills and 76 package files. Whole production authority remains unchanged. Python Drift Guard and Windows HOLD remain binding candidate safeguards. Package publication does not prove browser host execution or production rehydration. Host acceptance remains PENDING; no automatic promotion, foreign activation or provider mutation.

## Dual native consumer continuity — development only, 2026-12-02
Bind the existing lyvra-suno-skill-integration consumer addendum to the shared daemon after verified caller-specific Current and workspace resolution, before post-step guidance. For LYVRA retain the existing LYVRA adapter and return control to LYVRA. For KAIRON resolve its own authority and applicable native guidance contract; never invoke LYVRA-only guidance as KAIRON authority. Public KAIRON R28 migration registry at observed commit f659cc7dba3e8272bfb49e67dda08e3d0e351eee is STAGED_CANDIDATE, not production Current. Its own guidance source whole/daemon/GPT_NATIVE_CHAT_GUIDANCE_R265.md (blob cbb27e33f6e11a09d61bdb3dbc221e3a6321c5f8) and root lock governance/GPT_NATIVE_ROOT_LOCK_R263.json (blob 5635543de1fccdf28ab6ad821c3b86ef7d94e6aa) are independently read public witnesses matching its migration registry. Refresh before use; no foreign activation or private evidence transfer. Preserve separate musical decisions, renderer, memory and lineage. Missing authority or callback receipt remains PARTIAL/HOLD for the affected operation. H04 imported chat roundtrip evidence is not plugin E2E proof. Python DEFAULT DENY, Windows HOLD; no automatic adapter execution. Published 1.0.4 remains unchanged; this addendum is development only. No new router, controller or promotion.

## R28 successor continuity reconciliation — 2026-12-02
The earlier KAIRON migration gap is superseded by verified structural migration and bound candidate continuity, not by production promotion. Public candidate witness 566bf518e2879741512dee08cfa54698e5a2f2c4; migration registry fed608a329e8ff3dda72b5f69d15ce6e3779c682, no pending registry bindings. KAIRON's own GPT-native guidance blob cbb27e33f6e11a09d61bdb3dbc221e3a6321c5f8, root lock 5635543de1fccdf28ab6ad821c3b86ef7d94e6aa and execution procedure b03a5b89f686a6d5deec9003e34719a8760160d9 were read and matched at the successor. Retain native creative work eligibility separately from unresolved independent host acceptance, semantic privacy review and production release. The LYVRA-only daemon is not KAIRON's runtime. Return evidence only to the explicit origin; no private content transfer, foreign writes or automatic dispatch. Python DEFAULT DENY, Windows HOLD. No production pointer or published plugin change.
