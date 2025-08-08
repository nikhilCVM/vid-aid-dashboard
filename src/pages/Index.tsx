import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { WelcomeSection } from '@/components/WelcomeSection';
import { TrendsSection } from '@/components/TrendsSection';
import { ScriptGeneratorCard } from '@/components/ScriptGeneratorCard';
import { ThumbnailGeneratorCard } from '@/components/ThumbnailGeneratorCard';
import { HashtagGeneratorCard } from '@/components/HashtagGeneratorCard';
import { ThumbnailEditingCard } from '@/components/ThumbnailEditingCard';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      <div className="md:ml-64 transition-all duration-300">
        <Header />
        
        <main className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Panel */}
            <div className="lg:col-span-4 space-y-6">
              <WelcomeSection />
              <TrendsSection />
            </div>
            
            {/* Main Content Area */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <ScriptGeneratorCard />
                <ThumbnailGeneratorCard />
                <HashtagGeneratorCard />
                <ThumbnailEditingCard />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
