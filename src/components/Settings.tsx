import Icon from './Icon';
import { useCallback, useRef, useState } from 'react';
import {
  emptyProgress,
  importProgress,
  loadProgress,
  updateProgress,
} from '../lib/store';
import Modal from './Modal';
export default function Settings() {
  const file = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const close = useCallback(() => setConfirm(false), []);
  async function download() {
    const data = await loadProgress();
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }),
    );
    const a = document.createElement('a');
    a.href = url;
    a.download = `gatetolife-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setError(false);
    setMessage('Your backup is ready. Keep it somewhere you can find it.');
  }
  return (
    <div className="settings-stack">
      <section className="panel">
        <h2>Your progress belongs to you.</h2>
        <p>
          Attempts, notes, bookmarks, and sessions are saved in this browser.
          Export a backup before clearing browser data or moving to another
          device. Importing merges records without duplicating attempts; newer
          notes and bookmark choices win.
        </p>
        <div className="feature-actions">
          <button className="button primary" onClick={download}>
            <Icon name="download" size={17} />
            Export backup
          </button>
          <button className="button" onClick={() => file.current?.click()}>
            <Icon name="upload" size={17} />
            Import backup
          </button>
          <input
            className="sr-only"
            ref={file}
            type="file"
            accept=".json,application/json"
            aria-label="Import progress backup"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                if (f.size > 10_000_000)
                  throw new Error('Choose a backup smaller than 10 MB.');
                await importProgress(await f.text());
                setError(false);
                setMessage(
                  'Backup imported. Your existing progress and notes have been kept.',
                );
              } catch (err) {
                setError(true);
                setMessage(
                  err instanceof Error
                    ? err.message
                    : 'Could not read that backup. Your existing progress is safe.',
                );
              }
              e.target.value = '';
            }}
          />
        </div>
        {message && (
          <div
            className={`notice ${error ? 'warning' : ''}`}
            role={error ? 'alert' : 'status'}
          >
            {message}
          </div>
        )}
      </section>
      <section className="panel">
        <h2>Light or dark. Your call.</h2>
        <p>
          The switch at the top of every page changes the theme in one click. We
          remember your choice. Before you choose, the site follows your
          device’s setting.
        </p>
        <div className="feature-actions">
          <button
            className="button"
            onClick={() => {
              try {
                localStorage.removeItem('gtl-theme');
              } catch {}
              location.reload();
            }}
          >
            Follow device theme
          </button>
        </div>
      </section>
      <section className="panel">
        <h2>A completely fresh page</h2>
        <p>
          Resetting removes all attempts, notes, bookmarks, and sessions from
          this browser. It does not remove downloaded backups. Export one first
          if you might want this progress later.
        </p>
        <div className="feature-actions">
          <button className="button danger" onClick={() => setConfirm(true)}>
            Reset local progress
          </button>
        </div>
      </section>
      {confirm && (
        <Modal title="Clear your study history?" onClose={close}>
          <p>
            All locally saved progress, notes, bookmarks, and sessions will be
            removed. This cannot be undone without a backup.
          </p>
          <div className="feature-actions">
            <button className="button" onClick={close}>
              Keep my progress
            </button>
            <button
              className="button danger"
              onClick={async () => {
                await updateProgress(() => emptyProgress());
                setConfirm(false);
                setError(false);
                setMessage(
                  'Your local progress has been reset. A fresh page is waiting.',
                );
              }}
            >
              Clear all progress
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
