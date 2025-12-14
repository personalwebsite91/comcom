import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { CommunityGrid } from './components/CommunityGrid';
import { CommunityDetail } from './components/CommunityDetail';
import { FloatingMenu } from './components/FloatingMenu';
import { IncubatorModal, NotificationModal, DataControlModal } from './components/Modals';
import { Community, ViewState } from './types';

export default function App() {
  const [viewState, setViewState] = useState<ViewState>(ViewState.DASHBOARD);
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  
  const [activeModal, setActiveModal] = useState<'incubator' | 'notifications' | 'data' | null>(null);

  const handleSelectCommunity = (community: Community) => {
    setSelectedCommunity(community);
    setViewState(ViewState.COMMUNITY_DETAIL);
  };

  const handleBackToDashboard = () => {
    setViewState(ViewState.DASHBOARD);
    setSelectedCommunity(null);
  };

  return (
    <>
      <Layout
        onOpenIncubator={() => setActiveModal('incubator')}
        onOpenNotifications={() => setActiveModal('notifications')}
        onOpenDataControl={() => setActiveModal('data')}
      >
        {viewState === ViewState.DASHBOARD ? (
          <CommunityGrid onSelectCommunity={handleSelectCommunity} />
        ) : (
          selectedCommunity && (
            <CommunityDetail 
              community={selectedCommunity} 
              onBack={handleBackToDashboard} 
            />
          )
        )}
      </Layout>

      <FloatingMenu />

      <IncubatorModal 
        isOpen={activeModal === 'incubator'} 
        onClose={() => setActiveModal(null)} 
      />
      <NotificationModal 
        isOpen={activeModal === 'notifications'} 
        onClose={() => setActiveModal(null)} 
      />
      <DataControlModal 
        isOpen={activeModal === 'data'} 
        onClose={() => setActiveModal(null)} 
      />
    </>
  );
}
