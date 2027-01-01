import { useState } from 'react';
import { useI18n } from '../lib/i18n';
import { BidiText } from './BidiText';
import { Stamp } from './InkPrimitives';

export interface TimelineStage {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  fallbackGradient: string;
}

export interface TimelineNode {
  id: string;
  stageId: string;
  num: string;
  shortLabel: string;
  fullTitle: string;
  meta?: string;
  sublabel?: string;
}

interface LearningPathTimelineProps {
  stages: TimelineStage[];
  nodes: TimelineNode[];
  activeNodeId: string;
  completedIds: string[];
  onSelectNode: (nodeId: string) => void;
  eyebrowLabel?: string;
  progressLabel: string;
  onClearProgress?: () => void;
  clearLabel?: string;
}

/**
 * Printed-ink timeline: thin crimson line with round dots.
 * Active dot is solid crimson with outer ring, completed dot is white,
 * upcoming dot is hollow #686868 outline. No glossy cards or photo scrims.
 */
export function LearningPathTimeline({
  stages,
  nodes,
  activeNodeId,
  completedIds,
  onSelectNode,
  eyebrowLabel,
  progressLabel,
  onClearProgress,
  clearLabel,
}: LearningPathTimelineProps) {
  const { lang, isRtl } = useI18n();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const totalCount = nodes.length;
  const doneCount = nodes.filter((n) => completedIds.includes(n.id)).length;
  const progressPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const activeIdx = Math.max(
    0,
    nodes.findIndex((n) => n.id === activeNodeId)
  );
  const activeNode = nodes[activeIdx] || nodes[0];
  const activeStageId = activeNode?.stageId;
  const previewNode = hoveredId ? nodes.find((n) => n.id === hoveredId) || activeNode : activeNode;
  const railActiveFraction = totalCount > 1 ? activeIdx / (totalCount - 1) : 1;

  const labels =
    lang === 'fa'
      ? { done: 'تمام‌شده', current: 'فعلی', upcoming: 'در صف' }
      : { done: 'done', current: 'current', upcoming: 'upcoming' };

  return (
    <div className="space-y-6 py-4">
      {/* Progress readout line */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 text-[12px]">
        <div className="flex flex-wrap items-baseline gap-3">
          {eyebrowLabel && (
            <span className="uppercase tracking-[0.05em] text-[#8a8a8a]">
              {eyebrowLabel}
            </span>
          )}
          <span className="text-[#686868]">{progressLabel}</span>
          <Stamp seed={2}>{progressPct}%</Stamp>
        </div>

        <div className="flex items-center gap-5 text-[#686868]">
          {doneCount > 0 && onClearProgress && clearLabel && (
            <button
              type="button"
              onClick={onClearProgress}
              className="text-[#dc1f3a] hover:text-[#f23652] cursor-pointer whitespace-nowrap"
            >
              {lang === 'fa' ? clearLabel : clearLabel.toLowerCase()}
            </button>
          )}
          <span className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#ffffff]" />
            <span>{labels.done}</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#dc1f3a]" />
            <span className="text-[#ffffff]">{labels.current}</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap">
            <span aria-hidden="true" className="w-2 h-2 rounded-full border border-[#686868]" />
            <span>{labels.upcoming}</span>
          </span>
        </div>
      </div>

      {/* Stage jumps (unboxed typographic row) */}
      {stages.length > 1 && (
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 text-[13px]">
          {stages.map((stage) => {
            const stageNodes = nodes.filter((n) => n.stageId === stage.id);
            const stageDone = stageNodes.filter((n) => completedIds.includes(n.id)).length;
            const isCurrentStage = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  const target = stageNodes.find((n) => !completedIds.includes(n.id)) || stageNodes[0];
                  if (target) onSelectNode(target.id);
                }}
                className={`text-start transition-colors cursor-pointer ${
                  isCurrentStage ? 'text-[#ffffff]' : 'text-[#686868] hover:text-[#ffffff]'
                }`}
              >
                <span className="text-[#dc1f3a] mr-2 tabular-nums" dir="ltr">
                  {stage.num}
                </span>
                <BidiText text={lang === 'fa' ? stage.title : stage.title.toLowerCase()} />
                <span className="text-[#686868] ms-2 tabular-nums" dir="ltr">
                  {stageDone}/{stageNodes.length}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Thin crimson timeline with round dots */}
      <div className="overflow-x-auto pb-2">
        <div className="relative min-w-[540px] sm:min-w-0 pt-2 pb-1">
          {/* Inactive thin baseline */}
          <div
            aria-hidden="true"
            className="absolute top-[15px] start-4 end-4 h-px bg-[#2a2a2a]"
          />
          {/* Thin crimson active progress line */}
          <div
            aria-hidden="true"
            className={`absolute top-[15px] start-4 end-4 h-px bg-[#dc1f3a] transition-transform duration-300 ${
              isRtl ? 'origin-right' : 'origin-left'
            }`}
            style={{ transform: `scaleX(${Math.max(0.01, railActiveFraction)})` }}
          />

          <div
            className="relative grid gap-2"
            style={{ gridTemplateColumns: `repeat(${totalCount}, minmax(0, 1fr))` }}
          >
            {nodes.map((node) => {
              const isDone = completedIds.includes(node.id);
              const isActive = node.id === activeNodeId;
              const stateText = isActive ? labels.current : isDone ? labels.done : labels.upcoming;

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => onSelectNode(node.id)}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(node.id)}
                  onBlur={() => setHoveredId(null)}
                  aria-current={isActive ? 'step' : undefined}
                  aria-label={`${node.num} ${node.fullTitle} — ${stateText}`}
                  className="group flex flex-col items-center text-center gap-2.5 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`relative z-10 w-3.5 h-3.5 rounded-full transition-transform duration-150 ${
                      isActive
                        ? 'bg-[#dc1f3a] scale-125 ring-4 ring-[#dc1f3a]/20'
                        : isDone
                          ? 'bg-[#ffffff] group-hover:scale-110'
                          : 'bg-[#0a0a0a] border border-[#686868] group-hover:border-[#dc1f3a]'
                    }`}
                  />
                  <span className="space-y-0.5 max-w-full px-0.5">
                    <span
                      dir="ltr"
                      className={`block text-[11px] tabular-nums leading-none ${
                        isActive ? 'text-[#dc1f3a] font-semibold' : 'text-[#686868]'
                      }`}
                    >
                      {node.num}
                    </span>
                    <span
                      className={`hidden sm:block text-[11px] truncate leading-tight transition-colors ${
                        isActive
                          ? 'text-[#ffffff]'
                          : isDone
                            ? 'text-[#a8a195]'
                            : 'text-[#686868] group-hover:text-[#ffffff]'
                      }`}
                    >
                      {node.shortLabel}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quiet preview readout */}
      {previewNode && (
        <div className="flex flex-wrap items-baseline gap-2.5 text-[12.5px] text-[#8a8a8a]">
          <span className="text-[#dc1f3a]" dir="ltr">▸ {previewNode.num}</span>
          <span className="text-[#ffffff]">
            <BidiText text={previewNode.fullTitle} />
          </span>
          {previewNode.meta && <span className="text-[#686868]">· {previewNode.meta}</span>}
          {previewNode.sublabel && (
            <span className="hidden sm:inline text-[#686868]">
              — <BidiText text={previewNode.sublabel} />
            </span>
          )}
        </div>
      )}
    </div>
  );
}
