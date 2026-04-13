import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

export default function UploadZone({ onFileSelect, isLoading }) {
  const onDrop = useCallback(
    (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
    disabled: isLoading,
  });

  return (
    <div
      {...getRootProps()}
      className={`
        relative group cursor-pointer rounded-3xl border-2 border-dashed
        p-14 transition-all duration-500 ease-out text-center overflow-hidden
        ${isDragActive
          ? "border-red-500 bg-red-500/5 scale-[1.02]"
          : "border-[#2a2a2a] bg-[#111111] hover:border-red-500/40 hover:bg-[#141414]"
        }
        ${isLoading ? "pointer-events-none opacity-40" : ""}
      `}
    >
      <input {...getInputProps()} />

      {/* Hover glow effect */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,_#dc262608_0%,_transparent_70%)]" />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-red-500/20 rounded-tl-3xl transition-all duration-500 group-hover:border-red-500/50 group-hover:w-20 group-hover:h-20" />
      <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-red-500/20 rounded-br-3xl transition-all duration-500 group-hover:border-red-500/50 group-hover:w-20 group-hover:h-20" />

      <div className="relative z-10 flex flex-col items-center gap-5">
        <div className={`
          w-20 h-20 rounded-2xl flex items-center justify-center
          transition-all duration-500 border
          ${isDragActive
            ? "bg-red-500/10 border-red-500/30 rotate-3 scale-110"
            : "bg-[#1a1a1a] border-[#2a2a2a] group-hover:bg-red-500/5 group-hover:border-red-500/20 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-12px_#dc262615]"
          }
        `}>
          <svg
            className={`w-9 h-9 transition-all duration-500 ${
              isDragActive ? "text-red-400" : "text-[#555] group-hover:text-red-500"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
        </div>

        {isDragActive ? (
          <div>
            <p className="text-xl font-semibold text-red-400">
              Drop it like it's hot
            </p>
            <p className="text-sm text-red-400/60 mt-1">Release to upload</p>
          </div>
        ) : (
          <>
            <div>
              <p className="text-xl font-semibold text-white">
                Drop your resume here
              </p>
              <p className="text-sm text-[#666] mt-2">
                or <span className="text-red-500 font-medium cursor-pointer hover:text-red-400 underline underline-offset-4 decoration-red-500/30">browse from device</span>
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs text-[#444]">
              <span className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-red-500/50" />
                PDF format
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-red-500/50" />
                Max 10MB
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
