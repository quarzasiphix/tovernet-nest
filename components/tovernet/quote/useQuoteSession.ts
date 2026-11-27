'use client';

// Personal offer link /oferta-dla/<slug>/#<token>: the token (64 hex) signs the recipient in
// through public-api tovernetQuote.login, like the offer invite link. The browser sends only
// the token's SHA-256; the fragment is removed from the address bar right after.
// Without a token, an existing session on this site is used. Checkout checks on the server
// that the session's e-mail is the quote's recipient.

import { useCallback, useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { functionAction } from '@/lib/tovernet/api';
import { sha256hex } from '@/lib/tovernet/auth';
import { authClient } from '@/lib/tovernet/supabase';
import { identify, track } from '@/lib/tovernet/analytics';

export type QuoteSession =
  | { state: 'loading' }
  | { state: 'anonymous'; linkFailed: boolean }
  | { state: 'signed_in'; email: string; accessToken: () => Promise<string | null> };

const TOKEN_RE = /^[0-9a-f]{64}$/;

export function useQuoteSession(slug: string): QuoteSession {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [linkFailed, setLinkFailed] = useState(false);

  useEffect(() => {
    const client = authClient();
    if (!client) { setSession(null); return; }
    let cancelled = false;
    (async () => {
      const token = window.location.hash.slice(1);
      if (TOKEN_RE.test(token)) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        try {
          const tokens = await functionAction<{ access_token: string; refresh_token: string }>('tovernetQuote.login', {
            slug, tokenHash: await sha256hex(token),
          });
          const { data, error } = await client.auth.setSession(tokens);
          if (error || !data.session) throw error ?? new Error('no session');
          // No `cancelled` check: the token is single-use in the address bar, so this result must land.
          identify(data.session, 'quote_link');
          track('quote_link_login', { quote_slug: slug });
          setSession(data.session);
          return;
        } catch {
          // Expired, paid or forwarded link: fall back to any existing session.
          track('quote_link_login_failed', { quote_slug: slug });
          if (!cancelled) setLinkFailed(true);
        }
      }
      const { data } = await client.auth.getSession();
      if (!cancelled) setSession(data.session ?? null);
    })();
    return () => { cancelled = true; };
  }, [slug]);

  const accessToken = useCallback(async () => {
    const { data } = await authClient()?.auth.getSession() ?? { data: { session: null } };
    return data.session?.access_token ?? null;
  }, []);

  if (session === undefined) return { state: 'loading' };
  if (!session?.user.email) return { state: 'anonymous', linkFailed };
  return { state: 'signed_in', email: session.user.email, accessToken };
}
