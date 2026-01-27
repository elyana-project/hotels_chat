import openaiLogo from "@/assets/openai-logo.webp";
import cohereLogo from "@/assets/cohere-logo.png";
import geminiLogo from "@/assets/gemini-logo.webp";

interface ProviderLogoProps {
  provider: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "w-4 h-4",
  md: "w-6 h-6", 
  lg: "w-8 h-8",
};

const svgSizeClasses = {
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-8 h-8",
};

export function ProviderLogo({ provider, size = "md", className = "" }: ProviderLogoProps) {
  const imgSize = sizeClasses[size];
  const svgSize = svgSizeClasses[size];

  switch (provider) {
    case "OpenAI":
      return <img src={openaiLogo} alt="OpenAI" className={`${imgSize} object-contain ${className}`} />;
    
    case "Anthropic":
      return (
        <svg className={`${svgSize} text-slate-600 ${className}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.304 3.541h-3.672l6.696 16.918h3.672zm-10.608 0L0 20.459h3.744l1.368-3.6h6.624l1.368 3.6h3.744L10.152 3.541zm-.216 10.776 2.52-6.624 2.52 6.624z" />
        </svg>
      );
    
    case "Google":
      return <img src={geminiLogo} alt="Google Gemini" className={`${imgSize} object-contain ${className}`} />;

    case "Mistral":
      return (
        <svg className={`${svgSize} text-slate-600 ${className}`} viewBox="0 0 24 24" fill="currentColor">
          <rect x="1" y="3" width="4" height="4" />
          <rect x="1" y="9" width="4" height="4" />
          <rect x="1" y="15" width="4" height="4" />
          <rect x="7" y="3" width="4" height="4" />
          <rect x="7" y="9" width="4" height="4" />
          <rect x="7" y="15" width="4" height="4" />
          <rect x="13" y="3" width="4" height="4" />
          <rect x="13" y="9" width="4" height="4" />
          <rect x="13" y="15" width="4" height="4" />
          <rect x="19" y="3" width="4" height="4" />
          <rect x="19" y="15" width="4" height="4" />
        </svg>
      );

    case "Cohere":
      return <img src={cohereLogo} alt="Cohere" className={`${imgSize} object-contain ${className}`} />;

    case "Meta":
    case "Meta AI":
      return (
        <svg className={`${svgSize} text-slate-600 ${className}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
        </svg>
      );

    case "Black Forest Labs":
      return (
        <svg className={`${svgSize} text-slate-600 ${className}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      );

    case "Midjourney":
      return (
        <svg className={`${svgSize} text-slate-600 ${className}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/>
          <path d="M12 6a6 6 0 1 0 6 6 6 6 0 0 0-6-6zm0 10a4 4 0 1 1 4-4 4 4 0 0 1-4 4z"/>
        </svg>
      );

    case "Stability AI":
      return (
        <svg className={`${svgSize} text-slate-600 ${className}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L4 6v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V6l-8-4zm0 10.99h6c-.53 4.12-3.28 7.79-6 8.94V12H6V7.07l6-3v8.92z"/>
        </svg>
      );

    case "Kuaishou":
      return (
        <svg className={`${svgSize} text-slate-600 ${className}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
        </svg>
      );

    case "Luma AI":
      return (
        <svg className={`${svgSize} text-slate-600 ${className}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      );

    case "xAI":
      return (
        <svg className={`${svgSize} text-slate-600 ${className}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M2 4l8.5 8L2 20h3l6.5-6L18 20h4l-8.5-8L22 4h-4l-5.5 6L6 4H2z"/>
        </svg>
      );

    case "DeepSeek":
      return (
        <svg className={`${svgSize} text-slate-600 ${className}`} viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="12" cy="12" r="4" fill="currentColor"/>
        </svg>
      );

    case "ElevenLabs":
      return (
        <svg className={`${svgSize} text-slate-600 ${className}`} viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="4" width="4" height="16" rx="2"/>
          <rect x="14" y="4" width="4" height="16" rx="2"/>
        </svg>
      );

    case "Suno":
      return (
        <svg className={`${svgSize} text-slate-600 ${className}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
        </svg>
      );

    case "Runway":
      return (
        <svg className={`${svgSize} text-slate-600 ${className}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M4 4h4v16H4zM10 4h4v16h-4zM16 4h4v16h-4z"/>
        </svg>
      );

    case "Pika Labs":
      return (
        <svg className={`${svgSize} text-slate-600 ${className}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
        </svg>
      );

    default:
      return (
        <span className={`${svgSize} flex items-center justify-center text-slate-400 font-medium`}>
          {provider.charAt(0)}
        </span>
      );
  }
}
