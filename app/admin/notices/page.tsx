"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface Notice {
  id: number;
  title: string;
  description: string;
  notice_date: string;
}

export default function AdminNotices() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState<number | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [noticeDate, setNoticeDate] = useState("");

  useEffect(() => {
    fetchNotices();
  }, []);

  async function fetchNotices() {
    setLoading(true);

    const { data, error } = await supabase
      .from("notices")
      .select("*")
      .order("notice_date", { ascending: false });

    if (!error && data) {
      setNotices(data);
    }

    setLoading(false);
  }

  async function saveNotice(e: React.FormEvent) {
    e.preventDefault();

    if (!title || !description || !noticeDate) {
      alert("Please complete all fields.");
      return;
    }

    if (editingId) {
      const { error } = await supabase
        .from("notices")
        .update({
          title,
          description,
          notice_date: noticeDate,
        })
        .eq("id", editingId);

      if (error) {
        alert(error.message);
        return;
      }
    } else {
      const { error } = await supabase
        .from("notices")
        .insert([
          {
            title,
            description,
            notice_date: noticeDate,
          },
        ]);

      if (error) {
        alert(error.message);
        return;
      }
    }

    setEditingId(null);
    setTitle("");
    setDescription("");
    setNoticeDate("");

    fetchNotices();
  }

  async function deleteNotice(id: number) {
    const confirmDelete = window.confirm(
      "Delete this notice?"
    );

    if (!confirmDelete) return;

    await supabase
      .from("notices")
      .delete()
      .eq("id", id);

    fetchNotices();
  }

  function editNotice(notice: Notice) {
    setEditingId(notice.id);
    setTitle(notice.title);
    setDescription(notice.description);
    setNoticeDate(notice.notice_date);
  }

  if (loading) {
    return (
      <div className="p-10 flex justify-center items-center">
        Loading notices...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8">

      <h1 className="text-4xl font-bold text-[#1a5c2a] mb-8">
        Manage Notices
      </h1>

      <div className="bg-white rounded-3xl shadow border p-8 mb-12">

        <h2 className="text-2xl font-bold text-[#1a5c2a] mb-6">
          {editingId ? "Edit Notice" : "Create Notice"}
        </h2>

        <form
          onSubmit={saveNotice}
          className="space-y-6"
        >
            <div className="grid md:grid-cols-2 gap-6">

  <div>

    <label className="block mb-2 font-medium">
      Notice Title
    </label>

    <input
      type="text"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-[#1a5c2a] outline-none"
      placeholder="Enter notice title"
      required
    />

  </div>

  <div>

    <label className="block mb-2 font-medium">
      Notice Date
    </label>

    <input
      type="date"
      value={noticeDate}
      onChange={(e) => setNoticeDate(e.target.value)}
      className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-[#1a5c2a] outline-none"
      required
    />

  </div>

</div>

<div>

  <label className="block mb-2 font-medium">
    Description
  </label>

  <textarea
    rows={5}
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-[#1a5c2a] outline-none"
    placeholder="Write the notice description..."
    required
  />

</div>

<div className="flex gap-4">

  <button
    type="submit"
    className="bg-[#1a5c2a] text-white px-8 py-3 rounded-xl hover:bg-[#0f3a19] transition"
  >
    {editingId ? "Update Notice" : "Publish Notice"}
  </button>

  {editingId && (
    <button
      type="button"
      onClick={() => {
        setEditingId(null);
        setTitle("");
        setDescription("");
        setNoticeDate("");
      }}
      className="border border-gray-400 px-8 py-3 rounded-xl hover:bg-gray-100 transition"
    >
      Cancel
    </button>
  )}

</div>

</form>

</div>

<div className="bg-white rounded-3xl shadow border overflow-hidden">

  <div className="bg-[#1a5c2a] text-white px-8 py-5">

    <h2 className="text-2xl font-bold">
      Published Notices
    </h2>

  </div>

  {notices.length === 0 ? (

    <div className="p-10 text-center text-gray-500">
      No notices have been published yet.
    </div>

  ) : (

    <div className="divide-y">

      {notices.map((notice) => (

        <div
          key={notice.id}
          className="p-8 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6 hover:bg-gray-50 transition"
        >

          <div className="flex-1">

            <p className="text-sm text-gray-500 mb-2">
              📅 {new Date(notice.notice_date).toLocaleDateString()}
            </p>

            <h3 className="text-2xl font-bold text-[#1a5c2a] mb-3">
              {notice.title}
            </h3>

            <p className="text-gray-700 leading-7">
              {notice.description}
            </p>

          </div>

          <div className="flex gap-3">
            <button
  onClick={() => editNotice(notice)}
  className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
>
  Edit
</button>

<button
  onClick={() => deleteNotice(notice.id)}
  className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition"
>
  Delete
</button>

</div>

</div>

))}

</div>

)}

</div>

</div>
);
}
