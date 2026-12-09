interface Window {
  whop?: {
    track: (event: string, properties?: Record<string, unknown>) => void;
  };
}
