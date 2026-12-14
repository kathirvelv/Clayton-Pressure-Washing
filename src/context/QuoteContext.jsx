import { useMemo, useState } from 'react';
import { QuoteContext } from './quoteContextDef';
import {
  HOME_STORIES,
  QUOTE_ADDONS,
  SIDING_TYPES,
  SOIL_LEVELS,
} from '../data/siteContent';

const DEFAULT_STATE = {
  sqFt: 2200,
  storyId: '2-story',
  sidingId: 'vinyl',
  soilId: 'moderate',
  selectedAddons: ['driveway'],
  includeCommercial: false,
};

export function QuoteProvider({ children }) {
  const [state, setState] = useState(DEFAULT_STATE);

  const setSqFt = (val) => {
    const num = Number(val);
    const clamped = Number.isFinite(num) ? Math.min(6000, Math.max(800, num)) : 2200;
    setState((prev) => ({ ...prev, sqFt: clamped }));
  };

  const setStoryId = (storyId) => setState((prev) => ({ ...prev, storyId }));
  const setSidingId = (sidingId) => setState((prev) => ({ ...prev, sidingId }));
  const setSoilId = (soilId) => setState((prev) => ({ ...prev, soilId }));

  const toggleAddon = (addonId) => {
    setState((prev) => {
      const exists = prev.selectedAddons.includes(addonId);
      const selectedAddons = exists
        ? prev.selectedAddons.filter((id) => id !== addonId)
        : [...prev.selectedAddons, addonId];
      return { ...prev, selectedAddons };
    });
  };

  const applyPreset = (preset) => {
    setState((prev) => ({
      ...prev,
      ...preset,
    }));
  };

  const resetQuote = () => setState(DEFAULT_STATE);

  const breakdown = useMemo(() => {
    const story = HOME_STORIES.find((s) => s.id === state.storyId) || HOME_STORIES[1];
    const siding = SIDING_TYPES.find((s) => s.id === state.sidingId) || SIDING_TYPES[0];
    const soil = SOIL_LEVELS.find((s) => s.id === state.soilId) || SOIL_LEVELS[1];

    const rawHouseWash = state.sqFt * siding.ratePerSqFt * story.multiplier * soil.multiplier;
    const houseWashPrice = Math.max(169, Math.round(rawHouseWash / 5) * 5);

    const activeAddons = QUOTE_ADDONS.filter((a) => state.selectedAddons.includes(a.id));
    const addonsTotal = activeAddons.reduce((sum, item) => sum + item.price, 0);

    // Bundle savings when pairing house wash with 1+ surface add-ons
    const discountRate = activeAddons.length >= 2 ? 0.12 : activeAddons.length === 1 ? 0.06 : 0;
    const subtotal = houseWashPrice + addonsTotal;
    const bundleSavings = Math.round((subtotal * discountRate) / 5) * 5;
    const finalPrice = Math.max(169, subtotal - bundleSavings);
    const lowRange = Math.max(159, finalPrice - 15);
    const highRange = finalPrice + 20;

    return {
      story,
      siding,
      soil,
      houseWashPrice,
      activeAddons,
      addonsTotal,
      subtotal,
      bundleSavings,
      finalPrice,
      lowRange,
      highRange,
    };
  }, [state]);

  const value = useMemo(
    () => ({
      ...state,
      breakdown,
      setSqFt,
      setStoryId,
      setSidingId,
      setSoilId,
      toggleAddon,
      applyPreset,
      resetQuote,
    }),
    [state, breakdown]
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}
