"use client";

import { useEffect, useRef, useState } from "react";
import { BrowserQRCodeReader } from "@zxing/browser";
import { Camera, CameraOff, Image as ImageIcon } from "lucide-react";
import { Card } from "@/app/features/Component/Swaps/ui/card";
import type { QRScanResult } from "../types/qris";

interface QRScannerProps {
  onScan: (result: QRScanResult) => void;
  onError?: (error: Error) => void;
}

export default function QRScanner({ onScan, onError }: QRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null); // Ref untuk input file/galeri
  const readerRef = useRef<BrowserQRCodeReader | null>(null);

  const onScanRef = useRef(onScan);
  const onErrorRef = useRef(onError);

  const [loading, setLoading] = useState(true);
  const [cameraError, setCameraError] = useState("");
  const [isProcessingFile, setIsProcessingFile] = useState(false);

  useEffect(() => {
    onScanRef.current = onScan;
    onErrorRef.current = onError;
  }, [onScan, onError]);

  // Fungsi Helper: Memproses Teks QR agar logic Kamera & Galeri menggunakan kode yang sama
  const processQRText = (raw: string) => {
    const query = raw.replace("esds://pay?", "");
    const params = new URLSearchParams(query);

    const scanResult: QRScanResult = {
      raw,
      payload: {
        merchantId: params.get("merchantId") ?? "",
        merchantName: params.get("merchantName") ?? "",
        invoiceId: params.get("invoiceId") ?? "",
        amount: Number(params.get("amount") ?? 0),
        currency: params.get("currency") ?? "",
        token: params.get("token") ?? "",
        network: params.get("network") ?? "",
      },
      scannedAt: new Date().toISOString(),
    };

    onScanRef.current(scanResult);
  };

  useEffect(() => {
    let controls: { stop: () => void } | undefined;
    let isMounted = true;

    async function startScanner() {
      try {
        const video = videoRef.current;
        if (!video) return;

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        stream.getTracks().forEach((track) => track.stop());

        const reader = new BrowserQRCodeReader();
        readerRef.current = reader;

        const devices = await BrowserQRCodeReader.listVideoInputDevices();

        if (!devices.length) {
          throw new Error("Tidak ada kamera yang terdeteksi.");
        }

        let selectedDeviceId = devices[0].deviceId;
        const backCamera = devices.find(
          (device) =>
            device.label.toLowerCase().includes("back") ||
            device.label.toLowerCase().includes("environment")
        );

        if (backCamera) {
          selectedDeviceId = backCamera.deviceId;
        } else if (devices.length > 1) {
          selectedDeviceId = devices[devices.length - 1].deviceId;
        }

        controls = await reader.decodeFromVideoDevice(
          selectedDeviceId,
          video,
          (result) => {
            if (result) processQRText(result.getText());
          }
        );

        if (isMounted) setLoading(false);
      } catch (err) {
        console.error("Camera Setup Error:", err);
        const error = err instanceof Error ? err : new Error("Gagal mengakses kamera");
        if (isMounted) {
          setCameraError(error.message);
          onErrorRef.current?.(error);
        }
      }
    }

    startScanner();

    return () => {
      isMounted = false;
      controls?.stop();
      readerRef.current = null;
    };
  }, []);

  // Fungsi untuk menangani saat user memilih file dari Galeri
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessingFile(true);

    try {
      // Buat URL sementara untuk gambar
      const imageUrl = URL.createObjectURL(file);
      const imgElement = new Image();
      imgElement.src = imageUrl;

      // Tunggu gambar dimuat
      await new Promise((resolve, reject) => {
        imgElement.onload = resolve;
        imgElement.onerror = reject;
      });

      // Decode gambar menggunakan ZXing
      const reader = new BrowserQRCodeReader();
      const result = await reader.decodeFromImageElement(imgElement);

      if (result) {
        processQRText(result.getText());
      }

      URL.revokeObjectURL(imageUrl); // Bersihkan memori
    } catch (error) {
      console.error("Gallery Scan Error:", error);
      alert("QR Code tidak ditemukan pada gambar tersebut. Coba gambar lain.");
    } finally {
      setIsProcessingFile(false);
      // Reset input file agar gambar yang sama bisa dipilih lagi jika gagal
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <Card className="overflow-hidden rounded-2xl border-gray-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80">
      {/* Header Section */}
      <div className="flex items-center justify-between border-b border-gray-100 p-4 dark:border-zinc-800/80">
        <div className="flex items-center gap-2">
          <Camera className="h-5 w-5 text-gray-500 dark:text-zinc-400" />
          <span className="font-semibold text-gray-800 dark:text-zinc-100">
            Scan QR Code
          </span>
        </div>
        
        {/* Tombol Akses Galeri */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          title="Pilih dari Galeri"
        >
          <ImageIcon className="h-4 w-4" />
          <span>open file</span>
        </button>

        {/* Input file disembunyikan (Hanya dipanggil dari tombol di atas) */}
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>

      {/* Video / Scanner Section */}
      <div className="relative aspect-square bg-gray-100 dark:bg-black">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="h-full w-full object-cover"
        />

        {/* QR Target Frame */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative h-64 w-64 rounded-xl border-4 border-white/80 dark:border-zinc-600/50">
            <div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 animate-pulse bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)]" />
          </div>
        </div>

        {/* Loading Kamera Overlay */}
        {loading && !cameraError && !isProcessingFile && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 text-sm font-medium text-gray-700 backdrop-blur-sm dark:bg-black/80 dark:text-zinc-300">
            Opening the Camera...
          </div>
        )}

        {/* Loading Scan Galeri Overlay */}
        {isProcessingFile && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/90 text-sm font-medium text-gray-700 backdrop-blur-sm dark:bg-black/90 dark:text-zinc-300">
            Reading Pictures...
          </div>
        )}

        {/* Error Kamera Overlay */}
        {cameraError && !isProcessingFile && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/95 text-gray-800 backdrop-blur-sm dark:bg-black/90 dark:text-zinc-200">
            <div className="rounded-full bg-red-100 p-3 dark:bg-zinc-800/80">
              <CameraOff className="h-8 w-8 text-red-500 dark:text-zinc-400" />
            </div>
            <p className="px-4 text-center text-sm font-medium">
              {cameraError}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}