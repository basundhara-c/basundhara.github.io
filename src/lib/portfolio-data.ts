export const portfolio = {
  name: "Basundhara Chakrabarty",
  siteUrl: "https://basundhara.dev",
  jobTitle: "Software Engineer",
  description:
    "Software engineer at Databricks focused on secure cloud networking, Envoy Proxy, distributed systems, and network security. Envoy CODEOWNER who originated the Envoy reverse tunnels design.",
  location: "Mountain View, CA",
  email: "basundhara17061996@gmail.com",
  navItems: [
    { label: "Work", href: "/#work" },
    { label: "Talks & writing", href: "/#talks-writing" },
    { label: "Publications", href: "/#publications" },
    { label: "Contact", href: "/#contact" },
  ],
  profileLinks: [
    {
      label: "Email",
      href: "mailto:basundhara17061996@gmail.com",
      kind: "email",
    },
    {
      label: "GitHub",
      href: "https://github.com/basundhara-c",
      kind: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/basundhara1706/",
      kind: "linkedin",
    },
    {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=vAD0UqwAAAAJ&hl=en",
      kind: "googleScholar",
    },
  ],
  focusAreas: [
    "Envoy Proxy",
    "Zero-trust networking",
    "C++ / Rust / Go",
    "Distributed systems",
  ],
  timeline: [
    {
      period: "Mar 2026 - Present",
      title: "Databricks: network proxy datapath",
      description:
        "Software Engineer working on datapath networking features, low-latency proxy components, and Envoy dynamic modules.",
      logo: "databricks",
    },
    {
      period: "Oct 2024 - Present",
      title: "Envoy open-source networking",
      description:
        "Active Envoy contributor and CODEOWNER. Designed and upstreamed reverse tunnel support, maintains envoyproxy/java-control-plane, and presented at Envoy and CNCF events in 2026.",
      logo: "envoy",
    },
    {
      period: "Jun 2023 - Feb 2026",
      title: "Nutanix: API gateway and hybrid cloud",
      description:
        "Member of Technical Staff 4 building datapath and control-plane features for a high-performance API Gateway and secure hybrid-cloud communication.",
      logo: "nutanix",
    },
    {
      period: "Jun 2022 - Aug 2022",
      title: "Google Shopping Ads infrastructure",
      description:
        "Built C++, ProtoBuf, and gRPC tooling that used historical pipeline data and AutoTFX models to estimate Borg compute impact for indexing changes.",
      logo: "google",
    },
    {
      period: "Sep 2021 - May 2023",
      title: "UMass Amherst MS in Computer Science",
      description:
        "Studied distributed systems, operating systems, reverse engineering, and network security; completed research on carbon-aware distributed scheduling.",
      logo: "umass",
    },
    {
      period: "Jul 2018 - Aug 2021",
      title: "Cisco network security",
      description:
        "Handled escalations and automation for firewalls, IPS, VPN, malware analysis, and access-control systems while leading Cisco Security Innovation Framework automation projects.",
      logo: "cisco",
    },
  ],
  talks: [
    {
      title: "Beyond OS Sockets: Custom Socket Interfaces in Envoy",
      event: "Virtual EnvoyCon 2026 (CNCF)",
      date: "May 7, 2026",
      publishedAt: "2026-05-07",
      description:
        "Solo talk on Envoy's SocketInterface API: reverse tunnels to reach services behind NAT, and a VPP/VCL user-space socket interface.",
      tags: ["Envoy", "Socket interfaces", "Reverse tunnels", "VPP / VCL"],
      eventUrl:
        "https://community2.cncf.io/events/details/cncf-virtual-project-events-hosted-by-cncf-presents-virtual-envoycon-2026/",
      videoUrl: "https://www.youtube.com/watch?v=DKJosN9UXzY",
      youtubeId: "DKJosN9UXzY",
    },
    {
      title: "Beyond Filters: Practical Envoy Dynamic Module Use Cases",
      event: "Virtual EnvoyCon: 10 Year Anniversary Edition (CNCF)",
      date: "Oct 14, 2026",
      publishedAt: "2026-10-14",
      description:
        "With Rohit Agrawal (Databricks). Rust dynamic modules for a Prometheus stats sink that runs off Envoy's main thread, and a unified access-logging module.",
      tags: ["Envoy", "Rust", "Dynamic modules", "Observability"],
      eventUrl:
        "https://community2.cncf.io/events/details/cncf-virtual-project-events-hosted-by-cncf-presents-virtual-envoycon-10-year-anniversary-edition/",
      videoUrl: "https://www.youtube.com/watch?v=319MJDmv6rY",
      youtubeId: "319MJDmv6rY",
    },
    {
      title: "Extending Envoy for Secure, Scalable Connectivity",
      event:
        "KubeCon + CloudNativeCon North America 2026, EnvoyCon track, Salt Lake City",
      date: "Nov 9, 2026",
      publishedAt: "2026-11-09",
      description:
        "With Hong Sng (Databricks). Production use of Envoy Rust dynamic modules: custom endpoint discovery and per-request routing across a large, changing fleet of tenant VMs, and moving governance logic from sidecars into Envoy.",
      tags: ["Envoy", "Rust", "Dynamic modules", "Service connectivity"],
      eventUrl:
        "https://events.linuxfoundation.org/kubecon-cloudnativecon-north-america/program/schedule/?id=1363972",
      videoUrl: "https://www.youtube.com/watch?v=eksnQqxu9Qk",
      youtubeId: "eksnQqxu9Qk",
    },
  ],
  publications: [
    {
      title:
        "CASPER: Carbon-Aware Scheduling and Provisioning for Distributed Web Services",
      venue: "IGSC 2023 (ACM)",
      year: "2023",
      summary: "Best Paper runner-up. ~90+ citations.",
      authors:
        "Authors: Abel Souza, Shruti Jasoria, Basundhara Chakrabarty, Alexander Bridgwater, Axel Lundberg, Filip Skogh, Ahmed Ali-Eldin, David Irwin, Prashant Shenoy.",
      tags: ["Carbon-aware scheduling", "Distributed systems"],
      links: [
        { label: "DOI", href: "https://doi.org/10.1145/3634769.3634812" },
        {
          label: "PDF",
          href: "https://lass.cs.umass.edu/papers/pdf/igsc2023-casper.pdf",
        },
      ],
    },
    {
      title: "Secured Routing Paradigm for Intelligent Transportation Systems",
      venue: "ICCCNT 2020",
      year: "2020",
      authors: "With Harish Krishnamoorthy and S. Nandakumar.",
      tags: ["Routing security", "Intelligent transportation"],
    },
    {
      title: "A Blockchain-Based COVID-19 Protection Framework",
      venue: "Springer Lecture Notes in Electrical Engineering",
      year: "2021",
      authors: "With Harish Krishnamoorthy.",
      tags: ["Blockchain", "Public health"],
    },
  ],
  externalWriting: [
    {
      title: "Designing Secure Cross-Cluster Communication for Nutanix",
      date: "Feb 2026",
      publishedAt: "2026-02",
      publisher: "Nutanix Tech Center",
      summary:
        "Four-part Nutanix engineering series on the reverse tunnel architecture.",
      tags: ["Reverse tunnels", "Cross-cluster communication", "Nutanix"],
      links: [
        {
          label: "Part 1: Introducing reverse tunnels",
          href: "https://www.nutanix.com/tech-center/blog/designing-secure-cross-cluster-communications-for-nutanix-part1-introducing-reverse-tunnels",
          imageUrl:
            "https://resources.nutanix.com/is/image/nutanix/tc_dscccfn_part1_featured?network=on&dpr=off&wid=800&qlt=80&fmt=webp-alpha",
          date: "Feb 2, 2026",
          author: "Aditya Jaltade",
          summary:
            "Why Nutanix built reverse connections into Envoy to reach on-prem clusters without opening inbound ports.",
        },
        {
          label: "Part 2: Reverse tunnel initiation",
          href: "https://www.nutanix.com/tech-center/blog/designing-secure-cross-cluster-communications-for-nutanix-part2-reverse-tunnel-initiation",
          imageUrl:
            "https://resources.nutanix.com/is/image/nutanix/tc_dscccfn_part2_featured?network=on&dpr=off&wid=800&qlt=80&fmt=webp-alpha",
          date: "Feb 3, 2026",
          summary:
            "How the downstream Envoy initiates reverse tunnels using custom listeners, socket interfaces and IOHandles.",
          coauthoredWith: "Aditya Jaltade",
        },
        {
          label: "Part 3: Reverse tunnel acceptance",
          href: "https://www.nutanix.com/tech-center/blog/designing-secure-cross-cluster-communications-for-nutanix-part3-reverse-tunnel-acceptance",
          imageUrl:
            "https://resources.nutanix.com/is/image/nutanix/tc_dscccfn_part3_featured?network=on&dpr=off&wid=800&qlt=80&fmt=webp-alpha",
          date: "Feb 4, 2026",
          summary:
            "How the upstream Envoy accepts and validates tunnels, then hands sockets to a per-worker socket manager.",
          coauthoredWith: "Aditya Jaltade",
        },
        {
          label: "Part 4: Life of a data request",
          href: "https://www.nutanix.com/tech-center/blog/designing-secure-cross-cluster-communications-for-nutanix-part4-life-of-a-data-request",
          imageUrl:
            "https://resources.nutanix.com/is/image/nutanix/tc_dscccfn_part4_featured?network=on&dpr=off&wid=800&qlt=80&fmt=webp-alpha",
          date: "Feb 5, 2026",
          summary:
            "How a cloud-side request picks an existing tunnel and rides it with HTTP/2 multiplexing.",
          coauthoredWith: "Aditya Jaltade",
        },
      ],
    },
  ],
  credentials: [
    "MS in Computer Science, University of Massachusetts Amherst",
    "B.Tech in Electronics and Communications Engineering, VIT",
    "CCNA Routing and Switching, CCNA Security, CCNP Security",
    "Peer-reviewed publications across distributed systems and network security",
  ],
  contact: {
    eyebrow: "Contact",
    title: "Envoy, proxy systems, and infrastructure engineering.",
    description:
      "Reach out about cloud networking infrastructure, proxy systems, distributed systems research, or open-source Envoy work.",
    cta: "Email Basundhara",
  },
  machineReadableLinks: [
    { label: "llms.txt", href: "/llms.txt" },
    { label: "Sitemap", href: "/sitemap.xml" },
  ],
  footerNote: "Open-source proxies and infrastructure engineering.",
} as const;

export type PortfolioLink = (typeof portfolio.profileLinks)[number];
export type TimelineEntry = (typeof portfolio.timeline)[number];

export type EntryLink = { label: string; href: string };

export type Talk = {
  title: string;
  event: string;
  date: string;
  publishedAt: string;
  description: string;
  tags: readonly string[];
  eventUrl: string;
  videoUrl?: string;
  youtubeId?: string;
};

export type Publication = {
  title: string;
  venue: string;
  year: string;
  summary?: string;
  authors: string;
  tags: readonly string[];
  links?: readonly EntryLink[];
};

export type ExternalWriting = {
  title: string;
  date: string;
  publishedAt: string;
  publisher: string;
  summary: string;
  tags: readonly string[];
  links: readonly (EntryLink & {
    date: string;
    summary: string;
    imageUrl?: string;
    author?: string;
    coauthoredWith?: string;
  })[];
};
