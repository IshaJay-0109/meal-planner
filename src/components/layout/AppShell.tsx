import { useState } from 'react';
import type { Tab } from '../../types';
import { Header } from './Header';
import { TabBar } from './TabBar';
import { TodayTab } from '../today/TodayTab';
import { PlannerTab } from '../planner/PlannerTab';
import { LibraryTab } from '../library/LibraryTab';
import { ShoppingTab } from '../shopping/ShoppingTab';
import { SettingsTab } from './SettingsTab';
import { ShareModal } from '../share/ShareModal';

export function AppShell() {
  const [tab, setTab] = useState<Tab>('today');
  const [shareOpen, setShareOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Header onShare={() => setShareOpen(true)} />
      <TabBar active={tab} onChange={setTab} />
      <main className="max-w-5xl mx-auto px-4 py-5">
        {tab === 'today'    && <TodayTab />}
        {tab === 'planner'  && <PlannerTab />}
        {tab === 'library'  && <LibraryTab />}
        {tab === 'shopping' && <ShoppingTab />}
        {tab === 'settings' && <SettingsTab />}
      </main>
      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} />
    </div>
  );
}
