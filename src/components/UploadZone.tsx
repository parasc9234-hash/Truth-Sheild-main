import { useCallback, useRef, useState } from "react";
import { Upload, Image, Video, Music, FileText } from "lucide-react";
import { motion } from "framer-motion";
import type { MediaType } from "@/lib/detection-service";
import { Textarea } from "@/components/ui/textarea";

interface UploadZoneProps {
  onFile: (file: File, mediaType: MediaType, contextText?: string) => Promise<boolean | void> | boolean | void;
  onBeforeAction: () => Promise<boolean>;
}

const MEDIA_TABS: { type: MediaType; label: string; icon: typeof Image; formats: string; accept: string[] }[] = [
  {
    type: "image",
    label: "Image",
    icon: Image,
    formats: "PNG, JPG, WebP",
    accept: ["image/png", "image/jpeg", "image/webp", "image/gif"],
  },
  {
    type: "video",
    label: "Video",
    icon: Video,
    formats: "MP4, WebM, MOV, AVI",
    accept: ["video/mp4", "video/webm", "video/quicktime", "video/x-msvideo"],
  },
  {
    type: "audio",
    label: "Audio",
    icon: Music,
    formats: "MP3, WAV, M4A",
    accept: ["audio/mpeg", "audio/wav", "audio/x-m4a", "audio/mp4"],
  },
];

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + " GB";
}

const UploadZone = ({ onFile, onBeforeAction }: UploadZoneProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [activeTab, setActiveTab] = useState<MediaType>("image");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [contextText, setContextText] = useState("");

  const currentTab = MEDIA_TABS.find((t) => t.type === activeTab)!;
  const allAccepted = currentTab.accept;

  const processFile = useCallback(
    async (f: File) => {
      const accepted = await onFile(f, activeTab, contextText);
      if (accepted !== false) {
        setSelectedFile(f);
      }
    },
    [onFile, activeTab, contextText]
  );

  const handleTabClick = useCallback(
    async (type: MediaType) => {
      const canContinue = await onBeforeAction();
      if (!canContinue) return;

      setActiveTab(type);
      setSelectedFile(null);
    },
    [onBeforeAction]
  );

  const handleBrowseClick = useCallback(async () => {
    const canContinue = await onBeforeAction();
    if (canContinue) {
      inputRef.current?.click();
    }
  }, [onBeforeAction]);

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const f = e.dataTransfer.files[0];
      if (!f) return;

      const canContinue = await onBeforeAction();
      if (canContinue) {
        processFile(f);
      }
    },
    [onBeforeAction, processFile]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) processFile(f);
  };

  return (
    <div className="space-y-4">
      {/* Media Type Tabs */}
      <div className="flex gap-2 justify-center">
        {MEDIA_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.type;
          return (
            <button
              key={tab.type}
              onClick={() => handleTabClick(tab.type)}
              className={`
                flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                ${isActive
                  ? "bg-primary text-primary-foreground glow-primary"
                  : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }
              `}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-2">
        <label htmlFor="context-text" className="text-sm font-medium text-foreground">
          Caption or claim
        </label>
        <Textarea
          id="context-text"
          value={contextText}
          onChange={(event) => setContextText(event.target.value)}
          placeholder="Paste the post caption, headline, or claim here"
          className="min-h-24 resize-none bg-secondary/40"
        />
      </div>

      {/* Drop Zone */}
      <motion.div
        role="button"
        tabIndex={0}
        className={`
          relative block cursor-pointer rounded-xl border-2 border-dashed p-12
          transition-all duration-300 text-center
          ${dragging
            ? "border-primary bg-primary/5 glow-primary"
            : "border-border hover:border-primary/50 hover:bg-secondary/30"
          }
        `}
        onClick={handleBrowseClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleBrowseClick();
          }
        }}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <input
          ref={inputRef}
          id="file-upload"
          type="file"
          accept={allAccepted.join(",")}
          className="hidden"
          onChange={handleChange}
          onClick={(event) => {
            event.stopPropagation();
          }}
        />

        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
            <Upload className="w-7 h-7 text-primary" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-foreground mb-1">
              Drop your {activeTab} file here or click to browse
            </p>
            <p className="text-sm text-muted-foreground">
              Supports {currentTab.formats} — no file size limit
            </p>
          </div>

          {selectedFile && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary px-4 py-2 rounded-full">
              <FileText className="w-3.5 h-3.5" />
              <span className="font-mono-code">{selectedFile.name}</span>
              <span className="text-primary font-medium">{formatFileSize(selectedFile.size)}</span>
            </div>
          )}

          <div className="flex gap-3 mt-2">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground bg-secondary px-3 py-1.5 rounded-full">
              {(() => { const Icon = currentTab.icon; return <Icon className="w-3.5 h-3.5" />; })()}
              {currentTab.formats}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default UploadZone;
