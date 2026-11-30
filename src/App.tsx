import { useCallback, useRef, useState } from 'react';
import { LanguageProvider, useLanguage } from '@/i18n/LanguageContext';
import { AuthProvider } from '@/lib/AuthContext';
import { Header } from '@/components/Header';
import { Hero, ServiceCards, HowItWorks, TrustPrivacy } from '@/components/Sections';
import { ChatPanel, HistorySidebar } from '@/components/Chat';
import { GuideScreen } from '@/components/GuideScreen';
import { DashboardScreen } from '@/components/DashboardScreen';
import { AuthScreen } from '@/components/AuthScreen';
import { DisclaimerBanner, Footer } from '@/components/Footer';
import { useConversations } from '@/hooks/useConversations';
import { useHashRoute } from '@/hooks/useHashRoute';
import type { ChatState } from '@/types';

function AppInner() {
  const { t, lang } = useLanguage();
  const [screen, navigate] = useHashRoute();
  const {
    conversations,
    active,
    activeId,
    setActiveId,
    newConversation,
    appendMessage,
    removeConversation,
    renameConversation,
    clearAll,
  } = useConversations(lang);

  const [selectedGuideService, setSelectedGuideService] = useState<string | null>(null);
  const chatStateRef = useRef<ChatState>({ awaitingDistrictFor: null, lastServiceId: null, district: null });

  const resetChatState = () => {
    chatStateRef.current = { awaitingDistrictFor: null, lastServiceId: null, district: null };
  };

  const handleNewChat = useCallback(() => {
    resetChatState();
    newConversation(lang);
    navigate('chat');
  }, [newConversation, lang, navigate]);

  const handleSelectConversation = useCallback(
    (id: string) => {
      setActiveId(id);
      resetChatState();
      navigate('chat');
    },
    [setActiveId, navigate]
  );

  const handleServiceSelect = useCallback(
    (serviceId: string) => {
      // Open the voice chat pre-seeded with a service question.
      const promptMap: Record<string, Record<string, string>> = {
        income: {
          gu: 'મારે આવકનો દાખલો કઢાવવો છે.',
          hi: 'मुझे आय प्रमाणपत्र बनवाना है।',
          en: 'I want to get an income certificate.',
        },
        caste: {
          gu: 'મારે જાતિનો દાખલો કઢાવવો છે.',
          hi: 'मुझे जाति प्रमाणपत्र बनवाना है।',
          en: 'I want to get a caste certificate.',
        },
        residence: {
          gu: 'મારે રહેઠાણનો દાખલો કઢાવવો છે.',
          hi: 'मुझे निवास प्रमाणपत्र बनवाना है।',
          en: 'I want to get a residence certificate.',
        },
        schemes: {
          gu: 'સરકારી યોજનાઓ બતાવો.',
          hi: 'सरकारी योजनाएँ बताइए।',
          en: 'Show me government schemes.',
        },
      };
      resetChatState();
      if (!active) {
        newConversation(lang);
      }
      const seed = promptMap[serviceId][lang];
      window.setTimeout(() => {
        // Re-read the active conversation after the state update above.
        const convoId = active?.id ?? null;
        if (convoId) {
          appendMessage(convoId, { sender: 'user', text: seed, lang });
        }
      }, 80);
      navigate('chat');
    },
    [active, appendMessage, newConversation, lang, navigate]
  );

  const handleGuideSelect = useCallback(
    (serviceId: string) => {
      setSelectedGuideService(serviceId);
      navigate('guide');
    },
    [navigate]
  );

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header current={screen} navigate={navigate} />
      <main className="flex-1">
        {screen === 'home' && (
          <>
            <Hero onVoiceHintClick={() => navigate('chat')} />
            <DisclaimerBanner />
            <ServiceCards onSelect={handleServiceSelect} />
            <HowItWorks />
            <TrustPrivacy />
          </>
        )}

        {screen === 'chat' && (
          <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
              <div className="order-2 lg:order-1">
                <HistorySidebar
                  conversations={conversations}
                  activeId={activeId}
                  onSelect={handleSelectConversation}
                  onNewChat={handleNewChat}
                  onRename={renameConversation}
                  onDelete={removeConversation}
                  onClearAll={clearAll}
                />
              </div>
              <div className="order-1 lg:order-2">
                <ChatPanel
                  conversation={active}
                  chatStateRef={chatStateRef}
                  onNewChat={handleNewChat}
                  onAppendMessage={appendMessage}
                  onDeleteConversation={removeConversation}
                />
              </div>
            </div>
          </section>
        )}

        {screen === 'guide' && <GuideScreen selectedService={selectedGuideService} />}
        {screen === 'dashboard' && <DashboardScreen navigate={navigate} />}
        {screen === 'signin' && <AuthScreen mode="signin" navigate={navigate} />}
        {screen === 'signup' && <AuthScreen mode="signup" navigate={navigate} />}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppInner />
      </AuthProvider>
    </LanguageProvider>
  );
}
