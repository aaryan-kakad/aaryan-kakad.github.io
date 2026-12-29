import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const title = "Aaryan Kakad";
const description = "Aaryan Kakad is an independent ML researcher and systems engineer building Weight-Space Programming papers, bare-metal C++20 NPU/GPU tools, AI agents, Rust inference engines, and open-weight models from scratch.";
const siteUrl = "https://aaryan-kakad.github.io";
const googleAnalyticsId = "G-E41VNBFVWM";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Aaryan Kakad",
    images: [
      {
        url: "/media/hero-formal.webp",
        width: 900,
        height: 1200,
        alt: "Aaryan Kakad"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/media/hero-formal.webp"],
    creator: "@aaryan_kakad"
  },
  icons: {
    icon: "/mark.svg"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personId = `${siteUrl}/#person`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Aaryan Kakad",
        url: siteUrl,
        identifier: "https://orcid.org/0009-0002-5198-3732",
        sameAs: [
          "https://www.alphaxiv.org/@aaryan-kakad",
          "https://orcid.org/0009-0002-5198-3732",
          "https://scholar.google.com/citations?user=KFzV4pQAAAAJ&hl=en",
          "https://medium.com/@kakadaaryan10",
          "https://github.com/AKMessi",
          "https://huggingface.co/AKMESSI",
          "https://x.com/aaryan_kakad",
          "https://www.linkedin.com/in/aaryankakad/"
        ],
        knowsAbout: [
          "machine learning",
          "weight-space programming",
          "quantization",
          "C++20",
          "NPU systems",
          "DirectX 11",
          "Windows ARM64",
          "AI agents",
          "local inference",
          "Rust",
          "computer vision",
          "markets",
          "research papers",
          "systems"
        ]
      },
      {
        "@type": "ScholarlyArticle",
        name: "The Greedy-Perturbation Illusion and Zero-Gradient Control-Flow Compilation in Weight Space",
        author: { "@id": personId },
        datePublished: "2026-12-23",
        identifier: "https://doi.org/10.83249/kwn0-9b42",
        url: "https://doi.org/10.83249/kwn0-9b42",
        sameAs: [
          "https://doi.org/10.83249/kwn0-9b42",
          "https://www.alphaxiv.org/abs/2612.weight-space-control-flow-compilation"
        ],
        isPartOf: { "@type": "Periodical", name: "alphaXiv" }
      },
      {
        "@type": "ScholarlyArticle",
        name: "The Quantization Cliff of Weight-Space Programming: Universal Hardware-Aligned Block Embedding and Post-Quantization Healing",
        author: { "@id": personId },
        datePublished: "2026-12-23",
        identifier: "https://doi.org/10.83249/mhpr-xb21",
        url: "https://doi.org/10.83249/mhpr-xb21",
        sameAs: [
          "https://doi.org/10.83249/mhpr-xb21",
          "https://www.alphaxiv.org/abs/2612.quantization-cliff-weight-space-programming"
        ],
        isPartOf: { "@type": "Periodical", name: "alphaXiv" }
      },
      {
        "@type": "ScholarlyArticle",
        name: "FoodMini-2B v2: Decoupled Contract Post-Training, Verifiable USDA-in-the-Loop RLVR, and Conformal Calibration for On-Device Food Vision-Language Models",
        author: { "@id": personId },
        datePublished: "2026-12-24",
        identifier: "https://doi.org/10.83249/pydw-1j71",
        url: "https://doi.org/10.83249/pydw-1j71",
        sameAs: [
          "https://doi.org/10.83249/pydw-1j71",
          "https://www.alphaxiv.org/abs/2612.foodmini"
        ],
        isPartOf: { "@type": "Periodical", name: "alphaXiv" }
      },
      {
        "@type": "ScholarlyArticle",
        name: "The Hidden Cliffs of Consumer LLM Inference: Four-Tier Heterogeneous Offloading, Frequency-Gated MoE Caching, and Speculative Dispatch Laws for 30B–55.5B Models on 4 GB Dual-GPU Silicon",
        author: { "@id": personId },
        datePublished: "2026-12-30",
        identifier: "https://doi.org/10.83249/r55a-j372",
        url: "https://doi.org/10.83249/r55a-j372",
        sameAs: [
          "https://doi.org/10.83249/r55a-j372",
          "https://www.alphaxiv.org/abs/2612.consumer-llm-inference"
        ],
        isPartOf: { "@type": "Periodical", name: "alphaXiv" }
      }
    ]
  };

  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/0xProtoNerdFont-Regular-ASCII.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body suppressHydrationWarning>
        {children}
        <GoogleAnalytics gaId={googleAnalyticsId} />
      </body>
    </html>
  );
}
