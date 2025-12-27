import { useState } from 'react';
import { AppProvider } from './store/AppStore';
import Layout from './components/Layout';
import FamilyHub from './components/FamilyHub';
import WeeklyPlan from './components/WeeklyPlan';
import GroceryList from './components/GroceryList';

function AppContent() {
  const [activeTab, setActiveTab] = useState('plan'); // Default to Weekly Plan

  const renderContent = () => {
    switch (activeTab) {
      case 'hub':
        return <FamilyHub />;
      case 'plan':
        return <WeeklyPlan />;
      case 'shop':
        return <GroceryList />;
      default:
        return <WeeklyPlan />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
