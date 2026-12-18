import React, { lazy, Suspense, useState } from 'react';
import { MessageSquare } from 'lucide-react';

const ChatBot = lazy(() => import('./ChatBot'));

export default function ChatBotLauncher() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {hasOpened && (
        <div className={isOpen ? '' : 'hidden'}>
          <Suspense fallback={<div className="w-80 sm:w-96 h-[460px]" role="status" aria-label="Loading chat" />}>
            <ChatBot onClose={() => setIsOpen(false)} />
          </Suspense>
        </div>
      )}
      {!isOpen && (
        <button
          onClick={() => {
            setHasOpened(true);
            setIsOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-3 bg-[#0A4E9B] hover:bg-[#073b77] text-white rounded-full shadow-2xl transition hover:scale-105 group border-2 border-white/40"
          title="Chat with Arpran Stone Concierge"
        >
          <MessageSquare className="w-5 h-5 text-cyan-300" />
          <span className="text-xs font-bold tracking-wider hidden sm:inline">Stone Inquiry</span>
        </button>
      )}
    </div>
  );
}
