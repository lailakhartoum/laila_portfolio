
const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/lailakhartoum",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.3-2.62 5.25-5.11 5.52.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    )
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/laila_khartoum?dmpr=MXI0emtnaWRnaDduMQ==",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/laila-khartoum-9a92492a3/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.1 0H13v1.6h.05A4.1 4.1 0 0 1 16.7 8.7c3.9 0 4.6 2.5 4.6 5.7V21h-3.8v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.4V9Z" />
      </svg>
    )
  },
  {
    name: "Gmail",
    url: "mailto:lailakartoum@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 7 9-7" />
      </svg>
    )
  }
];

function Footer() {
  return (
    <footer className="w-full bg-[#111111] px-6 py-6" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-5">

        <p className="text-sm text-gray-400">
          © 2027 / <span className="text-white">laila_khartoum</span>
        </p>

        <div className="flex items-center gap-6">
          {socialLinks.map((social) => (
           <a
  key={social.name}
  href={social.url}
  target={social.name === "Gmail" ? undefined : "_blank"}
  rel="noopener noreferrer"
  aria-label={social.name}
  className="relative group w-6 h-6 text-gray-400 hover:text-purple-400 hover:-translate-y-1 transition-all duration-300"
>
  {social.icon}

 <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3
  whitespace-nowrap rounded-md border border-purple-500/30
  bg-[#111111] px-3 py-1.5
  text-xs font-medium text-purple-400 shadow-lg shadow-purple-500/10
  opacity-0 invisible translate-y-2
  group-hover:opacity-100 group-hover:visible
  group-hover:translate-y-0
  transition-all duration-300">
  {social.name}
</span>
</a>
          ))}
        </div>

      </div>
    </footer>
  );
}

export default Footer;
