"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const Chatbot = dynamic(() => import('@/components/chatbot').then(mod => mod.Chatbot), {
  ssr: false,
  loading: () => <div className="fixed bottom-4 right-4 z-50"><Skeleton className="w-16 h-16 rounded-full" /></div>
});

export function ChatbotLoader() {
  return <Chatbot />;
}
