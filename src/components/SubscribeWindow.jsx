import { useState } from 'react';
import { Window } from './Window';

// Public, insert-only key: row-level security lets it add a subscriber but never read the list.
const SUPABASE_URL = 'https://egdxjnyfluodhwbhyyfe.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_LdwdvZztu5HsbGdamNE8Rw_vDN_bW9M';

async function saveSubscriber(email) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/newsletter_subscribers`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({ email: email.trim() }),
  });
  // 409 means this address is already subscribed, which is a success for the visitor.
  if (!res.ok && res.status !== 409) {
    throw new Error(`Subscribe failed: ${res.status}`);
  }
}

export function SubscribeWindow({ windowProps, onSuccess }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | saving | done | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || status === 'saving') return;
    setStatus('saving');
    try {
      await saveSubscriber(email);
      setStatus('done');
      window.gtag?.('event', 'sign_up', { method: 'newsletter' });
      onSuccess?.(email);
    } catch {
      setStatus('error');
    }
  };

  return (
    <Window {...windowProps} className="form-window">
      {status === 'done' ? (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <h2 style={{ fontFamily: 'var(--font-chicago)', marginBottom: '16px' }}>
            Thanks for subscribing!
          </h2>
          <p style={{ fontFamily: 'var(--font-geneva)' }}>
            You&apos;ll hear from me soon.
          </p>
        </div>
      ) : (
        <form className="mac-form" onSubmit={handleSubmit}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-chicago)', marginBottom: '8px' }}>
              Newsletter
            </h2>
            <p style={{ fontFamily: 'var(--font-geneva)', marginBottom: '16px', fontSize: '12px' }}>
              Get updates on product management, side projects, and occasional cocktail recipes.
            </p>
          </div>
          <div>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              disabled={status === 'saving'}
            />
          </div>
          {status === 'error' && (
            <p role="alert" style={{ fontFamily: 'var(--font-geneva)', fontSize: '12px', marginTop: '8px' }}>
              Something went wrong. Please try again in a moment.
            </p>
          )}
          <div style={{ textAlign: 'center', marginTop: '8px' }}>
            <button type="submit" className="mac-button primary" disabled={status === 'saving'}>
              {status === 'saving' ? 'Subscribing…' : 'Subscribe'}
            </button>
          </div>
        </form>
      )}
    </Window>
  );
}
