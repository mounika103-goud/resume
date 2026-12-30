import React from "react";
import { Activity, Cpu, Database, GitBranch, Layers, ShieldCheck, Terminal, Workflow } from "lucide-react";

/**
 * Bespoke dark miniature UI/architecture previews for each project card.
 * Pure inline UI art grounded in Srinadh Pandula's exact stack.
 */
export function ProjectPreview({ type }) {
  if (type === "mcp") {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0C1322] p-4">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#3B82F6]/15 blur-2xl" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
              mcp://gateway
            </span>
          </div>
          <span className="rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-2 py-0.5 font-mono text-[9px] text-[#93C5FD]">
            3 servers
          </span>
        </div>

        <div className="relative my-2 grid grid-cols-3 gap-2">
          {[
            { icon: Layers, label: "K8s", sub: "cluster" },
            { icon: Database, label: "Elastic", sub: "logs" },
            { icon: Activity, label: "OTel", sub: "traces" },
          ].map((node) => {
            const Icon = node.icon;
            return (
              <div
                key={node.label}
                className="flex flex-col items-center justify-center rounded-lg border border-white/10 bg-[#152036] py-2.5 px-1.5"
              >
                <Icon className="mb-1 h-4 w-4 text-[#60A5FA]" />
                <span className="text-[11px] font-semibold text-[#F1F5F9]">{node.label}</span>
                <span className="font-mono text-[9px] text-[#64748B]">{node.sub}</span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between rounded-lg border border-white/5 bg-[#111B2E] px-2.5 py-1.5 font-mono text-[10px]">
          <span className="flex items-center gap-1.5 text-[#94A3B8]">
            <Terminal className="h-3 w-3 text-[#38BDF8]" />
            agent.query(live_infra)
          </span>
          <span className="text-[#60A5FA]">MCP</span>
        </div>
      </div>
    );
  }

  if (type === "rag") {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0C1322] p-4">
        <div className="absolute -left-8 bottom-0 h-28 w-28 rounded-full bg-[#38BDF8]/15 blur-2xl" />
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
            rag · runbooks
          </span>
          <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-[9px] text-[#93C5FD]">
            prototype
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 rounded-lg border border-[#38BDF8]/25 bg-[#152036] px-2.5 py-2">
            <Cpu className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
            <div className="min-w-0 flex-1">
              <div className="h-1.5 w-4/5 rounded-full bg-[#F1F5F9]/75" />
              <div className="mt-1 h-1.5 w-1/2 rounded-full bg-[#38BDF8]/50" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/8 bg-[#111B2E] p-2">
              <div className="font-mono text-[9px] text-[#64748B]">vector index</div>
              <div className="mt-1 flex gap-1">
                {[38, 65, 52, 85, 60].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h * 0.22}px` }}
                    className="w-1.5 rounded-sm bg-gradient-to-t from-[#1D4ED8] to-[#38BDF8] self-end"
                  />
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-white/8 bg-[#111B2E] p-2">
              <div className="font-mono text-[9px] text-[#64748B]">runbook match</div>
              <div className="mt-1.5 space-y-1">
                <div className="h-1.5 w-full rounded bg-white/15" />
                <div className="h-1.5 w-3/4 rounded bg-[#3B82F6]/55" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[9px] text-[#64748B]">
          <span>incident context</span>
          <span className="text-[#93C5FD]">vector search → ops</span>
        </div>
      </div>
    );
  }

  if (type === "efuse") {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0C1322] p-4">
        <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-[#3B82F6]/15 blur-2xl" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#94A3B8]">
            <GitBranch className="h-3 w-3 text-[#3B82F6]" />
            <span>efuse / ci-cd</span>
          </div>
          <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
            DinD pods
          </span>
        </div>

        <div className="grid grid-cols-4 items-center gap-1.5 my-1">
          {[
            { label: "Git", icon: GitBranch },
            { label: "Jenkins", icon: Workflow },
            { label: "Trivy", icon: ShieldCheck },
            { label: "K8s", icon: Layers },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.label}
                className="flex flex-col items-center rounded-lg border border-white/10 bg-[#152036] py-2 px-1"
              >
                <Icon className="mb-1 h-3.5 w-3.5 text-[#60A5FA]" />
                <span className="font-mono text-[9px] text-[#F1F5F9]">{step.label}</span>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/8 bg-[#111B2E] px-2.5 py-1.5">
            <div className="font-mono text-[9px] text-[#64748B]">Provisioning</div>
            <div className="text-xs font-bold text-[#60A5FA]">~40% faster</div>
          </div>
          <div className="rounded-lg border border-white/8 bg-[#111B2E] px-2.5 py-1.5">
            <div className="font-mono text-[9px] text-[#64748B]">Env Failures</div>
            <div className="text-xs font-bold text-[#93C5FD]">~30% lower</div>
          </div>
        </div>
      </div>
    );
  }

  // otel
  return (
    <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0C1322] p-4">
      <div className="absolute -right-6 bottom-0 h-28 w-28 rounded-full bg-[#38BDF8]/14 blur-2xl" />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#94A3B8]">
          <Activity className="h-3 w-3 text-[#38BDF8]" />
          <span>7-eleven / otel</span>
        </div>
        <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-[9px] text-[#93C5FD]">
          3 → 1 pod
        </span>
      </div>

      {/* Trace waterfall mockup */}
      <div className="space-y-1.5 rounded-lg border border-white/8 bg-[#111B2E] p-2.5">
        {[
          { label: "ingress", left: "0%", width: "92%", color: "bg-[#3B82F6]" },
          { label: "otel-col", left: "14%", width: "56%", color: "bg-[#38BDF8]" },
          { label: "jaeger", left: "34%", width: "48%", color: "bg-[#F1F5F9]/70" },
          { label: "elk-sink", left: "58%", width: "30%", color: "bg-[#3B82F6]/70" },
        ].map((span) => (
          <div key={span.label} className="flex items-center gap-2">
            <span className="w-12 shrink-0 font-mono text-[8px] text-[#64748B]">
              {span.label}
            </span>
            <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/5">
              <span
                style={{ left: span.left, width: span.width }}
                className={`absolute top-0 bottom-0 rounded-full ${span.color}`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[9px]">
        <span className="text-[#64748B]">Jaeger · Prometheus · Grafana</span>
        <span className="font-semibold text-[#60A5FA]">-25% MTTR</span>
      </div>
    </div>
  );
}
