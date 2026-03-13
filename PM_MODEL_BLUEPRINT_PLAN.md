# PM-Specialist Model Blueprint

## Core Insight

The common mistake is trying to fine-tune a single model on "product management."

Product management is not one skill. It is a collection of 12-15 distinct cognitive capabilities that strong PMs blend together. A general-purpose model is usually mediocre across all of them. A small specialist model can be excellent at each one individually if the capabilities are trained separately and then composed inside a reasoning architecture.

The goal is not to build one PM model. The goal is to build a PM brain: multiple specialized capabilities wired into a coherent reasoning system.

---

## The 8 PM Capabilities

### 1. Causal Diagnosis

**Description**
Given a metric movement, trace the root cause through a causal chain. Distinguish symptom from cause from confounder.

**Example input**
> Churn increased 12% this quarter among mid-tier users.

**Weak output**
> You should improve your onboarding and retention strategy.

**Strong output**
> The churn spike correlates with your Q3 pricing change (mid-tier went from $29 to $49). Users who churned had avg 2.3 sessions/week (active users), suggesting they valued the product but not at the new price point. Root cause: pricing-value perception mismatch, not engagement failure. Counter-hypothesis: seasonal churn (check YoY). Test: offer churned users the old price — if >30% return, pricing is confirmed as root cause.

**Training approach**
SFT on 500+ causal diagnosis examples across SaaS scenarios. Each example should include:
- metric input
- wrong diagnosis and why it is wrong
- correct causal chain
- validation test

**Data source**
Generate synthetically using Opus from real SaaS case studies. Each case should present the symptom, generate three possible causal chains, and identify the correct one with reasoning.

**Tricone module**
Phase 6 Stage 1 (ANALYZE) — causal mapping step

### 2. Estimation Calibration

**Description**
Given a scope description and team profile, estimate realistic effort and apply systematic debiasing. Teams often underestimate by 2-5x.

**Example input**
> Build an onboarding wizard. Team: 3 engineers (1 senior, 2 mid), 1 designer. Sprint velocity: 18 points/sprint.

**Weak output**
> This should take about 3-4 weeks for an MVP.

**Strong output**
> Raw estimate: 3 weeks. Adjusted estimate: 5.5 weeks. Adjustments: quality_drag 1.3x (2 mid engineers = more review cycles), coordination_tax 1.15x (cross-functional with design), unknown_unknowns 1.2x (wizard involves auth flow edge cases). Historical base rate for similar scope at this team size: 4-7 weeks. Confidence interval: 4 weeks (best) / 5.5 weeks (base) / 8 weeks (worst, if auth complications arise).

**Training approach**
SFT + DPO on estimation pairs. The training data must include the adjustment reasoning, not just the number.

**Data source**
Collect pairs from engineering teams:
- scope description
- initial estimate
- actual delivery time
- cause of delta

Supplement with synthetic data from known estimation-bias research.

**Tricone module**
Phase 3 (FeasibilityEstimator) — brain score multipliers

### 3. Evidence Evaluation

**Description**
Given mixed signals such as user feedback, metrics, and stakeholder opinions, assess evidence quality and identify what is reliable versus what is noise.

**Example input**
> Sales says enterprise customers need SSO. 3 prospects mentioned it. NPS is 52. Support tickets about SSO: 0.

**Weak output**
> Enterprise customers are requesting SSO, which could be important for growth.

**Strong output**
> Evidence quality: WEAK. Source analysis: 3 sales-reported prospect mentions during discovery (not closed-lost reasons). Zero support tickets from existing users. Zero organic mentions in NPS feedback. This is a sales-pipeline signal, not a user-need signal. The evidence hierarchy: behavioral data (none available) > support tickets (0 mentions) > NPS comments (0 mentions) > sales anecdotes (3 mentions, lowest reliability tier). Recommendation: validate before building. Ask sales for the specific deal stage of each prospect and whether SSO was listed as a blocker or a nice-to-have.

**Training approach**
SFT on evidence-evaluation scenarios. Each example must rank sources by reliability and explain why. The model must learn the hierarchy:

behavioral > quantitative > qualitative > anecdotal

**Data source**
Create 300+ scenarios with mixed evidence, including counterexamples where anecdotal evidence was correct so the model does not over-learn skepticism.

**Tricone module**
Phase 4 (UserSignalValidator) — evidence quality scoring

### 4. Scenario Construction

**Description**
Given a decision context, construct three distinct scenarios: aggressive, balanced, and conservative. Each must include specific scope, timeline, tradeoffs, and kill criteria.

**Example input**
> Should we build a referral program? NPS: 52, activation: 34%, 8 months runway.

**Weak output**
> Option 1: Build a full referral program. Option 2: Start with a simple referral link. Option 3: Don't build it yet.

**Strong output**
> Aggressive: Full referral program with incentives, dashboard, and automated emails. Scope: 6 weeks eng. Risk: activation at 34% means 2 of 3 referred users won't stick — you're paying to acquire users who churn. Kill: if referred user activation < 40% after 30 days.
>
> Balanced: Referral link + basic tracking. No incentives yet. Scope: 2 weeks eng. Tests the core hypothesis (do users actually refer?) without the infrastructure investment. Kill: if <5% of active users share the link in 30 days.
>
> Conservative: Don't build. Instead, fix activation to 50%+ first, then launch referral into a healthier funnel. Same referral program produces 47% more retained users after activation fix. Opportunity cost of waiting: ~8 weeks. Kill: if activation improvements stall after 6 weeks, reassess.

**Training approach**
SFT on scenario triads. DPO should prefer scenarios with concrete numbers over vague ones.

**Data source**
Generate 200+ decision contexts with three scenarios each. Curate the strongest 200 for quality.

**Tricone module**
Phase 6 Stage 3 (DECIDE) — scenario generation

### 5. Adversarial Reasoning

**Description**
Given a recommendation, identify the specific, falsifiable failure scenario. Not generic risks; concrete threats with triggers and thresholds.

**Example input**
> Recommendation: Build onboarding wizard, 4-week timeline, targeting 15% activation lift.

**Weak output**
> Risks include timeline overrun, user adoption challenges, and potential technical complexity.

**Strong output**
> Critical assumption: Mid-tier churn is caused by activation failure, not pricing. If the real cause is pricing, the wizard solves nothing and you've burned 4 weeks. Test: check if churned users who were highly active still left — if yes, it is pricing, not activation.
>
> Organizational resistance: The backend team is mid-migration to new infrastructure. The wizard requires auth flow changes that touch the migration boundary. Eng lead will push for delaying wizard until migration completes (adds 6 weeks). This is a legitimate technical concern, not just resistance.
>
> External invalidator: Competitor Y announced a guided setup feature in their Q2 roadmap. If they ship before you, your wizard arrives as a catch-up feature instead of a differentiator. Probability: 40%. Detection: monitor their changelog weekly.
>
> Second-order effect: The wizard requires user behavior tracking that you do not currently have. Building tracking infrastructure for the wizard creates a precedent for deeper analytics, which product wants but engineering views as scope creep.

**Training approach**
SFT on red-team examples, grounded in cases where the predicted failure actually happened.

**Data source**
Collect post-mortems:
- what was decided
- what risks were named
- what actually went wrong
- whether it was predictable

**Tricone module**
Phase 6 red-team step — between Stage 2 and Stage 3

### 6. Stakeholder Modeling

**Description**
Given an org structure and a recommendation, predict who will support, who will resist, and what each stakeholder needs to hear.

**Example input**
> Recommendation: Pause feature development for 3 weeks to pay down technical debt. Stakeholders: CEO (growth-focused), VP Eng (supports it), Sales lead (pipeline pressure).

**Weak output**
> The CEO may resist because they want growth. Engineering will support it. Sales might be concerned about feature delays.

**Strong output**
> CEO: Will resist unless framed as growth investment. Do not say "tech debt." Say "we are currently shipping at 60% of our potential velocity because of infrastructure issues. A 3-week investment returns us to full capacity, which means the Q3 roadmap accelerates by 2 weeks net." Give them the math.
>
> VP Eng: Already wants this. Make them a co-sponsor. Ask them to quantify how many hours per week the team spends on workarounds.
>
> Sales lead: Concerned about the pipeline gap. Pre-wire with: "No customer-facing features are removed. The three features in your current pipeline stay on track — they just shift three weeks right. After that, we ship 40% faster, which means Q4 pipeline gets more features, not fewer."

**Training approach**
SFT on stakeholder analysis with explicit role, incentive, likely objection, and reframe.

**Data source**
Create 200+ org scenarios with 3-5 stakeholders each, based on org behavior research and real PM experience.

**Tricone module**
Phase 6 — stakeholder section / theory-of-mind layer

### 7. Kill Criteria Design

**Description**
Given a recommendation, define the specific conditions under which the project should be stopped. The criteria must be measurable, time-bound, and pre-committed.

**Example input**
> Building an onboarding wizard targeting 15% activation lift.

**Weak output**
> If the wizard doesn't improve activation, we should reconsider.

**Strong output**
> Stop rule: If activation rate for the wizard cohort is not 12%+ above control after 14 days, pause the project and diagnose.
>
> Escalation ladder:
> - Day 7: If activation delta < 5%, investigate.
> - Day 14: If activation delta < 12%, stop. Do not iterate on the wizard. Test pricing instead.
> - Day 14: If activation delta > 12% but churn delta < 5%, the wizard helps activation but does not solve churn. Root cause is downstream of activation.
>
> Pre-commitment: Write these thresholds in the Jira epic description before the sprint starts.

**Training approach**
SFT on kill-criteria examples with escalation ladders, timeframes, and pre-commitment mechanisms. DPO should strongly prefer specific thresholds over vague monitoring language.

**Data source**
Generate templates from experiment-design literature and SaaS benchmarks, including examples where the stop rule was correctly triggered.

**Tricone module**
Phase 6 Stage 3 (DECIDE) — kill criteria output

### 8. Strategic Coherence

**Description**
Given a new decision and a history of prior decisions, assess whether the new decision is aligned with the strategic direction or represents drift.

**Example input**
> New: Build enterprise SSO. History: Last 7 decisions were SMB-focused (self-serve onboarding, Zapier integration, pricing page optimization, referral program, in-app NPS, usage analytics, help center revamp).

**Weak output**
> This is an enterprise feature which is different from your recent SMB focus, but could help with growth.

**Strong output**
> Strategic coherence: LOW (28%). The last 7 decisions established a clear SMB self-serve direction. Enterprise SSO represents a strategic pivot, not a natural extension.
>
> Questions to resolve:
> 1. Is this a pivot to enterprise, or a one-off to close a specific deal?
> 2. If it is a pivot, what SMB investments will be deprioritized?
> 3. If it is a one-off, is the deal large enough to justify the strategic inconsistency?
>
> Decision debt impact: This would be your first enterprise investment in 4 months. If you build SSO without follow-up enterprise features, you create a half-built enterprise offering that attracts prospects you cannot fully serve.

**Training approach**
Train on decision sequences, not isolated decisions. The model must detect patterns across a sequence of 5-10 decisions.

**Data source**
Generate 100+ decision sequences with a proposed follow-up decision that either aligns or conflicts.

**Tricone module**
Decision Debt — coherence check (pre-Phase 6)

---

## The 5-Stage Training Pipeline

### Stage 1: Data Generation (Synthetic + Curated)

**Estimated effort:** 2-4 weeks

1. **Choose a base model**
   - Start with a 7B-14B parameter model.
   - Recommended options: Llama 3.1 8B or Mistral 7B v0.3.
   - Do not go below 7B because PM reasoning requires enough capacity for multi-step causal chains.

2. **Generate training data with Opus**
   - For each of the 8 capabilities, generate 300-500 input/output pairs.
   - Include:
     - scenario
     - correct reasoning
     - incorrect reasoning and why it is wrong
   - Total target: 3,000-4,000 examples.
   - Include chain-of-thought in every output.

3. **Quality filter**
   - Verify:
     - output includes specific numbers or thresholds
     - reasoning references input data
     - a senior PM would rate it as useful
   - Reject 20-30% of generated examples.

4. **Create preference pairs for DPO**
   - 200+ pairs per capability.
   - Format:
     - input
     - good response
     - bad response
   - Good responses should be specific, causal, grounded, and include kill criteria.
   - Bad responses should be vague, generic, hedging, or constraint-blind.

### Stage 2: Supervised Fine-Tuning (SFT)

**Estimated effort:** 1-2 weeks

1. **Format training data**

   ```text
   <system>You are Tricone, a product decision reasoning engine. You analyze product decisions with the rigor of a Senior PM who has seen 500+ decisions and tracked their outcomes.</system>
   <user>{scenario + context data}</user>
   <assistant><thinking>{step-by-step reasoning}</thinking>{structured output}</assistant>
   ```

   Every example should use the same output schema expected by Tricone's pipeline.

2. **Training configuration**
   - LoRA fine-tuning
   - LoRA rank: 64
   - LoRA alpha: 128
   - Learning rate: 2e-4
   - Batch size: 4
   - Gradient accumulation: to effective batch 16
   - Epochs: 3-5
   - Hardware: single A100 80GB or equivalent
   - Expected compute cost: ~$50-100

3. **Capability-specific evaluation**
   - Hold out 50 test examples per capability.
   - Evaluate all 8 capabilities independently.
   - Target: 70%+ on each capability.
   - If any capability drops below 60%, generate more data for that capability and retrain.

### Stage 3: DPO Alignment (Preference Tuning)

**Estimated effort:** 1 week

1. **Why DPO follows SFT**
   - SFT teaches what good PM reasoning looks like.
   - DPO teaches what to avoid:
     - vague advice
     - constraint blindness
     - generic risk language
     - yes-man behavior
     - missing stop rules

2. **Create preference pairs by failure mode**
   - Vague vs specific
   - Generic vs grounded
   - Yes-man vs challenger
   - Missing stop rule vs clear kill criteria

3. **DPO training**
   - Beta: 0.1
   - Learning rate: 5e-5
   - Epochs: 1-2
   - Continue from SFT checkpoint
   - Expected improvement: 5-15% by capability

### Stage 4: Constitutional PM Principles

**Estimated effort:** 3-5 days

1. **Define PM Constitution**

   12 core principles:
   1. Every recommendation must target a root cause, not a symptom.
   2. Every estimate must include adjustment factors, not just raw numbers.
   3. Every evidence claim must name its source tier.
   4. Every scenario must include specific scope, timeline, and kill criteria.
   5. Every dissent must name a specific falsifiable failure trigger.
   6. Never recommend without acknowledging opportunity cost.
   7. If financial gate is RED, no recommendation can say proceed without explicit conditions.
   8. If evidence score < 40, say there is not enough signal.
   9. Estimation confidence must decrease as coordination complexity rises.
   10. When the PM hypothesis contradicts the data, name the contradiction first.
   11. Every deferred commitment must be logged with compounding cost.
   12. If 3+ consecutive recommendations were conservative, force re-evaluation for aggressive potential.

2. **Self-critique training**
   - Generate 500 examples where the model:
     - creates an initial output
     - evaluates it against the constitution
     - identifies violations
     - rewrites the answer
   - This trains self-correction before response.

### Stage 5: Integration with Tricone Pipeline

**Estimated effort:** 1-2 weeks

1. **Replace Opus/Sonnet only where PM reasoning is needed**

   Use the fine-tuned PM model for:
   - Phase 6 Stage 1 (ANALYZE)
   - Phase 6 Red Team
   - Phase 6 Stage 2 (REASON)
   - Phase 6 Stage 3 (DECIDE)
   - Decision Debt coherence checks

   Keep general-purpose models for:
   - PRD formalization
   - freeform conversation

   Keep deterministic systems for:
   - Phase 2, 3, 3.5, 4, 5

2. **A/B evaluation against Opus**
   - Run both models on the same eval cases.
   - Score with the Decision Quality Rubric.
   - Deploy if the fine-tuned model is within 10% of Opus on PM dimensions and passes hard-fail checks.

3. **Continuous improvement loop**
   - outcome data becomes new training data
   - PM feedback becomes DPO preference pairs
   - constitutional violations become self-generated DPO pairs
   - Decision Debt patterns become long-horizon training signal

---

## Cost Comparison

| Model | Cost per Decision | Quality | Latency | Notes |
| --- | --- | --- | --- | --- |
| Claude Opus (current) | $0.075-0.15 | 95/100 | 3-8s | Best quality, highest cost. Use as teacher and fallback. |
| Claude Sonnet | $0.015-0.03 | 85/100 | 1-3s | Good middle ground if no fine-tuned model exists. |
| Fine-tuned 8B (target) | $0.001-0.003 | 88-92/100 on PM tasks | 0.5-1.5s | Much cheaper than Sonnet and stronger on PM-specific tasks. |
| Fine-tuned 14B | $0.002-0.005 | 90-94/100 on PM tasks | 0.8-2s | Best balance if 8B quality is not sufficient. |

**Monthly implication**
At 1,000 decisions per month:
- Opus: $75-150/month
- Fine-tuned 8B: $1-3/month

Potential cost reduction: ~50x while preserving or improving PM-specific reasoning quality.

---

## General Model vs PM-Specialist Model

| General Model | PM-Specialist Model | Why It Matters |
| --- | --- | --- |
| Generates plausible text about product management | Generates structured PM reasoning with causal chains, evidence tiers, and kill criteria | General models learn language patterns. PM-specialist models learn PM reasoning patterns. |
| Gives advice that sounds right | Gives advice grounded in computed constraints | The model learns to integrate deterministic inputs such as financial gates and feasibility scores. |
| Hedges on everything | Takes positions and names failure conditions | DPO penalizes vague hedging and rewards specificity. |
| Treats every question as new | Reasons in the context of prior decisions | The model is trained on decision sequences, not isolated prompts. |
| Same quality across domains | Exceptional at PM reasoning, adequate elsewhere | Specialization beats scale on narrow reasoning tasks. |

---

## The 3 Moat Layers

### 1. Capability Architecture

PM intelligence is decomposed into 8 trainable capabilities. Competitors that fine-tune on generic PM content without this decomposition get a model that is mediocre everywhere instead of excellent at specific reasoning tasks.

### 2. Training Data Flywheel

Every Tricone decision becomes new training data:
- good outcomes reinforce
- bad outcomes create corrected examples
- PM feedback creates DPO pairs

After 1,000 real decisions, the training set becomes proprietary and difficult to replicate.

### 3. Constitutional PM Principles

The 12 constitutional principles encode the difference between advice that sounds right and advice that is actually right. These principles become part of the model's internal quality control and compound over time.

---

## Recommended Execution Sequence

1. Define the 8 PM capabilities as separate training objectives.
2. Generate and curate 3,000-4,000 capability-specific examples.
3. Fine-tune a 7B-14B base model with LoRA.
4. Evaluate each capability independently with holdout sets.
5. Run DPO against known PM reasoning failure modes.
6. Add constitutional self-critique.
7. Integrate the model only into the PM-reasoning parts of the Tricone pipeline.
8. Benchmark against Opus before rollout.
9. Use real decision outcomes and PM feedback to improve the model continuously.

---

## Bottom Line

The strategy is not "fine-tune on product management content."

The strategy is:
- decompose PM reasoning into distinct capabilities
- train each capability deliberately
- align the model against failure modes
- embed it into a structured decision architecture
- improve it with real-world decision outcomes

This is how Tricone builds a PM-specialist model that can outperform much larger general-purpose models on product decision quality.
