export function friendlyAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) {
    return "Email or password did not match. Please try again.";
  }
  if (lower.includes("user already registered")) {
    return "An account with this email already exists. Try logging in instead.";
  }
  if (
    lower.includes("failed to fetch") ||
    lower.includes("network") ||
    lower.includes("fetch")
  ) {
    return "Could not reach Supabase. Check your internet, .env.local keys, and restart npm run dev.";
  }
  return message;
}

export function friendlyDbError(message: string): string {
  if (message.toLowerCase().includes("network")) {
    return "Could not save your concert. Check your internet and try again.";
  }
  return message;
}
