"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { BrowserQRCodeReader } from "@zxing/browser";
import {
  Camera,
  CameraOff,
  Image as ImageIcon,
  RefreshCw,
  ScanLine,
  ShieldCheck,
  Zap,
} from "lucide-react";

import { Card } from "@/app/features/Component/Swaps/ui/card";

import type { QRScanResult } from "../types/qris";

interface QRScannerProps {
  onScan: (result: QRScanResult) => void;
  onError?: (error: Error) => void;
}

type CameraStatus = "idle" | "loading" | "ready" | "error";

export default function QRScanner({ onScan, onError }: QRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const readerRef = useRef<BrowserQRCodeReader | null>(null);
  const controlsRef = useRef<{ stop: () => void } | null>(null);

  const onScanRef = useRef(onScan);
  const onErrorRef = useRef(onError);

  const scanLockRef = useRef(false);
  const mountedRef = useRef(false);

  const [cameraStatus, setCameraStatus] =
    useState<CameraStatus>("loading");

  const [cameraError, setCameraError] = useState("");
  const [isProcessingFile, setIsProcessingFile] = useState(false);

  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState("");

  const [facingMode, setFacingMode] = useState<"environment" | "user">(
    "environment"
  );

  const [lastScanned, setLastScanned] = useState("");

  useEffect(() => {
    onScanRef.current = onScan;
    onErrorRef.current = onError;
  }, [onScan, onError]);

  // ============================================================
  // QR PROCESSING
  // ============================================================

  const processQRText = useCallback((raw: string) => {
    if (scanLockRef.current) return;

    scanLockRef.current = true;

    try {
      const text = raw.trim();

      let params: URLSearchParams;

      if (text.startsWith("esds://pay")) {
        const query = text.split("?")[1] ?? "";
        params = new URLSearchParams(query);
      } else {
        try {
          const parsed = new URL(text);
          params = parsed.searchParams;
        } catch {
          params = new URLSearchParams(text);
        }
      }

      const payload = {
        merchantId: params.get("merchantId") ?? "",
        merchantName: params.get("merchantName") ?? "",
        invoiceId: params.get("invoiceId") ?? "",
        amount: Number(params.get("amount") ?? 0),
        currency: params.get("currency") ?? "",
        token: params.get("token") ?? "",
        network: params.get("network") ?? "",
      };

      const scanResult: QRScanResult = {
        raw: text,
        payload,
        scannedAt: new Date().toISOString(),
      };

      setLastScanned(text);

      onScanRef.current(scanResult);

      // Avoid duplicate scans from a continuously visible QR.
      window.setTimeout(() => {
        scanLockRef.current = false;
      }, 2500);
    } catch (error) {
      scanLockRef.current = false;

      console.error("QR Processing Error:", error);

      onErrorRef.current?.(
        error instanceof Error
          ? error
          : new Error("Failed to process QR code")
      );
    }
  }, []);

  // ============================================================
  // STOP CAMERA
  // ============================================================

  const stopCamera = useCallback(() => {
    try {
      controlsRef.current?.stop();
    } catch (error) {
      console.warn("Camera stop error:", error);
    }

    controlsRef.current = null;

    const video = videoRef.current;

    if (video?.srcObject instanceof MediaStream) {
      video.srcObject.getTracks().forEach((track) => track.stop());
      video.srcObject = null;
    }
  }, []);

  // ============================================================
  // CAMERA INITIALIZATION
  // ============================================================

  const startCamera = useCallback(
    async (deviceId?: string) => {
      stopCamera();

      setCameraStatus("loading");
      setCameraError("");

      scanLockRef.current = false;

      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error(
            "Camera is not supported in this browser. Use HTTPS or localhost."
          );
        }

        const reader = new BrowserQRCodeReader();

        readerRef.current = reader;

        const videoDevices =
          await BrowserQRCodeReader.listVideoInputDevices();

        if (!videoDevices.length) {
          throw new Error("No camera detected on this device.");
        }

        if (!mountedRef.current) return;

        setDevices(videoDevices);

        let cameraId = deviceId;

        if (!cameraId) {
          const preferredCamera = videoDevices.find((device) =>
            /back|rear|environment/i.test(device.label)
          );

          cameraId =
            preferredCamera?.deviceId ??
            videoDevices[videoDevices.length - 1]?.deviceId ??
            videoDevices[0]?.deviceId;
        }

        if (!cameraId) {
          throw new Error("Unable to select a camera.");
        }

        setSelectedDeviceId(cameraId);

        const video = videoRef.current;

        if (!video) {
          throw new Error("Video element is not available.");
        }

        const controls = await reader.decodeFromVideoDevice(
          cameraId,
          video,
          (result, error) => {
            if (result) {
              processQRText(result.getText());
            }

            // NotFoundException is normal while searching for QR.
            // Don't display every decoding error.
            if (error && error.name !== "NotFoundException") {
              console.debug("QR scan:", error);
            }
          }
        );

        if (!mountedRef.current) {
          controls.stop();
          return;
        }

        controlsRef.current = controls;

        setCameraStatus("ready");
      } catch (error) {
        console.error("Camera Setup Error:", error);

        const err =
          error instanceof Error
            ? error
            : new Error("Unable to open camera.");

        let message = err.message;

        if (
          err.name === "NotAllowedError" ||
          /permission|denied/i.test(err.message)
        ) {
          message =
            "Camera permission denied. Allow camera access in your browser settings, then try again.";
        } else if (
          err.name === "NotFoundError" ||
          /no camera/i.test(err.message)
        ) {
          message = "No camera was found on this device.";
        } else if (err.name === "NotReadableError") {
          message =
            "Camera is being used by another application. Close other camera apps and retry.";
        } else if (
          err.name === "OverconstrainedError"
        ) {
          message =
            "The selected camera is unavailable. Try another camera.";
        }

        if (mountedRef.current) {
          setCameraError(message);
          setCameraStatus("error");
          onErrorRef.current?.(err);
        }
      }
    },
    [stopCamera, processQRText]
  );

  // ============================================================
  // INITIAL CAMERA
  // ============================================================

  useEffect(() => {
    mountedRef.current = true;

    startCamera();

    return () => {
      mountedRef.current = false;
      stopCamera();
      readerRef.current = null;
    };
  }, [startCamera, stopCamera]);

  // ============================================================
  // SWITCH CAMERA
  // ============================================================

  const switchCamera = async () => {
    if (devices.length < 2) return;

    const currentIndex = devices.findIndex(
      (device) => device.deviceId === selectedDeviceId
    );

    const nextIndex = (currentIndex + 1) % devices.length;

    const nextDevice = devices[nextIndex];

    if (nextDevice) {
      await startCamera(nextDevice.deviceId);

      setFacingMode((current) =>
        current === "environment" ? "user" : "environment"
      );
    }
  };

  // ============================================================
  // FILE UPLOAD / GALLERY
  // ============================================================

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setCameraError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    setIsProcessingFile(true);
    setCameraError("");

    const imageUrl = URL.createObjectURL(file);

    try {
      const image = new Image();

      image.src = imageUrl;

      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error("Failed to load image."));
      });

      const reader = new BrowserQRCodeReader();

      const result = await reader.decodeFromImageElement(image);

      if (result) {
        processQRText(result.getText());
      } else {
        throw new Error("No QR code found.");
      }
    } catch (error) {
      console.error("Gallery Scan Error:", error);

      setCameraError(
        "QR code not found in this image. Try a clearer image with the QR code fully visible."
      );
    } finally {
      URL.revokeObjectURL(imageUrl);

      setIsProcessingFile(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  // ============================================================
  // UI
  // ============================================================

  return (
    <Card
      className="
        overflow-hidden
        rounded-2xl
        border-slate-200
        bg-white
        shadow-sm
        dark:border-white/[0.07]
        dark:bg-[#080B11]
      "
    >
      {/* HEADER */}

      <div
        className="
          flex items-center
          justify-between
          gap-3
          border-b
          border-slate-100
          px-4 py-3.5
          dark:border-white/[0.06]
          sm:px-5 sm:py-4
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              flex h-9 w-9
              items-center justify-center
              rounded-xl
              bg-blue-500/10
              text-blue-500
            "
          >
            <Camera className="h-[18px] w-[18px]" />
          </div>

          <div>
            <h3
              className="
                text-sm font-semibold
                text-slate-900
                dark:text-zinc-100
              "
            >
              QR Scanner
            </h3>

            <p
              className="
                mt-0.5 text-[11px]
                text-slate-500
                dark:text-zinc-500
              "
            >
              Scan a payment code
            </p>
          </div>
        </div>

        {/* CAMERA STATUS */}

        <div
          className={`
            inline-flex items-center
            gap-1.5 rounded-full
            border px-2.5 py-1
            text-[10px] font-medium
            ${
              cameraStatus === "ready"
                ? "border-emerald-500/20 bg-emerald-500/[0.06] text-emerald-600 dark:text-emerald-400"
                : cameraStatus === "error"
                ? "border-red-500/20 bg-red-500/[0.06] text-red-500"
                : "border-amber-500/20 bg-amber-500/[0.06] text-amber-600 dark:text-amber-400"
            }
          `}
        >
          <span
            className={`
              h-1.5 w-1.5 rounded-full
              ${
                cameraStatus === "ready"
                  ? "bg-emerald-500"
                  : cameraStatus === "error"
                  ? "bg-red-500"
                  : "animate-pulse bg-amber-500"
              }
            `}
          />

          {cameraStatus === "ready"
            ? "Camera Ready"
            : cameraStatus === "error"
            ? "Camera Error"
            : "Connecting"}
        </div>
      </div>

      {/* CAMERA VIEW */}

      <div
        className="
          relative
          aspect-square
          w-full
          overflow-hidden
          bg-[#05070B]
        "
      >
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="
            absolute inset-0
            h-full w-full
            object-cover
          "
        />

        {/* Dark Overlay / Frame */}

        {cameraStatus === "ready" && !isProcessingFile && (
          <>
            <div
              className="
                pointer-events-none
                absolute inset-0
                bg-black/20
              "
            />

            {/* QR Focus Frame */}

            <div
              className="
                pointer-events-none
                absolute inset-0
                flex items-center
                justify-center
              "
            >
              <div
                className="
                  relative
                  h-[min(68vw,280px)]
                  w-[min(68vw,280px)]
                  max-h-[68%]
                  max-w-[68%]
                "
              >
                {/* Corners */}

                <div className="absolute left-0 top-0 h-10 w-10 rounded-tl-xl border-l-[3px] border-t-[3px] border-blue-400" />
                <div className="absolute right-0 top-0 h-10 w-10 rounded-tr-xl border-r-[3px] border-t-[3px] border-blue-400" />
                <div className="absolute bottom-0 left-0 h-10 w-10 rounded-bl-xl border-b-[3px] border-l-[3px] border-blue-400" />
                <div className="absolute bottom-0 right-0 h-10 w-10 rounded-br-xl border-b-[3px] border-r-[3px] border-blue-400" />

                {/* Scan Line */}

                <div
                  className="
                    absolute left-2 right-2
                    top-2 h-[2px]
                    animate-[scan_2.5s_ease-in-out_infinite]
                    bg-gradient-to-r
                    from-transparent
                    via-cyan-400
                    to-transparent
                    shadow-[0_0_15px_rgba(34,211,238,0.9)]
                  "
                />
              </div>
            </div>

            {/* Instruction */}

            <div
              className="
                pointer-events-none
                absolute bottom-5
                left-1/2
                -translate-x-1/2
                whitespace-nowrap
                rounded-full
                border border-white/10
                bg-black/50
                px-4 py-2
                text-xs font-medium
                text-white
                backdrop-blur-md
              "
            >
              <ScanLine className="mr-2 inline h-3.5 w-3.5 text-cyan-400" />
              Align QR code inside the frame
            </div>
          </>
        )}

        {/* LOADING */}

        {cameraStatus === "loading" && !isProcessingFile && (
          <div
            className="
              absolute inset-0
              flex flex-col
              items-center justify-center
              gap-4
              bg-[#05070B]
              text-white
            "
          >
            <div
              className="
                flex h-16 w-16
                items-center justify-center
                rounded-2xl
                border border-blue-500/20
                bg-blue-500/10
              "
            >
              <Camera className="h-7 w-7 text-blue-400" />
            </div>

            <div className="text-center">
              <p className="text-sm font-semibold">
                Opening Camera
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                Please allow camera access
              </p>
            </div>

            <div
              className="
                h-1 w-32 overflow-hidden
                rounded-full bg-white/10
              "
            >
              <div
                className="
                  h-full w-1/2
                  animate-pulse
                  rounded-full bg-blue-500
                "
              />
            </div>
          </div>
        )}

        {/* CAMERA ERROR */}

        {cameraStatus === "error" && !isProcessingFile && (
          <div
            className="
              absolute inset-0
              flex flex-col
              items-center justify-center
              gap-4
              bg-[#080B11]
              px-6 text-center
              text-white
            "
          >
            <div
              className="
                flex h-16 w-16
                items-center justify-center
                rounded-2xl
                border border-red-500/15
                bg-red-500/[0.08]
              "
            >
              <CameraOff className="h-7 w-7 text-red-400" />
            </div>

            <div className="max-w-sm">
              <h3 className="text-sm font-semibold">
                Camera Unavailable
              </h3>

              <p
                className="
                  mt-2 text-xs
                  leading-relaxed
                  text-zinc-400
                "
              >
                {cameraError}
              </p>
            </div>

            <button
              type="button"
              onClick={() => startCamera()}
              className="
                inline-flex items-center
                gap-2 rounded-xl
                border border-white/10
                bg-white/[0.06]
                px-4 py-2.5
                text-xs font-semibold
                text-white
                transition-colors
                hover:bg-white/10
              "
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Try Again
            </button>
          </div>
        )}

        {/* FILE PROCESSING */}

        {isProcessingFile && (
          <div
            className="
              absolute inset-0
              flex flex-col
              items-center justify-center
              gap-4
              bg-[#080B11]/95
              text-white
              backdrop-blur-md
            "
          >
            <div
              className="
                flex h-16 w-16
                items-center justify-center
                rounded-2xl
                bg-blue-500/10
              "
            >
              <ImageIcon className="h-7 w-7 text-blue-400" />
            </div>

            <div className="text-center">
              <p className="text-sm font-semibold">
                Analyzing Image
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                Searching for QR code...
              </p>
            </div>

            <RefreshCw className="h-4 w-4 animate-spin text-blue-400" />
          </div>
        )}
      </div>

      {/* FOOTER / ACTIONS */}

      <div
        className="
          space-y-3
          border-t border-slate-100
          bg-white
          p-3.5
          dark:border-white/[0.06]
          dark:bg-[#0D111A]
          sm:p-4
        "
      >
        {/* Hidden File Input */}

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileUpload}
          className="hidden"
        />

        {/* Upload Button */}

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isProcessingFile}
          className="
            flex w-full
            min-h-[46px]
            items-center justify-center
            gap-2.5 rounded-xl
            border border-slate-200
            bg-slate-50
            px-4 py-3
            text-sm font-semibold
            text-slate-700
            transition-all
            hover:border-blue-500/30
            hover:bg-blue-500/[0.04]
            hover:text-blue-600
            disabled:cursor-not-allowed
            disabled:opacity-50
            dark:border-white/[0.08]
            dark:bg-white/[0.03]
            dark:text-zinc-300
            dark:hover:border-blue-500/20
            dark:hover:bg-blue-500/[0.06]
            dark:hover:text-blue-400
          "
        >
          {isProcessingFile ? (
            <RefreshCw className="h-4 w-4 animate-spin" />
          ) : (
            <ImageIcon className="h-4 w-4" />
          )}

          {isProcessingFile
            ? "Reading Image..."
            : "Upload QR from Gallery"}
        </button>

        {/* Switch Camera */}

        {cameraStatus === "ready" && devices.length > 1 && (
          <button
            type="button"
            onClick={switchCamera}
            className="
              flex w-full
              items-center justify-center
              gap-2 rounded-xl
              px-3 py-2
              text-xs font-medium
              text-slate-500
              transition-colors
              hover:bg-slate-100
              hover:text-slate-900
              dark:text-zinc-500
              dark:hover:bg-white/[0.04]
              dark:hover:text-zinc-200
            "
          >
            <Camera className="h-3.5 w-3.5" />
            Switch Camera
          </button>
        )}

        {/* Security Note */}

        <div
          className="
            flex items-center
            justify-center
            gap-2 pt-1
            text-[10px]
            text-slate-400
            dark:text-zinc-600
          "
        >
          <ShieldCheck className="h-3 w-3 text-emerald-500" />
          Camera access is used only to scan QR codes
        </div>

        {/* Last Scanned */}

        {lastScanned && (
          <div
            className="
              rounded-lg
              border border-emerald-500/10
              bg-emerald-500/[0.04]
              p-2.5
              text-[10px]
              text-emerald-600
              dark:text-emerald-400
            "
          >
            QR code detected successfully.
          </div>
        )}
      </div>
    </Card>
  );
}