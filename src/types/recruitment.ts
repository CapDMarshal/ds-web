export interface RecruitmentRole {
  title: string;
  responsibilities: string[];
  requirements: string[];
}

export interface House {
  title: string;
  roles: RecruitmentRole[];
}

export interface Division {
  title: string;
  description: string;
  mainRoles: string[];
  motto: string;
}

export interface AboutSection {
  title: string;
  content: string;
}

export interface AboutDataSorcerers {
  title: string;
  description: string;
  mission: AboutSection;
  vision: AboutSection;
  events: string[];
  projects: string[];
}

export interface GeneralRequirements {
  eligibility: string;
  location: {
    diy: string[];
    jawaTengah: string[];
    jawaBarat: string[];
    jawaTimur: string[];
  };
  commitments: string[];
  recommendations: {
    codemage: string;
    sociomage: string;
  };
}

export interface RegistrationStep {
  step: string;
  description: string;
}

export interface Timeline {
  pendaftaranDibuka: string;
  penutupanPendaftaran: string;
  seleksiInterview: string;
  pengumumanAnggotaBaru: string;
  onboardingTraining: string;
}

export interface Positions {
  hods: House;
  houseOfUIUX: House;
  hose: House;
  hoedl: House;
  home: House;
  hope: House;
  hochr: House;
  hoe: House;
}

export interface RecruitmentData {
  aboutDataSorcerers: AboutDataSorcerers;
  divisions: {
    codemage: Division;
    sociomage: Division;
  };
  benefits: string[];
  generalRequirements: GeneralRequirements;
  registrationProcess: RegistrationStep[];
  timeline: Timeline;
  positions: Positions;
}
