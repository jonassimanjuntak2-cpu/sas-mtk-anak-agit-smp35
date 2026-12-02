export type BabType = 'SPLDV' | 'Bangun Ruang' | 'Transformasi Geometri';

export type QuestionType = 'pg' | 'matching';

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export type StudentClass = 'IX-1' | 'IX-2' | 'IX-3' | 'IX-4' | 'IX-5' | 'IX-6';

export const STUDENT_CLASSES: StudentClass[] = ['IX-1', 'IX-2', 'IX-3', 'IX-4', 'IX-5', 'IX-6'];

export interface ExplanationContent {
  konsepDasar: string;
  landasanTeoretis: string;
  diketahui: string[];
  ditanyakan: string;
  rumusUtama: string;
  penyelesaianSistematis: string[];
  substitusiPerhitungan: string[];
  kesimpulan: string;
  quickReminder: string;
  kesalahanUmum: string[];
  narasiPembahasan: string;
}

export type DiagramSpec =
  | {
      kind: 'cartesian-lines';
      title: string;
      xMin: number;
      xMax: number;
      yMin: number;
      yMax: number;
      lines: Array<{
        label: string;
        p1: [number, number];
        p2: [number, number];
        color: string;
        dashed?: boolean;
      }>;
      points?: Array<{
        label: string;
        x: number;
        y: number;
        color?: string;
        showCoords?: boolean;
        dx?: number;
        dy?: number;
      }>;
      guides?: Array<{
        x1: number;
        y1: number;
        x2: number;
        y2: number;
        label?: string;
      }>;
    }
  | {
      kind: 'cartesian-transform';
      title: string;
      xMin: number;
      xMax: number;
      yMin: number;
      yMax: number;
      polygons?: Array<{
        label: string;
        vertices: Array<{ name: string; x: number; y: number }>;
        color: string;
        dashed?: boolean;
      }>;
      points?: Array<{
        label: string;
        x: number;
        y: number;
        color?: string;
        showCoords?: boolean;
      }>;
      mirrorLines?: Array<{
        label: string;
        p1: [number, number];
        p2: [number, number];
      }>;
      vectors?: Array<{
        from: [number, number];
        to: [number, number];
        label?: string;
        color?: string;
      }>;
      compassMode?: boolean;
    }
  | {
      kind: 'reflection-audit';
      title: string;
    }
  | {
      kind: 'cube-net';
      title: string;
      cells: Array<{ col: number; row: number; label: string }>;
    }
  | {
      kind: 'cube-diagonal';
      title: string;
      edgeLabel: string;
      highlightPlane: [string, string, string, string];
    }
  | {
      kind: 'composite-cuboid-pyramid';
      title: string;
      lengthLabel: string;
      widthLabel: string;
      cuboidHeightLabel: string;
      totalHeightLabel: string;
    }
  | {
      kind: 'pentagonal-prism';
      title: string;
      widthLabel: string;
      wallHeightLabel: string;
      totalHeightLabel: string;
      depthLabel: string;
    }
  | {
      kind: 'inscribed-pyramid-cube';
      title: string;
      edgeLabel: string;
    }
  | {
      kind: 'cone-measure';
      title: string;
      diameterLabel: string;
      heightLabel?: string;
      slantLabel?: string;
    }
  | {
      kind: 'sphere-in-cylinder';
      title: string;
      noteLabel: string;
    }
  | {
      kind: 'capsule-tank';
      title: string;
      diameterLabel: string;
      totalLengthLabel: string;
    }
  | {
      kind: 'square-pyramid';
      title: string;
      baseSideLabel: string;
      heightLabel: string;
    }
  | {
      kind: 'trapezoid-prism';
      title: string;
      topBaseLabel: string;
      bottomBaseLabel: string;
      legLabel: string;
      prismHeightLabel: string;
    }
  | {
      kind: 'cylinder-closed';
      title: string;
      diameterLabel: string;
      heightLabel: string;
    }
  | {
      kind: 'transaction-cards';
      title: string;
      cards: Array<{
        heading: string;
        items: Array<{ label: string; qty: number }>;
        totalLabel: string;
      }>;
    }
  | {
      kind: 'packing-cuboid';
      title: string;
      boxDimensions: string;
      cubeEdge: string;
    };

export interface BaseQuestion {
  nomor: number;
  bab: BabType;
  indikator: string;
  bentukSoal: QuestionType;
  stimulusTeks: string;
  diagram?: DiagramSpec;
  pertanyaan: string;
  pembahasan: ExplanationContent;
}

export interface PGQuestion extends BaseQuestion {
  bentukSoal: 'pg';
  pilihan: Record<OptionKey, string>;
  kunciJawaban: OptionKey;
}

export interface MatchingPromptItem {
  id: string;
  label: string;
  teks: string;
}

export interface MatchingChoiceOption {
  id: string;
  teks: string;
}

export interface MatchingQuestion extends BaseQuestion {
  bentukSoal: 'matching';
  prompts: MatchingPromptItem[];
  options: MatchingChoiceOption[];
  kunciJawaban: Record<string, string>;
}

export type Question = PGQuestion | MatchingQuestion;

export interface StudentSession {
  studentName: string;
  studentClass: StudentClass;
  pgAnswers: Record<number, OptionKey>;
  matchingAnswers: Record<number, Record<string, string>>;
  lastQuestionIndex: number;
  startedAt: string;
  submitted: boolean;
  submittedAt?: string;
}
