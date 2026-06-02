export interface Service {
  id: string;
  num: string;
  icon: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  id: string;
  num: string;
  title: string;
  desc: string;
  img: string;
}

export interface Advantage {
  id: string;
  icon: string;
  title: string;
  desc: string;
}

export interface DocumentLicense {
  id: string;
  icon: string;
  title: string;
  desc: string;
}

export interface SoutDocument {
  title: string;
  file: string;
}

export interface SoutGroup {
  year: number;
  documents: SoutDocument[];
}

