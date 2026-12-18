// export type StatusFilter = "all" | "active" | "inactive"

// export const STATUS_TABS: { value: StatusFilter; label: string }[] = [
//   { value: "all", label: "Все" },
//   { value: "active", label: "Активные" },
//   { value: "inactive", label: "Неактивные" },
// ]

// function safeFormat(options: Intl.DateTimeFormatOptions, date: Date, timeZone: string) {
//     try {
//         return new Intl.DateTimeFormat("ru-RU", { ...options, timeZone }).format(date);
//     } catch {
//         return null;
//     }
// }

// export function formatLocalTime(timezone: string, now: Date) {
//     return safeFormat({ hour: "2-digit", minute: "2-digit" }, now, timezone);
// }

// export function formatTimezoneOffset(timezone: string, now: Date) {
//     try {
//         const part = new Intl.DateTimeFormat("en-US", {
//             timeZone: timezone,
//             timeZoneName: "shortOffset",
//         })
//             .formatToParts(now)
//             .find((p) => p.type === "timeZoneName");
//         return part?.value.replace("GMT", "UTC") ?? null;
//     } catch {
//         return null;
//     }
// }

// const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
// });

// export function formatDate(date: Date) {
//     return dateFormatter.format(date);
// }
