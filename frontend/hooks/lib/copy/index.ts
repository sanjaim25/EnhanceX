/**
 * Enhanced UI Copy and Messaging System
 * 
 * Centralized export for all copy management modules
 */

// Type definitions
export type {
  CopyStore,
  HeroCopy,
  StudioCopy,
  ProcessingCopy,
  FeatureCopy,
  MicrocopyCopy,
  ToneEngine,
  ToneContext,
  ToneValidation,
  ToneGuidelines,
  CopyContext,
  CopyProviderProps,
  VoiceGuidelines,
  VocabularyMap,
  StructureGuidelines,
  CopyVariant,
  LocaleCopy,
} from './types'

// CopyStore implementation
export {
  defaultCopy,
  CopyStoreImpl,
  createCopyStore,
} from './copy-store'

// ToneEngine implementation
export {
  toneGuidelines,
  ToneEngineImpl,
  createToneEngine,
} from './tone-engine'

// React provider and hooks
export {
  CopyProvider,
  useCopy,
  useCopyValue,
} from '../../providers/CopyProvider'
