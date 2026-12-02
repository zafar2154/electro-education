// src/data/types.ts

/** ============ 1. Bank Soal ============ */
export type ExamType = 'PAS' | 'PAT' | 'PTS' | 'UAS' | 'UTS';

export interface QuestionBankEntry {
  id: string;
  examType: ExamType;
  term: number | null;
  subject: string;
  grade: number;
  title: string;
  fileName: string;
  url: string;
  /** path PDF soal, root-relative (mis. "/banksoal/PDF/...pdf"). null jika tidak ditemukan */
  pdfUrl: string | null;
  /** path PDF kunci jawaban, root-relative. null jika tidak ditemukan */
  answerPdfUrl: string | null;
}

/** ============ 2. Buku Belajar ============ */
export type BookType = 'Siswa' | 'Guru';
export type BookCategory = 'Mapel' | 'Tematik';

export interface TextbookEntry {
  id: string;
  bookType: BookType;
  category: BookCategory;
  subject: string | null;
  temaNumber: number | null;
  semester: number | null;
  gradeRoman: string;
  grade: number;
  title: string;
  fileName: string;
  url: string;
  /** path PDF buku, root-relative (mis. "/bukubelajar/PDF/...pdf"). null jika tidak ditemukan */
  pdfUrl: string | null;
}

/** ============ 3. Lab PhET ============ */
export type LabSubject =
  | 'Fisika'
  | 'Kimia'
  | 'Biologi'
  | 'Matematika'
  | 'Geografi';

export interface LabEntry {
  id: string;
  title: string;
  subject: LabSubject;
  description: string;
  /** slug resmi PhET, dipakai untuk membangun url iframe */
  phetSlug: string;
  url: string;
}

/** ============ Util ============ */
export type EntityKind = 'bankSoal' | 'buku' | 'lab';

/** Payload generik untuk create (tanpa id, id di-generate di context) */
export type CreatePayload<T> = Omit<T, 'id'>;
