"use client";

import { useEffect, useState, useRef } from "react";
import { supabase } from "../../../lib/supabase";

const CATEGORIES = [
  "School Events",
  "Celebrations",
  "Academic Activities",
  "Cultural Activities",
  "Sports",
  "Inter-School Sports",
  "Regional Sports",
  "Achievements",
  "Educational Trips",
  "Campus Life",
  "Other",
];

interface QueuedPhoto {
  id: string;
  file: File;
  previewUrl: string;
  title: string;
  description: string;
  category: string;
  event_date: string;
  status: "pending" | "uploading" | "success" | "error";
  errorMsg?: string;
}

interface GalleryRecord {
  id: number;
  title: string;
  description?: string | null;
  category: string;
  image_url: string;
  event_date?: string | null;
}

export default function GalleryAdminPage() {
  const [queue, setQueue] = useState<QueuedPhoto[]>([]);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [images, setImages] = useState<GalleryRecord[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ title: "", description: "", category: "" });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchImages();
  }, []);

  async function fetchImages() {
    const { data, error } = await supabase
      .from("gallery")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setImages(data as GalleryRecord[]);
    }
  }

  function addFilesToQueue(files: FileList | File[]) {
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    const newItems: QueuedPhoto[] = [];

    Array.from(files).forEach((file) => {
      if (!validTypes.includes(file.type)) return;
      const baseName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ");
      newItems.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        title: baseName,
        description: "",
        category: "School Events",
        event_date: "",
        status: "pending",
      });
    });

    if (newItems.length > 0) {
      setQueue((prev) => [...prev, ...newItems]);
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      addFilesToQueue(e.target.files);
      e.target.value = "";
    }
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFilesToQueue(e.dataTransfer.files);
    }
  }

  function updateQueueItem(id: string, field: keyof QueuedPhoto, value: string) {
    setQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }

  function removeQueueItem(id: string) {
    setQueue((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  }

  async function handleUploadAll() {
    if (uploading || queue.length === 0) return;

    const pendingItems = queue.filter((q) => q.status === "pending" || q.status === "error");
    if (pendingItems.length === 0) return;

    // Validate titles and categories
    for (const item of pendingItems) {
      if (!item.title.trim()) {
        alert("Please provide a title for every selected photograph.");
        return;
      }
      if (!item.category) {
        alert("Please select a category for every selected photograph.");
        return;
      }
    }

    setUploading(true);

    for (const item of pendingItems) {
      setQueue((prev) =>
        prev.map((q) => (q.id === item.id ? { ...q, status: "uploading", errorMsg: undefined } : q))
      );

      try {
        const sanitizedName = item.file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}-${sanitizedName}`;

        const { error: uploadError } = await supabase.storage
          .from("gallery")
          .upload(fileName, item.file);

        if (uploadError) {
          throw new Error(uploadError.message);
        }

        const { data: urlData } = supabase.storage
          .from("gallery")
          .getPublicUrl(fileName);

        const imageUrl = urlData.publicUrl;

        // Try inserting with optional description and event_date; fall back if columns don't exist
        const fullPayload: Record<string, string> = {
          title: item.title.trim(),
          category: item.category,
          image_url: imageUrl,
        };
        if (item.description.trim()) fullPayload.description = item.description.trim();
        if (item.event_date) fullPayload.event_date = item.event_date;

        let { error: insertError } = await supabase.from("gallery").insert([fullPayload]);

        if (insertError && (insertError.message.includes("description") || insertError.message.includes("event_date"))) {
          const fallbackRes = await supabase.from("gallery").insert([
            {
              title: item.title.trim(),
              category: item.category,
              image_url: imageUrl,
            },
          ]);
          insertError = fallbackRes.error;
        }

        if (insertError) {
          throw new Error(insertError.message);
        }

        setQueue((prev) =>
          prev.map((q) => (q.id === item.id ? { ...q, status: "success" } : q))
        );
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Upload failed";
        setQueue((prev) =>
          prev.map((q) => (q.id === item.id ? { ...q, status: "error", errorMsg: message } : q))
        );
      }
    }

    setUploading(false);
    await fetchImages();
  }

  function clearCompleted() {
    setQueue((prev) => {
      prev.filter((i) => i.status === "success").forEach((i) => URL.revokeObjectURL(i.previewUrl));
      return prev.filter((i) => i.status !== "success");
    });
  }

  function startEdit(image: GalleryRecord) {
    setEditingId(image.id);
    setEditForm({
      title: image.title || "",
      description: image.description || "",
      category: image.category || "School Events",
    });
  }

  async function saveEdit(id: number) {
    if (!editForm.title.trim()) {
      alert("Title cannot be empty.");
      return;
    }

    const updatePayload: Record<string, string> = {
      title: editForm.title.trim(),
      category: editForm.category,
    };
    if (editForm.description !== undefined) {
      updatePayload.description = editForm.description.trim();
    }

    let { error } = await supabase.from("gallery").update(updatePayload).eq("id", id);

    if (error && error.message.includes("description")) {
      const fallback = await supabase
        .from("gallery")
        .update({ title: editForm.title.trim(), category: editForm.category })
        .eq("id", id);
      error = fallback.error;
    }

    if (error) {
      alert(error.message);
      return;
    }

    setEditingId(null);
    fetchImages();
  }

  async function deleteImage(id: number, title: string) {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    const { error } = await supabase.from("gallery").delete().eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    fetchImages();
  }

  const pendingCount = queue.filter((q) => q.status === "pending" || q.status === "error").length;
  const successCount = queue.filter((q) => q.status === "success").length;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#741C32]">
            Gallery Management
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Select multiple photographs, add individual titles and descriptions, and upload them together.
          </p>
        </div>
        <span className="text-sm font-semibold text-[#234A78] bg-[#F5F3F0] px-4 py-2 rounded-lg border">
          Total Gallery Photos: {images.length}
        </span>
      </div>

      {/* Multi-File Upload Area */}
      <div className="bg-white rounded-2xl shadow-sm border p-6 sm:p-8 mb-12">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
            dragActive
              ? "border-[#741C32] bg-[#741C32]/5"
              : "border-gray-300 hover:border-[#234A78] bg-[#F5F3F0]/50"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="text-4xl mb-3">🖼️</div>
          <p className="text-base font-semibold text-[#234A78]">
            Click to select multiple photos or drag and drop here
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Supports JPG, JPEG, PNG, and WebP
          </p>
        </div>

        {/* Selected Photos Queue */}
        {queue.length > 0 && (
          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-3 border-b">
              <div className="text-sm font-semibold text-gray-700">
                Selected Photographs: <span className="text-[#741C32]">{queue.length}</span>
                {successCount > 0 && (
                  <span className="ml-3 text-green-700">({successCount} uploaded)</span>
                )}
              </div>

              <div className="flex items-center gap-3">
                {successCount > 0 && !uploading && (
                  <button
                    type="button"
                    onClick={clearCompleted}
                    className="text-xs font-semibold text-gray-600 hover:text-gray-900 px-3 py-2 border rounded-lg"
                  >
                    Clear Uploaded
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleUploadAll}
                  disabled={uploading || pendingCount === 0}
                  className="bg-[#741C32] hover:bg-[#581324] disabled:opacity-50 text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition"
                >
                  {uploading
                    ? "Uploading..."
                    : `Upload All (${pendingCount})`}
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {queue.map((item) => (
                <div
                  key={item.id}
                  className="border rounded-xl overflow-hidden bg-[#F5F3F0]/40 flex flex-col"
                >
                  <div className="relative h-44 bg-gray-100">
                    <img
                      src={item.previewUrl}
                      alt={item.title || "Preview"}
                      className="w-full h-full object-cover"
                    />
                    {item.status !== "uploading" && item.status !== "success" && (
                      <button
                        type="button"
                        onClick={() => removeQueueItem(item.id)}
                        className="absolute top-2 right-2 bg-black/70 hover:bg-red-600 text-white w-7 h-7 rounded-full text-xs flex items-center justify-center transition"
                        aria-label="Remove photo"
                      >
                        ✕
                      </button>
                    )}

                    {/* Status Badge */}
                    <div className="absolute bottom-2 left-2">
                      {item.status === "uploading" && (
                        <span className="bg-[#234A78] text-white text-xs px-2.5 py-1 rounded-full font-medium">
                          Uploading...
                        </span>
                      )}
                      {item.status === "success" && (
                        <span className="bg-green-600 text-white text-xs px-2.5 py-1 rounded-full font-medium">
                          Uploaded ✓
                        </span>
                      )}
                      {item.status === "error" && (
                        <span className="bg-red-600 text-white text-xs px-2.5 py-1 rounded-full font-medium">
                          Failed
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-4 space-y-3 flex-grow">
                    {item.errorMsg && (
                      <p className="text-xs text-red-600 bg-red-50 p-2 rounded border border-red-200">
                        {item.errorMsg}
                      </p>
                    )}

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Photo Title *
                      </label>
                      <input
                        type="text"
                        value={item.title}
                        disabled={item.status === "uploading" || item.status === "success"}
                        onChange={(e) => updateQueueItem(item.id, "title", e.target.value)}
                        placeholder="e.g., Annual Sports Day"
                        className="w-full border bg-white px-3 py-2 rounded-lg text-sm"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Description / Caption
                      </label>
                      <textarea
                        rows={2}
                        value={item.description}
                        disabled={item.status === "uploading" || item.status === "success"}
                        onChange={(e) => updateQueueItem(item.id, "description", e.target.value)}
                        placeholder="Brief description of the photograph"
                        className="w-full border bg-white px-3 py-2 rounded-lg text-sm resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                          Category *
                        </label>
                        <select
                          value={item.category}
                          disabled={item.status === "uploading" || item.status === "success"}
                          onChange={(e) => updateQueueItem(item.id, "category", e.target.value)}
                          className="w-full border bg-white px-2.5 py-2 rounded-lg text-xs"
                        >
                          {CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                          Event Date (Optional)
                        </label>
                        <input
                          type="date"
                          value={item.event_date}
                          disabled={item.status === "uploading" || item.status === "success"}
                          onChange={(e) => updateQueueItem(item.id, "event_date", e.target.value)}
                          className="w-full border bg-white px-2.5 py-2 rounded-lg text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Existing Uploaded Gallery */}
      <h2 className="text-2xl font-bold text-[#234A78] mb-6">
        Published Gallery Photographs
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {images.map((image) => (
          <div
            key={image.id}
            className="bg-white rounded-xl shadow-sm border overflow-hidden flex flex-col"
          >
            <img
              src={image.image_url}
              alt={image.title}
              className="w-full h-56 object-cover"
            />

            <div className="p-4 flex-grow flex flex-col justify-between">
              {editingId === image.id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="w-full border px-3 py-1.5 rounded-lg text-sm"
                    placeholder="Photo Title"
                  />
                  <textarea
                    rows={2}
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    className="w-full border px-3 py-1.5 rounded-lg text-sm resize-none"
                    placeholder="Description"
                  />
                  <select
                    value={editForm.category}
                    onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                    className="w-full border px-3 py-1.5 rounded-lg text-sm"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => saveEdit(image.id)}
                      className="bg-[#234A78] text-white px-4 py-1.5 rounded-lg text-xs font-semibold"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="bg-gray-200 text-gray-700 px-4 py-1.5 rounded-lg text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <h3 className="font-semibold text-gray-900">{image.title}</h3>
                    {image.description && (
                      <p className="text-xs text-gray-600 mt-1">{image.description}</p>
                    )}
                    <p className="text-xs text-[#234A78] font-medium mt-1.5 mb-4">
                      {image.category}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t">
                    <button
                      type="button"
                      onClick={() => startEdit(image)}
                      className="bg-[#234A78] hover:bg-[#193659] text-white px-4 py-1.5 rounded-lg text-xs font-semibold transition"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteImage(image.id, image.title)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-lg text-xs font-semibold transition"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
