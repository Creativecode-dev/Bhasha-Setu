import { MessageSquareText, Volume2 } from 'lucide-react';

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center rounded-2xl bg-navy-900 shadow-card"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" width={size * 0.72} height={size * 0.72} role="img" focusable="false">
        <path
          d="M8 20a9 9 0 0 1 9-9h14a9 9 0 0 1 0 18h-3l-7 7v-7h-4a9 9 0 0 1-9-9Z"
          fill="#FFFFFF"
        />
        <path d="M16 17h16M16 23h10" stroke="#F4A62A" strokeWidth="2.6" strokeLinecap="round" />
        <path
          d="M13 34c5 5 17 5 22 0"
          stroke="#4AB887"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </span>
  );
}

export function BrandBlock({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Logo size={compact ? 36 : 42} />
      <span className="flex flex-col leading-tight">
        <span className="text-base font-bold tracking-tight text-navy-900 sm:text-lg">
          BhashaSetu <span className="text-royal-600">AI</span>
        </span>
        {!compact && (
          <span className="hidden text-xs font-medium text-navy-500 sm:block">
            Your Voice. Your Language. Your Government Services.
          </span>
        )}
      </span>
    </span>
  );
}

export function DemoBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-saffron-200 bg-saffron-50 px-3 py-1 text-xs font-semibold text-saffron-800">
      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </span>
  );
}

export function AssistantAvatar() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-900 text-white" aria-hidden="true">
      <MessageSquareText className="h-4 w-4" />
    </span>
  );
}
