import { useState } from 'react';
import { useMigration } from './hooks/useMigration';
import { extractPayloadFromUrl } from './hooks/useSharePlan';
import { AppShell } from './components/layout/AppShell';
import { ImportPage } from './components/share/ImportPage';
import type { SharePayload } from './types';

const incomingPayload: SharePayload | null = extractPayloadFromUrl();

export function App() {
  useMigration();
  const [pendingImport, setPendingImport] = useState<SharePayload | null>(incomingPayload);

  if (pendingImport) {
    return (
      <ImportPage
        payload={pendingImport}
        onAccept={() => setPendingImport(null)}
        onDecline={() => {
          setPendingImport(null);
          const url = new URL(window.location.href);
          url.searchParams.delete('plan');
          window.history.replaceState({}, '', url.toString());
        }}
      />
    );
  }

  return <AppShell />;
}
