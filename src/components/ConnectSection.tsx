import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { RESUME_PATH } from '../lib/nav';

type CopyState = 'idle' | 'copying' | 'copied' | 'error';

const copyLabels: Record<CopyState, string> = {
  idle: 'Copy email',
  copying: 'Copying…',
  copied: 'Copied',
  error: 'Try copy again'
};

export default function ConnectSection() {
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const resetTimer = useRef<ReturnType<typeof setTimeout>>();
  const copying = useRef(false);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const copyEmail = async () => {
    if (copying.current) return;
    clearTimeout(resetTimer.current);
    copying.current = true;
    setCopyState('copying');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(profile.contacts.email);
      setCopyState('copied');
      resetTimer.current = setTimeout(() => setCopyState('idle'), 2500);
    } catch {
      setCopyState('error');
    } finally {
      copying.current = false;
    }
  };

  return (
    <section id="connect" className="contact-bar" aria-labelledby="connect-heading">
      <div className="contact-bar__intro">
        <h2 id="connect-heading">Build something with me.</h2>
        <p className="contact-bar__lede">
          Agent systems, Arabic AI, model infrastructure, and applied machine learning.
        </p>
      </div>

      <div className="contact-bar__detail">
        <a className="contact-bar__email" href={`mailto:${profile.contacts.email}`}>
          {profile.contacts.email}
        </a>
        <div className="contact-links">
          <div className="copy-email-group">
            <button
              type="button"
              className="copy-email"
              data-state={copyState}
              aria-busy={copyState === 'copying'}
              aria-describedby="copy-email-status copy-email-address"
              onClick={copyEmail}
            >
              {copyLabels[copyState]}
            </button>
            <p id="copy-email-status" className="copy-email__status" role="status" aria-live="polite" aria-atomic="true">
              {copyState === 'copying' && 'Copying email address.'}
              {copyState === 'copied' && 'Email address copied.'}
              {copyState === 'error' && 'Copy failed. Select the address below to copy it manually.'}
            </p>
            <span id="copy-email-address" className="copy-email__address">{profile.contacts.email}</span>
          </div>
          <a
            href={profile.contacts.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile, opens in a new tab"
          >
            LinkedIn
          </a>
          <a
            href={profile.contacts.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile, opens in a new tab"
          >
            GitHub
          </a>
          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume PDF, opens in a new tab"
          >
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}
