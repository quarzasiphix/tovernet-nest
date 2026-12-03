'use client';
import posthog from 'posthog-js';
import { readConsent } from '@/lib/consent';

type Event = 'demo_opened' | 'module_explored' | 'workflow_completed' | 'calculator_used' | 'package_recommended' | 'case_study_opened' | 'enquiry_started' | 'verification_completed';
// Only fixed event/module identifiers; never send inputs, names or payment data.
export function trackAssociation(event: Event, properties: {module?: string; plan?: string; locale?: string} = {}) {
  if (readConsent()?.analytics !== true || !posthog.__loaded || posthog.has_opted_out_capturing()) return;
  posthog.capture('zwiazki_' + event, properties);
}
