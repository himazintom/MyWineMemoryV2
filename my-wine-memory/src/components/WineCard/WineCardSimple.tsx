/**
 * WineCardSimple - Simple variant for AddTastingRecord page
 */

import React from 'react';
import type { WineCardSimpleProps } from './types';

const WineCardSimple: React.FC<WineCardSimpleProps> = ({ wine }) => {
  return (
    <div className="wine-card wine-card--simple">
      <h3>{wine.wineName}</h3>
      <p>
        <strong>生産者:</strong> {wine.producer}
      </p>
      <p>
        <strong>産地:</strong> {wine.country} - {wine.region}
      </p>
      {wine.vintage && (
        <p>
          <strong>年:</strong> {wine.vintage}
        </p>
      )}
      {wine.wineType && (
        <p>
          <strong>タイプ:</strong> {wine.wineType}
        </p>
      )}
    </div>
  );
};

export default WineCardSimple;
