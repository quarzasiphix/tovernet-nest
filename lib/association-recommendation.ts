import { associationPlans } from './association-plans';

export const resourceKeys = ['animals','breeders','office','documents','storage','templates'] as const;
export type Resource = typeof resourceKeys[number];
export type Demand = Record<Resource, number>;
export function recommendAssociationPlan(demand: Demand) {
  if (resourceKeys.some(k => !Number.isSafeInteger(demand[k]) || demand[k] < 0)) return null;
  const index = associationPlans.findIndex(p => resourceKeys.every(k => demand[k] <= p[k]));
  const plan = index < 0 ? null : associationPlans[index];
  const previous = associationPlans[index < 0 ? associationPlans.length - 1 : index - 1];
  return { plan, blockers: previous ? resourceKeys.filter(k => demand[k] > previous[k]) : [], utilization: plan ? resourceKeys.map(k => ({key:k, ratio:demand[k]/plan[k]})).sort((a,b)=>b.ratio-a.ratio)[0] : null };
}
