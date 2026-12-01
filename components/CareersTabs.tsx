'use client';
import { useEffect, useState, type ReactNode } from 'react';

/** Two tabs on /careers/: open roles and skills assessments. /careers/#assessments opens the second tab directly. */
export function CareersTabs({ roles, assessments }: { roles: ReactNode; assessments: ReactNode }) {
  const [tab, setTab] = useState<'roles' | 'assessments'>('roles');
  useEffect(() => {
    const sync = () => setTab(window.location.hash === '#assessments' ? 'assessments' : 'roles');
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const pick = (t: 'roles' | 'assessments') => {
    setTab(t);
    history.replaceState(null, '', t === 'assessments' ? '#assessments' : window.location.pathname);
  };
  return (
    <div>
      <div className="cr-tabs" role="tablist" aria-label="Careers">
        <button role="tab" id="tab-roles" aria-controls="panel-roles" aria-selected={tab === 'roles'} className={tab === 'roles' ? 'on' : ''} onClick={() => pick('roles')}>Open roles</button>
        <button role="tab" id="tab-assessments" aria-controls="panel-assessments" aria-selected={tab === 'assessments'} className={tab === 'assessments' ? 'on' : ''} onClick={() => pick('assessments')}>Assessments</button>
      </div>
      <div role="tabpanel" id="panel-roles" aria-labelledby="tab-roles" hidden={tab !== 'roles'}>{roles}</div>
      <div role="tabpanel" id="panel-assessments" aria-labelledby="tab-assessments" hidden={tab !== 'assessments'}>{assessments}</div>
    </div>
  );
}
