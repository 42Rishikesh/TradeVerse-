"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MessageSquare, Send, Search, ArrowLeft, Loader2,
  User, Clock, Check, CheckCheck, Phone, Video, MoreVertical,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/store/auth-store";

interface Conversation {
  user: { id: string; firstName: string; lastName: string; email: string; avatar: string | null; company: string | null };
  lastMessage: { content: string; createdAt: string; senderId: string };
  unreadCount: number;
  messageCount: number;
}

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export default function MessagesPage() {
  const { user: authUser } = useAuthStore();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [chatLoading, setChatLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load conversations
  useEffect(() => {
    fetch("/api/messages")
      .then((r) => r.json())
      .then((data) => setConversations(data.conversations || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Load chat when selecting a conversation
  useEffect(() => {
    if (!selectedUserId) return;
    setChatLoading(true);
    fetch(`/api/messages/${selectedUserId}`)
      .then((r) => r.json())
      .then((data) => {
        setSelectedUser(data.user);
        setChatMessages(data.messages || []);
      })
      .catch(() => {})
      .finally(() => setChatLoading(false));
  }, [selectedUserId]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  // Poll for new messages every 5 seconds
  useEffect(() => {
    if (!selectedUserId) return;
    const interval = setInterval(() => {
      fetch(`/api/messages/${selectedUserId}`)
        .then((r) => r.json())
        .then((data) => setChatMessages(data.messages || []))
        .catch(() => {});
    }, 5000);
    return () => clearInterval(interval);
  }, [selectedUserId]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedUserId || sending) return;

    setSending(true);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ receiverId: selectedUserId, content: newMessage.trim() }),
      });
      if (res.ok) {
        const data = await res.json();
        setChatMessages((prev) => [...prev, data.message]);
        setNewMessage("");
        // Update conversation list
        setConversations((prev) =>
          prev.map((c) =>
            c.user.id === selectedUserId
              ? { ...c, lastMessage: data.message, messageCount: c.messageCount + 1 }
              : c
          )
        );
      }
    } catch {}
    setSending(false);
  };

  const filteredConversations = conversations.filter((c) => {
    if (!searchQuery) return true;
    const name = `${c.user.firstName} ${c.user.lastName} ${c.user.company || ""}`.toLowerCase();
    return name.includes(searchQuery.toLowerCase());
  });

  const formatTime = (dateStr: string) => {
    const d = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    if (diff < 86400000) return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    if (diff < 604800000) return d.toLocaleDateString("en-US", { weekday: "short" });
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <div className="h-[calc(100vh-80px)] flex bg-white rounded-2xl border border-border overflow-hidden">
      {/* Conversation List */}
      <div className={cn(
        "w-full md:w-80 lg:w-96 border-r border-border flex flex-col shrink-0",
        selectedUserId ? "hidden md:flex" : "flex"
      )}>
        {/* Header */}
        <div className="p-4 border-b border-border">
          <h1 className="text-xl font-bold text-foreground mb-3">Messages</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-xl text-sm outline-none focus:border-primary"
            />
          </div>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : filteredConversations.length === 0 ? (
            <div className="text-center py-12 px-4">
              <MessageSquare className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="font-medium text-foreground">No conversations yet</p>
              <p className="text-sm text-muted-foreground mt-1">Messages from suppliers and buyers will appear here</p>
            </div>
          ) : (
            filteredConversations.map((conv) => (
              <button
                key={conv.user.id}
                onClick={() => setSelectedUserId(conv.user.id)}
                className={cn(
                  "w-full flex items-start gap-3 p-4 hover:bg-muted/50 transition-colors text-left border-b border-border/50",
                  selectedUserId === conv.user.id && "bg-primary/5 border-l-2 border-l-primary"
                )}
              >
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shrink-0">
                  <span className="text-white text-sm font-semibold">
                    {conv.user.firstName?.[0]}{conv.user.lastName?.[0]}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="font-semibold text-foreground text-sm truncate">
                      {conv.user.firstName} {conv.user.lastName}
                    </p>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {conv.lastMessage?.createdAt ? formatTime(conv.lastMessage.createdAt) : ""}
                    </span>
                  </div>
                  {conv.user.company && (
                    <p className="text-xs text-muted-foreground mb-0.5">{conv.user.company}</p>
                  )}
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground truncate max-w-[180px]">
                      {conv.lastMessage?.content || "No messages"}
                    </p>
                    {conv.unreadCount > 0 && (
                      <span className="ml-2 w-5 h-5 rounded-full bg-primary text-white text-[10px] flex items-center justify-center font-bold shrink-0">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className={cn(
        "flex-1 flex flex-col",
        !selectedUserId ? "hidden md:flex" : "flex"
      )}>
        {!selectedUserId ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-8 w-8 text-blue-500" />
              </div>
              <p className="font-semibold text-foreground text-lg">Select a conversation</p>
              <p className="text-sm text-muted-foreground mt-1">Choose a conversation from the list to start messaging</p>
            </div>
          </div>
        ) : (
          <>
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedUserId(null)}
                  className="md:hidden p-1.5 hover:bg-muted rounded-lg"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <span className="text-white text-xs font-semibold">
                    {selectedUser?.firstName?.[0]}{selectedUser?.lastName?.[0]}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {selectedUser?.firstName} {selectedUser?.lastName}
                  </p>
                  <p className="text-xs text-green-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Online
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground"><Phone className="h-4 w-4" /></button>
                <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground"><Video className="h-4 w-4" /></button>
                <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground"><MoreVertical className="h-4 w-4" /></button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-muted/20">
              {chatLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : chatMessages.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-sm text-muted-foreground">No messages yet. Say hello! 👋</p>
                </div>
              ) : (
                chatMessages.map((msg, i) => {
                  const isMine = msg.senderId === authUser?.id;
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(i * 0.03, 0.3) }}
                      className={cn("flex", isMine ? "justify-end" : "justify-start")}
                    >
                      <div className={cn(
                        "max-w-[75%] px-4 py-2.5 rounded-2xl text-sm",
                        isMine
                          ? "bg-primary text-white rounded-br-md"
                          : "bg-white border border-border text-foreground rounded-bl-md"
                      )}>
                        <p>{msg.content}</p>
                        <div className={cn(
                          "flex items-center justify-end gap-1 mt-1",
                          isMine ? "text-blue-100" : "text-muted-foreground"
                        )}>
                          <span className="text-[10px]">{formatTime(msg.createdAt)}</span>
                          {isMine && (
                            msg.isRead
                              ? <CheckCheck className="h-3 w-3" />
                              : <Check className="h-3 w-3" />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <form onSubmit={handleSend} className="p-4 border-t border-border bg-white">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim() || sending}
                  className="p-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
