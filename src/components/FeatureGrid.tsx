import {
  Bell, Bot, CalendarClock, ChartColumn, Check, CircuitBoard, Code, CreditCard, Database, FlaskConical,
  Globe, Languages, Lock, Map as MapIcon, MessageSquare, Mic, Moon, Palette, PencilLine, Search, Star,
  Store, UserRound, WifiOff, type LucideIcon,
} from "lucide-react";

/** First match wins, so the specific words come before the general ones. */
const rules: [RegExp, LucideIcon][] = [
  [/offline/i, WifiOff],
  [/voice|speech/i, Mic],
  [/telegram|\bbot\b/i, Bot],
  [/feedback|messaging/i, MessageSquare],
  [/payment|checkout|pass purchase/i, CreditCard],
  [/reminder/i, Bell],
  [/theme/i, Moon],
  [/seat holds|authenticat|sign-in|by role|staff role|robots\.txt|role-aware/i, Lock],
  [/swagger|type-safe/i, Code],
  [/oracle|qaoa/i, CircuitBoard],
  [/khmer|stop-word/i, Languages],
  [/\bmap\b|road distances/i, MapIcon],
  [/schedul|booking|logging/i, CalendarClock],
  [/favourite/i, Star],
  [/contribut|questionnaire/i, PencilLine],
  [/marketplace|farmer/i, Store],
  [/profile|donor dashboard/i, UserRound],
  [/evaluat|compar|analy|metrics|trend|indicator|dashboard/i, ChartColumn],
  [/regression|model experiment|experiments|tests?\b|demo/i, FlaskConical],
  [/search|browse|availability/i, Search],
  [/design system|admin interface|admin pages/i, Palette],
  [/crawler|educational/i, Globe],
  [/data|record|inventory|tracking|features/i, Database],
];

const iconFor = (feature: string): LucideIcon => rules.find(([re]) => re.test(feature))?.[1] ?? Check;

export function FeatureGrid({ features }: { features: string[] }) {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2">
      {features.map((f, i) => {
        const Icon = iconFor(f);
        return (
          <li key={i} className="flex items-start gap-4 border-t border-line py-5">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
            <span className="text-[1.02rem] leading-relaxed text-ink text-pretty">{f}</span>
          </li>
        );
      })}
    </ul>
  );
}
