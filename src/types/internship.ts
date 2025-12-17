export interface InternshipRole {
  title: string;
  responsibilities: string[];
}

export interface InternshipCategory {
  title: string;
  roles: InternshipRole[];
}

export interface TimelineEvent {
  event: string;
  date: string;
}

export interface InternshipData {
  hero: {
    title: string;
    subtitle: string;
  };
  tujuanMagang: {
    title: string;
    description: string;
    goals: string[];
  };
  timeline: {
    title: string;
    events: TimelineEvent[];
  };
  lingkupPekerjaan: {
    title: string;
    description: string;
    tasks: string[];
  };
  durasiJamKerja: {
    title: string;
    duration: string;
    flexibility: string;
    requirements: string[];
  };
  outputDiharapkan: {
    title: string;
    outputs: string[];
  };
  kualifikasiPeserta: {
    title: string;
    requirements: string[];
  };
  benefitMagang: {
    title: string;
    benefits: string[];
  };
  catatan: {
    title: string;
    note: string;
  };
  positions: {
    teknisAIData: InternshipCategory;
    desainPengalaman: InternshipCategory;
    pengembanganSoftware: InternshipCategory;
    kreatifKomunikasi: InternshipCategory;
  };
}
