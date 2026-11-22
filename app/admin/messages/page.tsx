"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: string;
  is_resolved: boolean;
  created_at: string;
}

export default function MessagesAdminPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, []);

  async function fetchMessages() {
    setLoading(true);
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) setMessages(data);
    setLoading(false);
  }

  async function updateStatus(id: number, updates: Partial<ContactMessage>) {
    setUpdating(true);
    await supabase.from("contact_messages").update(updates).eq("id", id);
    await fetchMessages();
    if (selected?.id === id) {
      setSelected((prev) => prev ? { ...prev, ...updates } : null);
    }
    setUpdating(false);
  }

  const filtered = messages.filter((m) => {
    const matchesSearch =
      !search ||
      m.name?.toLowerCase().includes(search.toLowerCase()) ||
      m.email?.toLowerCase().includes(search.toLowerCase()) ||
      m.subject?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filterStatus === "all" ||
      (filterStatus === "unread" && m.status === "unread") ||
      (filterStatus === "read" && m.status === "read") ||
      (filterStatus === "resolved" && m.is_resolved);

    return matchesSearch && matchesFilter;
  });

  const unreadCount = messages.filter((m) => m.status === "unread").length;

  return (
    <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-widest text-[#1a5c2a] font-semibold">Admin</p>
          <h1 className="text-3xl font-bold text-gray-900 mt-1">Contact Messages</h1>
          {unreadCount > 0 && (
            <p className="text-sm text-amber-600 mt-1 font-medium">
              {unreadCount} unread {unreadCount === 1 ? "message" : "messages"}
            </p>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by name, email or subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#1a5c2a] focus:ring-2 focus:ring-[#1a5c2a]/20"
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-[#1a5c2a]"
        >
          <option value="all">All Messages</option>
          <option value="unread">Unread</option>
          <option value="read">Read</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      <div className={`flex gap-6 ${selected ? "lg:grid lg:grid-cols-2" : ""}`}>

        {/* Messages List */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl border p-5 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
              <div className="text-4xl mb-3">✉️</div>
              <p className="text-gray-500">No messages found.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((msg) => (
                <button
                  key={msg.id}
                  onClick={() => updateStatus(msg.id, { status: "read" }).then(() => setSelected(msg))}
                  className={`w-full text-left bg-white rounded-xl border p-5 hover:border-[#1a5c2a]/30 hover:shadow-sm transition ${
                    selected?.id === msg.id ? "border-[#1a5c2a] shadow-sm" : "border-gray-100"
                  } ${msg.status === "unread" ? "bg-green-50/30" : ""}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      {msg.status === "unread" && (
                        <span className="w-2 h-2 rounded-full bg-[#1a5c2a] mt-2 flex-shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-gray-900 text-sm">{msg.name}</span>
                          {msg.is_resolved && (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Resolved</span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">{msg.email}</p>
                        <p className="text-sm text-gray-700 font-medium mt-1 truncate">{msg.subject}</p>
                        <p className="text-xs text-gray-400 mt-1 truncate">{msg.message}</p>
                      </div>
                    </div>
                    <time className="text-xs text-gray-400 flex-shrink-0">
                      {new Date(msg.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </time>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Message Detail */}
        {selected && (
          <div className="hidden lg:block min-w-0">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-7 sticky top-6">

              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-gray-900 text-lg">Message Detail</h2>
                <button
                  onClick={() => setSelected(null)}
                  className="text-gray-400 hover:text-gray-600 text-xl"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">From</p>
                  <p className="font-semibold text-gray-900 mt-1">{selected.name}</p>
                  <p className="text-sm text-gray-500">{selected.email}</p>
                  {selected.phone && <p className="text-sm text-gray-500">{selected.phone}</p>}
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">Subject</p>
                  <p className="font-semibold text-gray-900 mt-1">{selected.subject}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">Message</p>
                  <p className="text-gray-700 text-sm leading-7 mt-1 whitespace-pre-wrap">{selected.message}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">Received</p>
                  <p className="text-sm text-gray-600 mt-1">
                    {new Date(selected.created_at).toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
                <button
                  onClick={() => updateStatus(selected.id, { status: selected.status === "unread" ? "read" : "unread" })}
                  disabled={updating}
                  className="flex-1 border border-gray-300 text-gray-700 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition disabled:opacity-50"
                >
                  {selected.status === "unread" ? "✅ Mark as Read" : "📩 Mark as Unread"}
                </button>
                <button
                  onClick={() => updateStatus(selected.id, { is_resolved: !selected.is_resolved })}
                  disabled={updating}
                  className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-medium transition disabled:opacity-50 ${
                    selected.is_resolved
                      ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      : "bg-[#1a5c2a] text-white hover:bg-[#0f3a19]"
                  }`}
                >
                  {selected.is_resolved ? "↩️ Reopen" : "✔️ Mark Resolved"}
                </button>
              </div>

              <a
                href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`}
                className="mt-3 w-full flex items-center justify-center gap-2 border border-[#1a5c2a] text-[#1a5c2a] px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-green-50 transition"
              >
                📧 Reply via Email
              </a>

            </div>
          </div>
        )}

      </div>

      {/* Mobile detail modal */}
      {selected && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white rounded-t-2xl w-full max-h-[85vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-gray-900">Message Detail</h2>
              <button onClick={() => setSelected(null)} className="text-xl text-gray-400">✕</button>
            </div>
            <div className="space-y-3 mb-5 text-sm">
              <p><span className="font-semibold">From:</span> {selected.name} ({selected.email})</p>
              {selected.phone && <p><span className="font-semibold">Phone:</span> {selected.phone}</p>}
              <p><span className="font-semibold">Subject:</span> {selected.subject}</p>
              <p className="text-gray-700 leading-7">{selected.message}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => updateStatus(selected.id, { is_resolved: !selected.is_resolved })}
                className="flex-1 bg-[#1a5c2a] text-white py-3 rounded-xl text-sm font-medium"
              >
                {selected.is_resolved ? "Reopen" : "Mark Resolved"}
              </button>
              <button onClick={() => setSelected(null)} className="flex-1 border border-gray-300 py-3 rounded-xl text-sm">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
