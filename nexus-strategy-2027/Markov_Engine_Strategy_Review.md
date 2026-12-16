# Game engine review for the company strategy discussion

Reviewed 15 December 2026. Read-only repository and production API investigation. No game settings, payouts, production records or repository files were changed.

## Evidence and scope

Repository: `/Users/ibrahimsarafadeen/code/work/game-engine`, HEAD `63218cbc70a29ef752fe9e63329519f1c5d94271`. Existing modifications to three duel documentation files were left untouched. The working tree is not a verified copy of the production deployment.

Production reads: 14 apps × experiences, leaderboards, power-ups and resource configuration (56 responses), eight active-board reward-rule responses, and one app-settings response (engagement fields retained). All 65 reads succeeded; configuration lists had no additional pages. Raw source evidence is in `source/engine-configuration/`. The configuration matrix covers all 14 records, including inactive campaign/test records.

Treat three kinds of evidence separately: functionality implemented in the local code; settings returned by production now; and observed historical behaviour. Current settings do not reconstruct every historical cycle's terms, prove client adoption, or establish an intervention's effect on retention.

Ultimate Challenge is absent from this production tenant. Its separate Unity backend, TestFlight build and environment work have not been audited here. Its status remains the user's supplied status; absence is not a release-status inference.

## 1. How play becomes a leaderboard score

The runtime checks experience availability, player/app ownership, configured restrictions and entry resources. It creates a server-owned session configuration and question snapshot. Submitted answers are validated against the session; server-side mechanics calculate scoring, failure, progression and multiplier outcomes. Submission/results are persisted, then jobs post leaderboard scores and finalize engagement work.

Scoring supports position-specific question points, correct/wrong values, optional speed and perfect bonuses, question power-ups and session multipliers. A power-up inventory balance is validated and consumed. A purchased question score modifier is not identical to a session multiplier: Double Points can multiply the selected question's score, whereas a session multiplier applies to the resulting session score.

The leaderboard implementation supports cumulative, highest-session and latest-session score strategies. All active leaderboard templates returned for the active commercial apps use cumulative scoring at the time of this review. Do not mistake engine flexibility for live deployment of those alternatives.

Sources: EngineRunner; ScoringMechanic; MultiplierMechanic; ProcessBatchSubmissionAction; PostSessionLeaderboardJob; PostLeaderboardEntryAction; LeaderboardOrdering. Tests inspected include scoring-strategy and duel snapshot cases; tests were not executed and this is not a production certification.

## 2. What purchasing can change

### 2CanPlay

- Standard trivia is resource-entry, currently capped at 50 plays per one-day restriction window.
- The standard experience fails at one wrong answer and has a ten-second question time limit.
- The ten position-point values are 10, 10, 10, 10, 20, 20, 20, 30, 30 and 30: 190 base points for an entirely correct, unmodified standard round under the inspected rules.
- Starting resource balance is seven. Lives are purchasable; gameplay_config has no explicit max_balance in the returned resource configuration. A storage balance cap, where configured, is different from a competitive attempt limit.
- Double Points is active and purchasable, with value 2 and score_modifier effect type. Fifty-Fifty, Skip, Time Freeze and category reroll are also purchasable.
- All four active boards use cumulative scoring. Board audiences differ by network, not by a simple VAS/regular flag.

Inference: money can provide resources for more eligible play, up to the configured cap, and can purchase a legitimate score modifier. Time, skill, play frequency and spending can therefore all affect cumulative ranking. This does not quantify their relative influence or demonstrate that a specific winner cheated.

Illustration, not observed user behaviour: the weekly reward-rule minimum is 35,000 points. At 190 points per entirely correct, unmodified standard round, reaching that minimum takes at least 185 such rounds. That is a substantial repeat-play requirement; purchasing power-ups changes the arithmetic. Reaching it does not guarantee a winning rank. This calculation assumes the current standard position points, no score modifiers, no additional eligible score sources and unchanged terms; it is not a historical cycle reconstruction.

### Fifty-Fifty

- Its active Nigerian weekly board uses cumulative scoring.
- The app resource is purchasable, but the currently returned Fifty-Fifty power-up is not purchasable. It is also granted through configured correct-answer streaks.
- Its experiences differ: country/zone selection, seen-question continuation, Civic Quest, differing play restrictions and question limits. Do not apply one generic daily-attempt figure to all modes.
- The current country-zone rules can limit questions per zone; a separate quick mode has an explicit daily play cap. These are already relevant balancing mechanisms.

Inference: the specific claim that Fifty-Fifty ranking is dominated by bought power-ups is not supported by its current catalogue. More play through resources and the cumulative structure remain separate questions. Historic settings and actual client flows may differ.

### Treasure Hunt

- Resource-entry standard experience; 50 plays in a one-day window; starting resource balance three; resource purchases enabled.
- An active cumulative weekly leaderboard exists, but its reward-rules endpoint returned no rules.
- No app power-ups were returned.

The team's proposed power-up system is therefore an addition to the retrieved production configuration, not an existing system we should assume only needs polishing. No returned leaderboard reward rules means no rules in that endpoint, not proof that no reward or commercial arrangement exists elsewhere.

### Other portfolio examples

Spin n Win and Football Mania also have purchasable Double Points and cumulative leaderboards. Wheel of Fortune offers session-multiplier purchases in its experience configuration. Their economic and fairness effects should be assessed by mode. See the complete CSV matrix for all app records.

## 3. Leaderboard visibility, eligibility and payment are different

The code separates minimum entry score, audience/entry eligibility, rank, reward-rule minimum score and finance payout processing.

Current configured examples:

| Board | Minimum score to enter board | Minimum score in returned reward rules | Reward-rule ranks |
|---|---:|---:|---|
| 2CanPlay weekly | 10 | 35,000 | 1–10 |
| 2CanPlay MTN daily | 10 | 2,000 | 1–10 |
| Fifty-Fifty Nigerian weekly | 3 | 25,000 | 1–10 |
| Spin n Win weekly | 10 | 35,000 | 1–10 |

These are current templates. The repository freezes terms and reward rules in cycle snapshots, and supports controlled amendments. A specific past or active cycle must be read before applying these thresholds to its winners. Reward quantity is not interpreted as a naira amount without the monetary reward payload.

A player can appear on a board, and even be highly ranked, without satisfying its reward threshold. An accurate product experience should explain both conditions. A visible top-ten position alone is not an unconditional prize entitlement.

The code already supports country/network audiences and registration-age or progression-level eligibility. The current 2CanPlay MTN daily template has a registration-age restriction below 68 days. A generic recommendation to invent newcomer segmentation from scratch would overlook this foundation. Enrollment-based gating still needs evaluation against migration/import behaviour.

Sources: LeaderboardAudienceEligibility; LeaderboardScopeEligibility; PostLeaderboardEntryAction; LeaderboardCycleSnapshotBuilder; FinalizeLeaderboardCycleAction; PrepareLeaderboardPayoutBatchAction; approval/reservation actions; saved board and reward-rule responses.

## 4. Cheating reports require different evidence

The engine has server-side scoring, ownership checks, frozen question snapshots, inventory consumption, deadline checks and idempotent posting. Those protections do not by themselves prove that a human answered unaided.

SessionAnswerIntegrityVerifier specifically compares final submitted choices with the first answer-validation records when answer disclosure is enabled. It records differences and can enforce an allowance and points forfeiture. The local documentation states enforcement is per experience and disabled by default. The production experience responses retrieved here omit the enforcement fields, so their production values remain unverified; omission is not evidence of false or true.

An answer mismatch is not an AI detection. External AI assistance could produce a correct first answer with no discrepancy. Conversely, a discrepancy needs investigation before attributing intent; client behaviour must be considered.

November regular-player aggregate audit signals already available:

| Product | Sessions with answer mismatches | Players with mismatches | Regular sessions |
|---|---:|---:|---:|
| 2CanPlay | 2,627 | 8 | 27,133 |
| Spin n Win | 3,098 | 17 | 19,437 |
| Fifty-Fifty | 486 | 4 | 4,578 |
| Football Mania | 7,424 | 13 | 30,175 |

These are priority investigation signals, not counts of AI-assisted sessions or confirmed cheats. No player identities are included in the strategy materials.

The repository also has leaderboard score attribution and contribution endpoints: sessions, points, power-up usage, multipliers, daily activity and resource consumption can be examined for a selected ranking. This is a more grounded next investigation than proposing a new fraud dashboard without checking existing capabilities.

Sources: ValidateSessionAnswerAction; SessionAnswerIntegrityVerifier; SessionSubmissionBatchTimer; SessionSubmissionBatchValidator; SessionSubmissionPowerupApplicator; docs/SESSION_ANSWER_INTEGRITY.md; GetLeaderboardScoreAnalyticsQuery; LeaderboardScoreGameplayInsights.

## 5. Fair-condition duels already have a foundation

DuelPackSnapshotBuilder creates a common question pack and configured question count, category, difficulty and timing. It sets powerup.enabled to false and removes session multipliers, ordinary progression, ordinary leaderboard mechanics and question context from the duel snapshot. Multiplayer results use authoritative session scores and completion duration. The inspected duel tests explicitly check the disabled power-ups and absent multiplier.

This is existing code for a competition format that differs from the ordinary cumulative prize boards. Generic contests retain more of the selected experience mechanics, so their fairness rules cannot simply be assumed identical to dedicated duels. Disabling power-ups in one path is not proof every possible client submission path has been independently certified.

Crucial production distinction: allow_player_duels is false in every app returned by /app/apps, including Fifty-Fifty. The roadmap's description of a built 1v1 interface must therefore be represented as implemented work requiring release/configuration reconciliation, not independently verified public availability through this production gate.

There is also a readiness check: Fifty-Fifty and its international sibling return duel experience references that do not match an experience in their respective retrieved lists. The gate is disabled, so this is a configuration dependency to resolve and test before any rollout, not an observed player-facing incident.

Do not enable gates during analysis. Confirm app/client/backend version compatibility, eligible experience linkage and QA evidence before turning implementation into a launch commitment.

## 6. Retention infrastructure versus player-facing experiences

The engine has progression, replayable challenge cycles, session/XP/point requirements, rewards, streak tracking and journeys. Those are reusable infrastructure. A Journey screen, map, passport, reward-calendar interface, content production and campaign distribution remain distinct work.

Current app streak settings: enabled for 2CanPlay, Football Mania and Cash Rush; disabled for Fifty-Fifty, Spin n Win and Treasure Hunt. A daily reward programme is not established merely by an enabled streak counter. A technical flow Journey is not automatically the player's visual My Journey screen proposed in the roadmaps.

This changes the planning question from 'build all engagement systems' to 'which existing capabilities can support the specific regular-player experience we want, and what frontend, content, configuration and operational work remains?'

## 7. Correct interpretation of the engagement metrics

ProcessBatchSubmissionAction writes completed when the game is passed and failed when its game failure rules are met. Thus completed_sessions / started sessions is not a pure technical completion or app reliability metric. Failed can be a legitimate resolved loss with a stored result. The posting job can process a stored result without requiring a passed status, subject to ordinary leaderboard eligibility.

For strategy reporting, separate gameplay pass/loss, submitted/resulted runs, abandoned runs, expired runs and actual service errors. A low completed-status rate alone does not prove churn, poor infrastructure or failed recording. Differences in game failure rules also make naive cross-product completion rankings misleading.

The earlier evidence brief is amended with this clarification. Existing recorded counts remain valid as status counts; their interpretation changes.

## 8. Implications for the strategy conversation

Established: current cumulative boards allow legitimate differences in play frequency and, in some apps, purchasable scoring assistance. Some fairness alternatives and engagement infrastructure already exist. Implemented duels are not enabled on the retrieved production app settings. Ranking and cash qualification have different thresholds. Integrity signals exist but do not identify AI use.

Not yet established: how much spending changes winning probability; the concentration of unique winners over successive cycles; whether losing, failing to qualify or suspected cheating causes churn; the financial result of alternative competition rules; external AI prevalence; or the usability of new modes in released clients.

The next evidence-led discussion should compare the present prize economy with a bounded alternative using existing capabilities. Before committing to changing monetization, examine repeated winners, qualifying-player share, contribution by regular-player payer cohort, and return behaviour after an unsuccessful competition. These are investigation proposals, not agreed company targets or evidence of an experiment already run.

For SaaS, the platform/tenant/app/player hierarchy, reusable mechanics, catalogues, reporting and ledger are substantive foundations. They do not establish external customer demand, self-service onboarding quality, service-level commitments or sustainable support economics. SaaS evaluation should build on this actual foundation rather than budget an entirely new engine.

For Amani/The Haven, this game-engine audit does not establish teletherapy requirements or architecture. Its technical and commercial assessment remains a separate workstream.
