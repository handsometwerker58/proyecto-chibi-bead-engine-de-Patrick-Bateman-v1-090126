
import React from 'react';
import { PERLER_PALETTE } from '../constants';
import { BOMItem } from '../types';

interface BOMTableProps {
  bom: BOMItem[];
}

const BOMTable: React.FC<BOMTableProps> = ({ bom }) => {
  const sortedBom = [...bom].sort((a, b) => b.count - a.count);

  return (
    <div className="overflow-x-auto bg-white rounded-xl border border-gray-200 shadow-sm">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Color</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Count</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {sortedBom.map((item) => {
            const color = PERLER_PALETTE.find(c => c.id === item.colorId);
            return (
              <tr key={item.colorId} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 whitespace-nowrap">
                  <div 
                    className="w-6 h-6 rounded-full border border-gray-300 shadow-sm"
                    style={{ backgroundColor: color?.hex }}
                  />
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-700">{item.colorId}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{color?.name || 'Unknown'}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-right font-mono text-gray-900 font-bold">{item.count}</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot className="bg-gray-50">
          <tr>
            <td colSpan={3} className="px-4 py-3 text-sm font-bold text-gray-700 text-right">Total Beads</td>
            <td className="px-4 py-3 text-sm font-bold text-gray-900 text-right font-mono">
              {bom.reduce((acc, item) => acc + item.count, 0)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default BOMTable;
