import React from 'react';
import {
  Database,
  MapPin,
  ShieldCheck,
  Terminal,
  Activity,
  HardDrive,
  FileCode2,
  Receipt,
  Package,
} from 'lucide-react';

interface GenerativeThumbnailProps {
  type: string;
}

const CARD_META: Record<
  string,
  {
    headerLeft: string;
    headerRight: string;
    title: string;
    subtitle: string;
    footerLeft: string;
    footerRight: string;
    accent: string;
    icon: React.ReactNode;
  }
> = {
  'laravel-indo-validator': {
    headerLeft: 'Open-Source PHP Package',
    headerRight: 'PSR-4 • 32 Tests',
    title: 'laravel-indo-validator',
    subtitle: 'NIK 38 Provinsi • NPWP 15/16 • Rupiah',
    footerLeft: 'MIT License • v1.0.0',
    footerRight: 'CI PHP 8.1–8.3',
    accent: '#FF2D20',
    icon: <Package size={22} />,
  },
  'sql-schema-diff': {
    headerLeft: 'Python CLI • Zero-Dep',
    headerRight: 'Postgres & MySQL',
    title: 'sql-schema-diff',
    subtitle: 'DDL Diff & ALTER TABLE Generator',
    footerLeft: '--fail-on-breaking',
    footerRight: 'SQL / MD / JSON',
    accent: '#3776AB',
    icon: <Database size={22} />,
  },
  'docker-compose-doctor': {
    headerLeft: 'DevSecOps Auditor',
    headerRight: '10 Rules (DC001–DC010)',
    title: 'docker-compose-doctor',
    subtitle: 'Secrets, Ports, Limits & Healthcheck',
    footerLeft: 'Health Score 0–100',
    footerRight: 'CI Gate Ready',
    accent: '#2496ED',
    icon: <ShieldCheck size={22} />,
  },
  'pg-backup-kit': {
    headerLeft: 'Backup & Disaster Recovery',
    headerRight: 'Docker + Cron',
    title: 'pg-backup-kit',
    subtitle: 'AES-256 • SHA-256 • GFS Retention',
    footerLeft: 'PostgreSQL & MySQL',
    footerRight: '--dry-run Verified',
    accent: '#10B981',
    icon: <HardDrive size={22} />,
  },
  'envguard-cli': {
    headerLeft: 'Node.js ESM CLI',
    headerRight: 'Zero Dependencies',
    title: 'envguard-cli',
    subtitle: '.env Schema Check & Secret Scanner',
    footerLeft: 'check / scan / sync',
    footerRight: 'CI Node 18–22',
    accent: '#339933',
    icon: <Terminal size={22} />,
  },
  'api-loadbench': {
    headerLeft: 'HTTP/HTTPS Profiler',
    headerRight: 'Concurrent Workers',
    title: 'api-loadbench',
    subtitle: 'p50 / p90 / p95 / p99 & Histogram',
    footerLeft: 'Native Node fetch',
    footerRight: '--max-p95 SLA Gate',
    accent: '#F59E0B',
    icon: <Activity size={22} />,
  },
  'pencatatan-ipl': {
    headerLeft: 'Laravel Web App',
    headerRight: 'Billing & Kwitansi',
    title: 'Pencatatan IPL Perumahan',
    subtitle: 'Tagihan Warga, Kas & Rekap Tunggakan',
    footerLeft: 'PHP / Laravel / MySQL',
    footerRight: 'Cetak Kwitansi',
    accent: '#5B6CFF',
    icon: <Receipt size={22} />,
  },
  'pt-murgung': {
    headerLeft: 'GPS Geofencing Engine',
    headerRight: 'Laravel & MySQL',
    title: 'PT Murgung Web & Attendance',
    subtitle: 'Company Profile, GPS Presensi & Payroll',
    footerLeft: 'Radius Lokasi GPS',
    footerRight: 'Rekap Payroll',
    accent: '#5B6CFF',
    icon: <MapPin size={22} />,
  },
};

export const GenerativeThumbnail: React.FC<GenerativeThumbnailProps> = ({ type }) => {
  const meta = CARD_META[type] ?? {
    headerLeft: 'Software Engineering',
    headerRight: 'Open Source',
    title: type,
    subtitle: 'Clean Architecture & Automated Tests',
    footerLeft: 'MIT License',
    footerRight: 'GitHub Actions CI',
    accent: '#5B6CFF',
    icon: <FileCode2 size={22} />,
  };

  return (
    <div className="w-full h-full bg-[#0D1017] relative overflow-hidden flex flex-col justify-between p-6 select-none border border-white/[0.04]">
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `radial-gradient(circle, ${meta.accent} 1px, transparent 1px), linear-gradient(to right, rgba(91, 108, 255, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(91, 108, 255, 0.08) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative z-10 flex justify-between items-center text-[11px] font-mono text-zinc-400">
        <span style={{ color: meta.accent }} className="font-medium">
          {meta.headerLeft}
        </span>
        <span>{meta.headerRight}</span>
      </div>

      <div className="relative z-10 flex items-center justify-center my-auto">
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center gap-3">
          <div
            className="p-2.5 rounded-lg"
            style={{ backgroundColor: `${meta.accent}1A`, color: meta.accent }}
          >
            {meta.icon}
          </div>
          <div>
            <div className="text-xs font-semibold text-white">{meta.title}</div>
            <div className="text-[10px] font-mono text-zinc-400">{meta.subtitle}</div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex justify-between text-[10px] font-mono text-zinc-500">
        <span>{meta.footerLeft}</span>
        <span>{meta.footerRight}</span>
      </div>
    </div>
  );
};
