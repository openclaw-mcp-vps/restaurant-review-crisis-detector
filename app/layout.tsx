import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Review Crisis Detector — Instant Negative Review Alerts for Restaurants",
  description: "Monitor Google, Yelp, and social media for negative sentiment spikes. Get instant alerts with AI-generated response suggestions before a bad review goes viral."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e36d3580-977a-450c-89ff-e799578476fa"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
