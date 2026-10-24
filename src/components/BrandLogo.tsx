"use client";
import React from "react";
import Link from "next/link";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
}

export default function BrandLogo({ size = "md", inverted = false }: BrandLogoProps) {
  const isSm = size === "sm";
  const isLg = size === "lg";

  return (
    <div className="flex items-center gap-3 select-none">
      {/* Icono Moderno: Símbolo estilizado con check sonriente en marco redondeado 3D */}
      <div
        className={`relative rounded-2xl flex items-center justify-center shadow-lg transition-transform hover:scale-105 ${
          isSm ? "w-10 h-10" : isLg ? "w-16 h-16" : "w-12 h-12"
        } ${
          inverted
            ? "bg-gradient-to-br from-amber-400 via-amber-300 to-amber-500 shadow-amber-500/30"
            : "bg-gradient-to-br from-red-950 via-red-800 to-red-700 shadow-red-950/30 border border-red-500/20"
        }`}
      >
        <svg
          viewBox="0 0 100 100"
          className={isSm ? "w-6 h-6" : isLg ? "w-10 h-10" : "w-7 h-7"}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Cuadro contenedor redondeado interno */}
          <rect
            x="14"
            y="14"
            width="72"
            height="72"
            rx="18"
            stroke={inverted ? "#7f1d1d" : "#ffffff"}
            strokeWidth="8"
            strokeLinejoin="round"
          />
          {/* Ojos sonrientes */}
          <circle cx="36" cy="38" r="4.5" fill={inverted ? "#7f1d1d" : "#ffffff"} />
          <circle cx="50" cy="38" r="4.5" fill={inverted ? "#7f1d1d" : "#ffffff"} />
          {/* Checkmark dinámico que forma la gran sonrisa que sale del cuadro */}
          <path
            d="M 32 54 C 40 66, 48 68, 56 56 L 82 22"
            stroke={inverted ? "#7f1d1d" : "#fbbf24"}
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Punto de brillo superior */}
        <div className="absolute top-1 left-2 w-3 h-1.5 bg-white/40 rounded-full blur-[0.5px]" />
      </div>

      {/* Tipografía Moderna */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-black tracking-tight leading-none ${
              isSm ? "text-base" : isLg ? "text-2xl" : "text-xl"
            } ${
              inverted
                ? "text-white drop-shadow-sm"
                : "bg-gradient-to-r from-red-950 via-red-800 to-red-900 bg-clip-text text-transparent"
            }`}
          >
            Tortas y Snak&apos;s
          </span>
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <span
            className={`font-extrabold uppercase tracking-widest ${
              isSm ? "text-[8px]" : "text-[10px]"
            } ${inverted ? "text-amber-300" : "text-red-800"}`}
          >
            Andrés Suárez
          </span>
          <span className={`text-[9px] ${inverted ? "text-white/60" : "text-gray-400"}`}>•</span>
          <span
            className={`font-semibold uppercase tracking-wider ${
              isSm ? "text-[8px]" : "text-[9px]"
            } ${inverted ? "text-white/80" : "text-gray-500"}`}
          >
            Desde 2010
          </span>
        </div>
      </div>
    </div>
  );
}
