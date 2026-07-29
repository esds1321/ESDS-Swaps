"use client";

import { useCallback, useState } from "react";

import AIChatSidebar from "./AIChatSidebar";
import AIChatWindow from "./AIChatWindow";

import { useChat } from "@/app/features/Component/ai/hooks/useChat";

import { useAIChatGuard } from "../hooks/useAIChatGuard";
import { useAISignature } from "../hooks/useAISignature";

import ConnectWalletModal from "../modal/ConnectWalletModal";
import PaymentModal from "../modal/PaymentModal";

import { AI_PROMPTS } from "../agents/prompts";

import type { ChatSession } from "@/app/features/Component/ai/types";

import AIQuickPanel from "../dashboard/AIQuickPanel";

export default function AIChat() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [connectModalOpen, setConnectModalOpen] = useState(false);


  const guard = useAIChatGuard();
  const { signMessage, isSigning } = useAISignature();

const {
  sessions,
  activeSessionId,
  messages,
  input,
  currentAgent,
  isThinking,

  paymentRequired,
  closePaymentModal,

  createNewChat,
  setActiveSessionId,
  renameSession,
  deleteSession,
  duplicateSession,
  pinSession,
  exportSession,

  setInput,
  setCurrentAgent,

  handleSend,
} = useChat();

  const loading = guard.loading || isSigning || isThinking;

  /* -------------------------------------------------------------------------- */
  /* Sidebar                                                                    */
  /* -------------------------------------------------------------------------- */

  const closeSidebar = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  const openSidebar = useCallback(() => {
    setSidebarOpen(true);
  }, []);

  /* -------------------------------------------------------------------------- */
  /* Session                                                                    */
  /* -------------------------------------------------------------------------- */

  const handleSelectSession = useCallback(
    (id: string) => {
      setActiveSessionId(id);
      closeSidebar();
    },
    [setActiveSessionId, closeSidebar]
  );

  const handleNewChat = useCallback(() => {
    createNewChat();
    closeSidebar();
  }, [createNewChat, closeSidebar]);

  /* -------------------------------------------------------------------------- */
  /* Agent                                                                      */
  /* -------------------------------------------------------------------------- */

  const handleToolClick = useCallback(
    (agent: keyof typeof AI_PROMPTS) => {
      const prompt = AI_PROMPTS[agent];
      if (!prompt) return;

      setCurrentAgent(agent);
      setInput(prompt.prompt);
      closeSidebar();
    },
    [closeSidebar, setCurrentAgent, setInput]
  );

  /* -------------------------------------------------------------------------- */
  /* Export                                                                     */
  /* -------------------------------------------------------------------------- */

  const handleExport = useCallback(
    (session: ChatSession) => {
      exportSession(session);
    },
    [exportSession]
  );

  /* -------------------------------------------------------------------------- */
  /* Protected Send                                                             */
  /* -------------------------------------------------------------------------- */

  const handleProtectedSend = useCallback(
    async (message: string) => {
      if (loading) return;

      if (guard.needsWallet) {
        setConnectModalOpen(true);
        return;
      }

if (guard.needsCredits) {
  return;
}

      if (!guard.canChat) return;

      try {
        await signMessage();
      } catch {
        return;
      }

      await handleSend(message);
    },
    [loading, guard, signMessage, handleSend]
  );

  /* -------------------------------------------------------------------------- */

  const placeholder = guard.needsWallet
    ? "Connect your wallet to use ESDS AI..."
    : guard.needsCredits
    ? "Purchase AI Credits to continue..."
    : "Ask ESDS AI anything...";

  return (
    <section
      className="
        relative
        flex
        h-full
        w-full
        overflow-hidden
        bg-white
        dark:bg-[#0B1121]
        md:rounded-2xl
        md:border
        md:border-slate-200
        dark:md:border-slate-800
        md:shadow-xl
      "
    >
      {sidebarOpen && (
        <div
          className="
            fixed
            inset-0
            z-40
            bg-black/50
            backdrop-blur-sm
            md:hidden
          "
          onClick={closeSidebar}
        />
      )}

      {/* SIDEBAR COMPONENT */}
      <aside
        className={`
          fixed
          inset-y-0
          left-0
          z-50
          w-[290px]
          border-r
          border-slate-200
          dark:border-slate-800
          bg-slate-50
          dark:bg-[#060913]
          transition-transform
          duration-300
          md:static
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <AIChatSidebar
          sessions={sessions}
          activeSessionId={activeSessionId}
          onSelect={handleSelectSession}
          onNewChat={handleNewChat}
          onRename={renameSession}
          onDelete={deleteSession}
          onDuplicate={duplicateSession}
          onPin={pinSession}
          onExport={handleExport}
          onToolClick={handleToolClick}
        />
      </aside>

      {/* MAIN CONTENT AREA */}
      <main
        className="
          flex
          min-w-0
          flex-1
          flex-col
          overflow-hidden
          bg-white
          dark:bg-[#0B1121]
        "
      >
        {/* Konten Utama disusun Vertikal secara Bersih */}
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          
          {/* Panel Atas */}
          <AIQuickPanel onOpenAgents={openSidebar} />

          {/* Hanya Ada SATU Chat Window */}
          <div className="flex-1 min-h-0 overflow-hidden">
            <AIChatWindow
              messages={messages}
              input={input}
              currentAgent={currentAgent}
              isThinking={loading}
              disabled={!guard.canChat}
              placeholder={placeholder}
              onInputChange={setInput}
              onSend={handleProtectedSend}
            />
          </div>
          
        </div>
      </main>

      {/* MODALS */}
      <ConnectWalletModal
        open={connectModalOpen}
        onClose={() => setConnectModalOpen(false)}
      />

<PaymentModal
  open={paymentRequired}
  onClose={closePaymentModal}
/>
    </section>
  );
}