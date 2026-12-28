import type { ComprehensionExercise } from '../../types';
import { COMPREHENSION_A2 } from './comprehensionA2';
import { COMPREHENSION_B1A } from './comprehensionB1a';
import { COMPREHENSION_B1B } from './comprehensionB1b';

/** Lecturas y audios con preguntas de examen: cuatro por unidad, de la U8 a la U23, en el orden del curso. */
export const COMPREHENSION: ComprehensionExercise[] = [...COMPREHENSION_A2, ...COMPREHENSION_B1A, ...COMPREHENSION_B1B];
