import { useEffect, useState, type ReactNode } from "react";

import illMonitor from "@/assets/illustrations/ill-monitor.svg";
import { ConsentBox, FormField, TextInput } from "@/components/forms/controls";
import { InboxForm } from "@/components/forms/InboxForm";
import { PcMiniNav } from "@/components/privacy/privacy-ui";
import { FeatureSplit } from "@/components/site/FeatureSplit";
import { privacyOffice } from "@/data/kcf";
import {
  formatEstimate,
  guardShareText,
  GUARD_MILESTONES,
  GUARD_PAGE,
  GUARD_QUESTIONS,
  scoreGuard,
  type GuardQuestionId,
  type GuardScore,
} from "@/data/sure-guard";
import { FORM_NAMES, STATUSES, guardJoinSchema, guardWithdrawSchema, type GuardJoinInput, type GuardWithdrawInput } from "@/lib/forms/schema";

function Section({ id, children, tone = "white" }: { id?: string; children: ReactNode; tone?: "white" | "soft" }) {
  const bg = tone === "soft" ? "bg-[#F3F4F6]" : "bg-white";
  return (
    <section id={id} className={`scroll-mt-40 border-t border-[#D1D5DB] ${bg}`}>
      <div className="container-page py-12 md:py-16">{children}</div>
    </section>
  );
}

function pageUrl() {
  const path = `${import.meta.env.BASE_URL}privacy-center/rights`.replace(/\/{2,}/g, "/");
  return new URL(path, window.location.origin).href;
}

export function GuardCampaignView() {
  const [answers, setAnswers] = useState<Partial<Record<GuardQuestionId, number>>>({});
  const [result, setResult] = useState<GuardScore | null>(null);
  const [missing, setMissing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareText, setShareText] = useState(() => guardShareText("https://www.kcf-korea.org/privacy-center/rights", null));

  useEffect(() => {
    setShareText(guardShareText(pageUrl(), result));
  }, [result]);

  function calculate() {
    const complete = GUARD_QUESTIONS.every((question) => answers[question.id] != null);
    setMissing(!complete);
    if (!complete) return;
    const next = scoreGuard({
      leaks: answers.leaks ?? 0,
      sensitivity: answers.sensitivity ?? 0,
      frequency: answers.frequency ?? 0,
      harm: answers.harm ?? 0,
    });
    setResult(next);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    window.requestAnimationFrame(() => {
      document.getElementById("guard-result")?.scrollIntoView({ behavior, block: "nearest" });
      document.getElementById("guard-result")?.focus();
    });
  }

  async function copyShare() {
    const text = guardShareText(pageUrl(), result);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="min-w-0">
      <PcMiniNav items={GUARD_PAGE.nav} />
      <Section id="about">
        <h2 className="text-navy">{GUARD_PAGE.nav[0].label}</h2>
        <div className="mt-6">
          <FeatureSplit image={illMonitor}>
            <p className="text-[16px] leading-relaxed text-[#374151]">{GUARD_PAGE.law}</p>
            <p className="mt-3 text-[16px] leading-relaxed text-[#374151]">{GUARD_PAGE.alone}</p>
          </FeatureSplit>
        </div>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {GUARD_PAGE.steps.map((step, index) => (
            <li key={step.title} className="rounded-md border border-[#D1D5DB] bg-white p-5">
              <p className="text-[13px] font-bold text-[#0B3A6E]">0{index + 1}</p>
              <h3 className="mt-2 text-[18px] font-bold text-navy">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#374151]">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="calculator" tone="soft">
        <h2 className="text-navy">{GUARD_PAGE.calculatorTitle}</h2>
        <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-[#374151]">{GUARD_PAGE.calculatorLead}</p>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-[#374151]">{GUARD_PAGE.calculatorFormula}</p>
        <p className="mt-2 text-[15px] text-[#111827]">{GUARD_PAGE.calculatorPrivacy}</p>
        <div className="mt-8 grid gap-8">
          {GUARD_QUESTIONS.map((question) => (
            <fieldset key={question.id}>
              <legend className="text-[16px] font-bold text-navy">{question.prompt}</legend>
              <div className="mt-3 grid gap-2 md:grid-cols-2">
                {question.options.map((option) => {
                  const checked = answers[question.id] === option.value;
                  return (
                    <label key={option.label} className={`flex cursor-pointer items-start gap-2 rounded-md border bg-white px-3 py-3 text-[15px] text-[#111827] ${checked ? "border-[#0B3A6E]" : "border-[#D1D5DB]"}`}>
                      <input
                        type="radio"
                        name={question.id}
                        value={option.value}
                        checked={checked}
                        onChange={() => setAnswers((current) => ({ ...current, [question.id]: option.value }))}
                        className="mt-1 h-4 w-4 accent-[#0B3A6E]"
                      />
                      {option.label}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
        {missing ? (
          <p role="alert" className="mt-4 text-[15px] font-bold text-[#9A3412]">{GUARD_PAGE.missing}</p>
        ) : null}
        <button type="button" className="btn-primary-kcf mt-6" onClick={calculate}>
          {GUARD_PAGE.calculate}
        </button>
        <div id="guard-result" tabIndex={-1} role="status" aria-live="polite" className="mt-8 outline-none">
          {result ? (
            <div className="rounded-md border border-[#D1D5DB] bg-white p-5">
              <h3 className="text-[20px] font-bold text-navy">{GUARD_PAGE.resultTitle}</h3>
              <p className="mt-3 text-[18px] font-bold text-[#0B3A6E]">{result.grade.name}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#374151]">{result.grade.body}</p>
              <dl className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-md border border-[#D1D5DB] p-4">
                  <dt className="text-[14px] font-bold text-navy">{GUARD_PAGE.estimateLabel}</dt>
                  <dd className="mt-1 text-[18px] font-bold text-[#111827]">{formatEstimate(result.estimate)}</dd>
                </div>
                <div className="rounded-md border border-[#D1D5DB] p-4">
                  <dt className="text-[14px] font-bold text-navy">{GUARD_PAGE.lawLabel}</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-[#111827]">{GUARD_PAGE.lawValue}</dd>
                </div>
              </dl>
              <p className="mt-4 text-[14px] leading-relaxed text-[#374151]">{GUARD_PAGE.resultNote}</p>
            </div>
          ) : null}
        </div>
      </Section>

      <Section id="why">
        <h2 className="text-navy">{GUARD_PAGE.whyTitle}</h2>
        <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-[#374151]">{GUARD_PAGE.whyLead}</p>
        <div className="mt-6 hidden overflow-x-auto rounded-md border border-[#D1D5DB] md:block">
          <table className="w-full text-left text-[15px]">
            <caption className="sr-only">{GUARD_PAGE.milestoneCaption}</caption>
            <thead className="bg-[#0B3A6E] text-white">
              <tr>
                <th scope="col" className="w-36 px-4 py-3 font-bold">{GUARD_PAGE.milestoneGoal}</th>
                <th scope="col" className="px-4 py-3 font-bold">{GUARD_PAGE.milestonePlan}</th>
              </tr>
            </thead>
            <tbody>
              {GUARD_MILESTONES.map((row) => (
                <tr key={row.goal} className="border-t border-[#D1D5DB]">
                  <th scope="row" className="px-4 py-3 font-bold text-navy">{row.goal}</th>
                  <td className="px-4 py-3 leading-relaxed text-[#111827]">{row.plan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-6 grid gap-3 md:hidden" aria-label={GUARD_PAGE.milestoneCaption}>
          {GUARD_MILESTONES.map((row) => (
            <li key={row.goal} className="rounded-md border border-[#D1D5DB] bg-white p-4">
              <p className="font-bold text-navy">{row.goal}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#111827]">{row.plan}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="join" tone="soft">
        <h2 className="text-navy">{GUARD_PAGE.joinTitle}</h2>
        <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-[#374151]">{GUARD_PAGE.joinLead}</p>
        <p className="mt-2 font-bold text-[#111827]">{GUARD_PAGE.joinFree}</p>
        <div className="mt-6 max-w-3xl rounded-md border border-[#D1D5DB] bg-white p-5">
          <GuardJoinForm result={result} />
        </div>
        <div className="mt-8 max-w-3xl">
          <h3 className="text-[18px] font-bold text-navy">{GUARD_PAGE.shareTitle}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[#374151]">{GUARD_PAGE.shareLead}</p>
          <textarea readOnly value={shareText} rows={5} className="mt-3 w-full rounded-md border border-[#D1D5DB] bg-white p-3 text-[15px] text-[#111827]" aria-label={GUARD_PAGE.shareTitle} />
          <button type="button" className="btn-secondary-kcf mt-3" onClick={() => void copyShare()}>
            {GUARD_PAGE.shareCopy}
          </button>
          {copied ? <p role="status" className="mt-2 text-[15px] font-bold text-[#0F766E]">{GUARD_PAGE.shareCopied}</p> : null}
        </div>
      </Section>

      <Section>
        <ul className="grid max-w-3xl gap-3">
          {GUARD_PAGE.disclaimers.map((item) => (
            <li key={item} className="rounded-md border border-[#D1D5DB] bg-white px-4 py-3 text-[15px] leading-relaxed text-[#111827]">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-8 max-w-3xl">
          <h2 className="text-navy">{GUARD_PAGE.withdrawTitle}</h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[#374151]">{GUARD_PAGE.withdrawLead}</p>
          <div className="mt-6 rounded-md border border-[#D1D5DB] bg-white p-5">
            <GuardWithdrawForm />
          </div>
        </div>
      </Section>
    </div>
  );
}

function GuardJoinForm({ result }: { result: GuardScore | null }) {
  const [values, setValues] = useState<GuardJoinInput>({
    nick: "",
    contact: "",
    grade: "",
    estimate: "",
    intent: "참여",
    consentPrivacy: false,
  });
  const set = <K extends keyof GuardJoinInput>(key: K, value: GuardJoinInput[K]) => setValues((current) => ({ ...current, [key]: value }));
  const payload: GuardJoinInput = {
    ...values,
    grade: result?.grade.name ?? "",
    estimate: result ? formatEstimate(result.estimate) : "",
  };
  return (
    <InboxForm
      form={FORM_NAMES.guard}
      schema={guardJoinSchema}
      values={payload}
      initialStatus={STATUSES[FORM_NAMES.guard][0]}
      mailto={`mailto:${privacyOffice.email}?subject=${encodeURIComponent(GUARD_PAGE.joinMailto)}`}
      mailtoLabel={GUARD_PAGE.joinMailLabel}
      submitLabel={GUARD_PAGE.joinSubmit}
      successNote={GUARD_PAGE.joinSuccess}
      steps={STATUSES[FORM_NAMES.guard]}
    >
      {({ errors }) => (
        <>
          <FormField id="guard-nick" label={GUARD_PAGE.nickLabel} required hint={GUARD_PAGE.nickHint} error={errors.nick}>
            {(field) => <TextInput {...field} autoComplete="nickname" value={values.nick} onChange={(value) => set("nick", value)} />}
          </FormField>
          <FormField id="guard-contact" label={GUARD_PAGE.contactLabel} required hint={GUARD_PAGE.contactHint} error={errors.contact}>
            {(field) => <TextInput {...field} autoComplete="email" value={values.contact} onChange={(value) => set("contact", value)} />}
          </FormField>
          <ConsentBox id="guard-privacy" variant="guard-join" checked={values.consentPrivacy} error={errors.consentPrivacy} onChange={(checked) => set("consentPrivacy", checked)} />
        </>
      )}
    </InboxForm>
  );
}

function GuardWithdrawForm() {
  const [values, setValues] = useState<GuardWithdrawInput>({
    nick: "",
    contact: "",
    grade: "",
    estimate: "",
    intent: "철회",
    consentPrivacy: false,
  });
  const set = <K extends keyof GuardWithdrawInput>(key: K, value: GuardWithdrawInput[K]) => setValues((current) => ({ ...current, [key]: value }));
  return (
    <InboxForm
      form={FORM_NAMES.guard}
      schema={guardWithdrawSchema}
      values={values}
      initialStatus="철회 요청"
      mailto={`mailto:${privacyOffice.email}?subject=${encodeURIComponent(GUARD_PAGE.withdrawMailto)}`}
      mailtoLabel={GUARD_PAGE.withdrawMailLabel}
      submitLabel={GUARD_PAGE.withdrawSubmit}
      successNote={GUARD_PAGE.withdrawSuccess}
      steps={STATUSES[FORM_NAMES.guard]}
    >
      {({ errors }) => (
        <>
          <FormField id="guard-withdraw-contact" label={GUARD_PAGE.contactLabel} required hint={GUARD_PAGE.contactHint} error={errors.contact}>
            {(field) => <TextInput {...field} value={values.contact} onChange={(value) => set("contact", value)} />}
          </FormField>
          <ConsentBox id="guard-withdraw-privacy" variant="guard-join" checked={values.consentPrivacy} error={errors.consentPrivacy} onChange={(checked) => set("consentPrivacy", checked)} />
        </>
      )}
    </InboxForm>
  );
}
