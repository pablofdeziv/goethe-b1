import { HOEREN_GUIDE } from './hoeren';
import { LESEN_GUIDE } from './lesen';
import { SCHREIBEN_GUIDE } from './schreiben';
import { SPRECHEN_GUIDE } from './sprechen';
import type { ExamGuide, ExamModuleId } from './types';

export type { ExamGuide, ExamModuleId, GuidePart, GuidePhrase, GuideQuestion, GuideVariant } from './types';

export const EXAM_GUIDES: Record<ExamModuleId, ExamGuide> = {
  lesen: LESEN_GUIDE,
  hoeren: HOEREN_GUIDE,
  schreiben: SCHREIBEN_GUIDE,
  sprechen: SPRECHEN_GUIDE
};
