import { useState } from 'react';
import { Calculator as CalcIcon } from 'lucide-react';

export default function Calculator() {
  const [length, setLength] = useState(12);
  const [width, setWidth] = useState(10);
  const [tileSqft, setTileSqft] = useState(4); // e.g., 2x2 ft = 4 sqft
  const [wastage, setWastage] = useState(10);

  const area = Math.max(0, Number(length) * Number(width));
  const areaWithWastage = area * (1 + Number(wastage) / 100);
  const tilesNeeded = tileSqft > 0 ? Math.ceil(areaWithWastage / Number(tileSqft)) : 0;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-up">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-brand-light text-brand-indigo rounded-xl">
            <CalcIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-brand-slate">Tile Quantity Calculator</h1>
            <p className="text-sm text-slate-500">Estimate how many tiles you need including cutting wastage</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold mb-1.5">Room Length (ft)</label>
            <input type="number" value={length} onChange={e => setLength(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-300" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">Room Width (ft)</label>
            <input type="number" value={width} onChange={e => setWidth(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-300" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">Tile Size</label>
            <select value={tileSqft} onChange={e => setTileSqft(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-300">
              <option value={4}>2 x 2 ft (600x600 mm) - 4 sq.ft/tile</option>
              <option value={8}>2 x 4 ft (600x1200 mm) - 8 sq.ft/tile</option>
              <option value={2}>1 x 2 ft (300x600 mm) - 2 sq.ft/tile</option>
              <option value={1}>1 x 1 ft (300x300 mm) - 1 sq.ft/tile</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">Wastage Allowance (%)</label>
            <input type="number" value={wastage} onChange={e => setWastage(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-300" />
          </div>
        </div>

        <div className="mt-8 bg-brand-light rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase">Net Area</span>
            <div className="text-2xl font-extrabold text-brand-slate mt-1">{area.toFixed(1)} sq.ft</div>
          </div>
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase">With {wastage}% Wastage</span>
            <div className="text-2xl font-extrabold text-brand-slate mt-1">{areaWithWastage.toFixed(1)} sq.ft</div>
          </div>
          <div>
            <span className="text-xs font-bold text-brand-indigo uppercase">Tiles Required</span>
            <div className="text-3xl font-extrabold text-brand-indigo mt-1">{tilesNeeded}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
