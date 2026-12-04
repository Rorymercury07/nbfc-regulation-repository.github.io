export function ModelRiskBrief() {
  return (
    <details className="group rounded-2xl border border-cyan-200 bg-cyan-50/50">
      <summary className="cursor-pointer list-none px-5 py-4 sm:px-6">
        <span className="block text-xs font-semibold uppercase tracking-[.14em] text-cyan-800">Optional quick read</span>
        <span className="mt-1 block text-lg font-semibold text-slate-950">Guidelines in brief</span>
        <span className="mt-1 block text-sm leading-6 text-slate-600">Open this overview before reading the complete RBI guidance.</span>
      </summary>

      <div className="space-y-7 border-t border-cyan-200 px-5 py-5 sm:px-6">
        <section>
          <h4 className="font-semibold text-slate-950">Overview</h4>
          <p className="mt-2 text-sm leading-7 text-slate-700">
            The Reserve Bank of India’s Guidance on Regulatory Principles for Model Risk Management, 2026 provides a framework for identifying, assessing and controlling risks arising from models used by regulated entities. It covers model governance, risk classification, inventories, validation, monitoring, third-party models and models involving artificial intelligence or machine learning.
          </p>
          <p className="mt-2 text-sm leading-7 text-slate-700">
            The Guidance is relevant to NBFCs across all layers. It applies model-risk controls across the model lifecycle and to models developed internally, obtained from third parties, or used through a combination of both.
          </p>
        </section>

        <section>
          <h4 className="font-semibold text-slate-950">Why this matters to NBFCs</h4>
          <p className="mt-2 text-sm leading-7 text-slate-700">
            Models may influence lending, pricing, risk assessment, fraud monitoring, collections, customer service and other business decisions. A model that is poorly designed, inadequately tested, used outside its intended purpose or allowed to become outdated can lead to inaccurate decisions, financial or operational losses, compliance issues and adverse customer outcomes.
          </p>
          <p className="mt-2 text-sm leading-7 text-slate-700">
            NBFCs should identify the models they use and consider how those models affect business decisions, customers and operations. Examples may include credit-risk or default-prediction models, pricing tools, fraud models and customer-facing AI systems. These are illustrative examples, not an exhaustive RBI list.
          </p>
        </section>

        <section>
          <h4 className="font-semibold text-slate-950">Key requirements in the Guidance</h4>
          <div className="mt-4 space-y-5 text-sm leading-7 text-slate-700">
            <div>
              <p className="font-semibold text-slate-950">Governance and accountability</p>
              <p className="mt-1">The Guidance requires a Board-approved Model Risk Management Policy. It sets out oversight responsibilities for the Board, the Risk Management Committee of the Board and senior management, supported by defined processes and resources. The NBFC remains accountable for the outcomes of models it uses, including third-party models.</p>
            </div>

            <div>
              <p className="font-semibold text-slate-950">Risk classification and model inventory</p>
              <p className="mt-1">Models should be classified using a risk-based approach that considers factors such as materiality, complexity and regulatory or supervisory considerations. The Guidance requires model-risk tiers to be reviewed at least annually. It also requires an accurate inventory covering models under development, active, inactive and decommissioned models.</p>
            </div>

            <div>
              <p className="font-semibold text-slate-950">Independent validation and ongoing monitoring</p>
              <p className="mt-1">The Guidance requires independent validation of models, including third-party models. Validation assesses matters such as data and assumptions, design, performance and whether the model remains suitable for its intended use. It also calls for ongoing performance testing and for validation findings to be documented and reported through the prescribed governance process.</p>
            </div>

            <div>
              <p className="font-semibold text-slate-950">Third-party models</p>
              <p className="mt-1">Using a vendor model does not transfer responsibility away from the NBFC. The Guidance addresses due diligence, validation, oversight and the need to understand the model’s limitations and dependencies. NBFCs should also consider the risks created by reliance on a limited number of providers and by provider-driven model updates.</p>
            </div>

            <div>
              <p className="font-semibold text-slate-950">Customer impact and AI models</p>
              <p className="mt-1">The Guidance includes provisions on consumer protection and grievance redressal, as well as a separate section for AI models. NBFCs should consider whether model outputs could cause unfair or unsuitable customer outcomes and ensure that appropriate oversight and controls are in place.</p>
            </div>
          </div>
        </section>

        <section>
          <h4 className="font-semibold text-slate-950">Practical preparation for NBFCs</h4>
          <p className="mt-2 text-sm leading-7 text-slate-700">NBFCs can use the Guidance as a prompt to:</p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-700">
            <li>Identify models and model-like tools used across business functions, including third-party and customer-facing systems.</li>
            <li>Record each model’s owner, purpose, dependencies, risk tier and current status.</li>
            <li>Define responsibility for development, validation, approval, monitoring and audit.</li>
            <li>Establish a process for reviewing model performance, material changes and incidents.</li>
            <li>Review vendor arrangements for access to information, oversight, continuity and exit planning.</li>
            <li>Consider how customers can raise grievances about model-driven outcomes.</li>
          </ol>
        </section>
      </div>
    </details>
  );
}
