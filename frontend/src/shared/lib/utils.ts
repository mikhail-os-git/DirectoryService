export { cn } from "cn";

export function getLocalTime(timeZone: string): string {
    if (!timeZone || typeof timeZone !== "string") {
        return "unknown timezone.";
    }

    const options: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        timeZone,
    };

    try {
        return new Intl.DateTimeFormat("en-US", options).format(new Date());
    } catch {
        return "unknown timezone.";
    }
}
