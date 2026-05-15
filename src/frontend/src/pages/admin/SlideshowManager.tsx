import { MediaType, type SlideView } from "@/backend";
import {
  ChevronDown,
  ChevronUp,
  Image,
  Plus,
  Trash2,
  Upload,
  Video,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import {
  useAdminAddSlide,
  useAdminRemoveSlide,
  useAdminReorderSlides,
  useAdminSlides,
  useAdminUpdateSlide,
} from "../../hooks/useAdminSlideshow";

export default function SlideshowManager() {
  const { data: slides, isLoading } = useAdminSlides();
  const addSlide = useAdminAddSlide();
  const removeSlide = useAdminRemoveSlide();
  const updateSlide = useAdminUpdateSlide();
  const reorderSlides = useAdminReorderSlides();
  const [showAddForm, setShowAddForm] = useState(false);
  const [addTitle, setAddTitle] = useState("");
  const [addFile, setAddFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sortedSlides = slides
    ? [...slides].sort((a, b) => Number(a.order) - Number(b.order))
    : [];

  function isImage(mediaType: MediaType): boolean {
    return mediaType === MediaType.image;
  }

  async function handleAddSlide() {
    if (!addFile) {
      toast.error("Please select a file.");
      return;
    }
    setIsUploading(true);
    try {
      const url = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error("Failed to read file"));
        reader.readAsDataURL(addFile);
      });
      const mediaType: MediaType = addFile.type.startsWith("video/")
        ? MediaType.video
        : MediaType.image;
      const nextOrder = BigInt(sortedSlides.length);
      await addSlide.mutateAsync({
        title: addTitle.trim() || undefined,
        mediaUrl: url,
        mediaType,
        order: nextOrder,
      });
      toast.success("Slide added successfully.");
      setAddTitle("");
      setAddFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setShowAddForm(false);
    } catch {
      toast.error("Failed to add slide.");
    } finally {
      setIsUploading(false);
    }
  }

  function handleDelete(id: bigint) {
    if (!window.confirm("Delete this slide?")) return;
    removeSlide.mutate(id, {
      onSuccess: () => toast.success("Slide removed."),
      onError: () => toast.error("Failed to remove slide."),
    });
  }

  function handleToggleActive(slide: SlideView) {
    updateSlide.mutate(
      { id: slide.id, active: !slide.active },
      {
        onSuccess: () =>
          toast.success(slide.active ? "Slide hidden." : "Slide shown."),
        onError: () => toast.error("Failed to update slide."),
      },
    );
  }

  function handleMoveUp(index: number) {
    if (index === 0) return;
    const newOrder = [...sortedSlides];
    [newOrder[index - 1], newOrder[index]] = [
      newOrder[index],
      newOrder[index - 1],
    ];
    const newIds = newOrder.map((s) => s.id);
    reorderSlides.mutate(newIds, {
      onSuccess: () => toast.success("Order updated."),
      onError: () => toast.error("Failed to reorder."),
    });
  }

  function handleMoveDown(index: number) {
    if (index === sortedSlides.length - 1) return;
    const newOrder = [...sortedSlides];
    [newOrder[index], newOrder[index + 1]] = [
      newOrder[index + 1],
      newOrder[index],
    ];
    const newIds = newOrder.map((s) => s.id);
    reorderSlides.mutate(newIds, {
      onSuccess: () => toast.success("Order updated."),
      onError: () => toast.error("Failed to reorder."),
    });
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <p className="text-slate-400 text-lg">Loading slides...</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-2xl font-bold text-white">Slideshow Manager</h1>
          <p className="text-slate-400 text-sm mt-1">
            Manage the hero slideshow — upload images or videos, reorder, and
            toggle visibility.
          </p>
        </div>
        <button
          type="button"
          data-ocid="slideshow.add_button"
          onClick={() => setShowAddForm((v) => !v)}
          className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
        >
          {showAddForm ? <X size={16} /> : <Plus size={16} />}
          {showAddForm ? "Cancel" : "Add New Slide"}
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <div className="mt-6 bg-slate-800 border border-slate-700 rounded-xl p-5 space-y-4">
          <h2 className="text-white font-semibold text-lg">New Slide</h2>

          <div>
            <label
              className="block text-slate-300 text-sm mb-1"
              htmlFor="slide-file"
            >
              Media File <span className="text-amber-400">*</span>
            </label>
            <button
              type="button"
              className="w-full border-2 border-dashed border-slate-600 rounded-lg p-4 flex flex-col items-center gap-2 cursor-pointer hover:border-amber-500 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={24} className="text-slate-400" />
              <span className="text-slate-400 text-sm">
                {addFile ? addFile.name : "Click to select image or video"}
              </span>
            </button>
            <input
              ref={fileInputRef}
              id="slide-file"
              type="file"
              accept="image/*,video/*"
              className="hidden"
              data-ocid="slideshow.upload_button"
              onChange={(e) => setAddFile(e.target.files?.[0] ?? null)}
            />
          </div>

          <div>
            <label
              className="block text-slate-300 text-sm mb-1"
              htmlFor="slide-title"
            >
              Title <span className="text-slate-500">(optional)</span>
            </label>
            <input
              id="slide-title"
              type="text"
              value={addTitle}
              data-ocid="slideshow.title_input"
              onChange={(e) => setAddTitle(e.target.value)}
              placeholder="e.g. Race morning at sunrise"
              className="w-full bg-slate-700 border border-slate-600 text-white placeholder-slate-500 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <button
            type="button"
            data-ocid="slideshow.submit_button"
            onClick={handleAddSlide}
            disabled={isUploading || !addFile}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-900 font-semibold px-5 py-2 rounded-lg transition-colors duration-200"
          >
            <Upload size={16} />
            {isUploading ? "Uploading..." : "Upload & Add Slide"}
          </button>
        </div>
      )}

      {/* Slide Grid */}
      <div className="mt-8">
        {sortedSlides.length === 0 ? (
          <div
            data-ocid="slideshow.empty_state"
            className="flex flex-col items-center justify-center py-20 text-slate-500"
          >
            <Image size={48} className="mb-4 opacity-40" />
            <p className="text-lg font-medium">No slides yet</p>
            <p className="text-sm mt-1">
              Click "Add New Slide" to get started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sortedSlides.map((slide, index) => (
              <div
                key={String(slide.id)}
                data-ocid={`slideshow.item.${index + 1}`}
                className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden flex flex-col"
              >
                {/* Thumbnail */}
                <div className="relative h-40 bg-slate-900 flex items-center justify-center overflow-hidden">
                  {isImage(slide.mediaType) ? (
                    <img
                      src={slide.mediaUrl}
                      alt={slide.title ?? "Slide"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <video
                      src={slide.mediaUrl}
                      className="w-full h-full object-cover"
                      muted
                      preload="metadata"
                    />
                  )}
                  {/* Badge */}
                  <span
                    className={`absolute top-2 left-2 flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                      isImage(slide.mediaType)
                        ? "bg-blue-600/80 text-white"
                        : "bg-purple-600/80 text-white"
                    }`}
                  >
                    {isImage(slide.mediaType) ? (
                      <>
                        <Image size={10} /> Image
                      </>
                    ) : (
                      <>
                        <Video size={10} /> Video
                      </>
                    )}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-3 flex flex-col gap-3 flex-1">
                  <p className="text-white text-sm font-medium truncate">
                    {slide.title ?? (
                      <span className="text-slate-500 italic">Untitled</span>
                    )}
                  </p>

                  {/* Controls Row */}
                  <div className="flex items-center justify-between">
                    {/* Active Toggle */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        data-ocid={`slideshow.toggle.${index + 1}`}
                        onClick={() => handleToggleActive(slide)}
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 focus:outline-none ${
                          slide.active ? "bg-amber-500" : "bg-slate-600"
                        }`}
                        aria-label={slide.active ? "Hide slide" : "Show slide"}
                      >
                        <span
                          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform duration-200 ${
                            slide.active ? "translate-x-4" : "translate-x-1"
                          }`}
                        />
                      </button>
                      <span className="text-xs text-slate-400">
                        {slide.active ? "Visible" : "Hidden"}
                      </span>
                    </div>

                    {/* Order + Delete Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        data-ocid={`slideshow.move_up.${index + 1}`}
                        onClick={() => handleMoveUp(index)}
                        disabled={index === 0}
                        aria-label="Move up"
                        className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronUp size={14} />
                      </button>
                      <button
                        type="button"
                        data-ocid={`slideshow.move_down.${index + 1}`}
                        onClick={() => handleMoveDown(index)}
                        disabled={index === sortedSlides.length - 1}
                        aria-label="Move down"
                        className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronDown size={14} />
                      </button>
                      <button
                        type="button"
                        data-ocid={`slideshow.delete_button.${index + 1}`}
                        onClick={() => handleDelete(slide.id)}
                        aria-label="Delete slide"
                        className="p-1.5 rounded text-slate-400 hover:text-red-400 hover:bg-slate-700 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
