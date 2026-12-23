import { useState } from 'react';
import type { BaseFlavor } from '../types';
import { money } from '../api';
import { Icon } from './Icon';

export function FlavorSelect({ flavors, value, onChange }: {
  flavors: BaseFlavor[]; value: number; onChange: (id: number) => void;
}) {
  const selected = flavors.find(f => f.id === value);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const matches = flavors.filter(f => f.name.toLowerCase().includes(query.toLowerCase()));
  function choose(flavor: BaseFlavor) {
    onChange(flavor.id);
    setQuery('');
    setOpen(false);
  }
  return <div className="combobox">
    <div className="combo-input">
      <input id="base-flavor" role="combobox" aria-autocomplete="list" aria-expanded={open}
        aria-controls="flavor-options" aria-required="true"
        aria-activedescendant={open && matches[highlight] ? 'flavor-option-' + matches[highlight].id : undefined}
        placeholder="Type or choose a flavor…" value={open ? query : selected?.name ?? ''}
        onFocus={() => { setQuery(''); setHighlight(0); setOpen(true); }}
        onClick={() => { if (!open) { setQuery(''); setHighlight(0); setOpen(true); } }}
        onBlur={() => { setOpen(false); setQuery(''); }}
        onChange={e => { setQuery(e.target.value); setHighlight(0); setOpen(true); onChange(0); }}
        onKeyDown={e => {
          if (!open && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault(); setQuery(e.key); setHighlight(0); setOpen(true); onChange(0);
          }
          if (e.key === 'Escape') { setOpen(false); setQuery(''); }
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            setOpen(true);
            setHighlight(i => Math.max(0, Math.min(matches.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1))));
          }
          if (e.key === 'Enter' && open) { e.preventDefault(); if (matches[highlight]) choose(matches[highlight]); }
        }}/>
      <span className="combo-chevron"><Icon name="chevron"/></span>
    </div>
    {open && <div className="combo-options" id="flavor-options" role="listbox" aria-label="Base flavors">
      {matches.length ? matches.map((f, i) => <div id={'flavor-option-' + f.id} key={f.id} role="option"
        aria-selected={value === f.id} className={highlight === i ? 'combo-option highlighted' : 'combo-option'}
        onMouseDown={e => e.preventDefault()} onMouseEnter={() => setHighlight(i)} onClick={() => choose(f)}>
        <span>{f.name}</span><span>{money(f.price)}</span>
      </div>) : <div className="empty-option">No matching flavors</div>}
    </div>}
  </div>;
}
