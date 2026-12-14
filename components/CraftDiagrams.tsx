/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SiteTranslation } from '../i18n';

interface WoodEssenceExplorerProps {
  content: SiteTranslation['craft'];
}

export const WoodEssenceExplorer: React.FC<WoodEssenceExplorerProps> = ({ content }) => {
  const [selectedId, setSelectedId] = useState<string>('oranger');

  const selected =
    content.essences.find((e) => e.id === selectedId) ?? content.essences[0];

  return (
    <div className="bg-stone-800/50 border border-stone-700/70 rounded-xl p-6 md:p-8 space-y-8">
      <div>
        <div className="text-xs uppercase tracking-[0.2em] text-nobel-gold font-semibold mb-4">
          {content.essencesHeading}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {content.essences.map((essence) => {
            const isActive = essence.id === selected.id;
            return (
              <button
                key={essence.id}
                type="button"
                onClick={() => setSelectedId(essence.id)}
                className={`px-3 py-2.5 text-start rounded-lg border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-nobel-gold ${
                  isActive
                    ? 'bg-stone-900 border-nobel-gold text-white shadow-sm'
                    : 'bg-stone-900/40 border-stone-700 text-stone-300 hover:border-stone-500 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-sm shrink-0 border border-white/20"
                    style={{ backgroundColor: essence.swatchColor }}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium truncate">{essence.name}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-stone-950/60 border border-stone-800 rounded-lg p-6 transition-all duration-200">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-stone-800">
          <div>
            <h3 className="font-serif text-2xl text-white">{selected.name}</h3>
            <p className="text-xs text-stone-400 mt-1">
              {selected.origin} · {selected.tone}
            </p>
          </div>
          <div
            className="w-12 h-12 rounded-md border border-stone-700 shrink-0"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${selected.swatchColor}, #291B12)`,
            }}
            aria-label={selected.name}
          />
        </div>
        <p className="text-sm text-stone-300 leading-relaxed mb-4">{selected.characteristics}</p>
        <p className="text-xs text-stone-400">
          <span className="text-nobel-gold font-semibold">{content.idealUsesLabel}</span>{' '}
          {selected.idealUses}
        </p>
      </div>
    </div>
  );
};
