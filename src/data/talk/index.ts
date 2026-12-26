import type { TalkLesson } from '../../types';
import { TALK_A1 } from './talkA1';
import { TALK_A2 } from './talkA2';
import { TALK_B1 } from './talkB1';

/** Una práctica de conversación por unidad, en el orden del curso. */
export const TALK_LESSONS: TalkLesson[] = [...TALK_A1, ...TALK_A2, ...TALK_B1];
