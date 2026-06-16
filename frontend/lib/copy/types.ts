/**
 * Core TypeScript interfaces for the Enhanced UI Copy and Messaging system
 * 
 * This module defines the type-safe interfaces for:
 * - CopyStore: Centralized repository for all application copy
 * - ToneEngine: Component for applying and validating tone guidelines
 * - CopyProvider: React context provider for copy access
 */

// ============================================================================
// Copy Store Interfaces
// ============================================================================

/**
 * Hero section copy structure
 */
export interface HeroCopy {
  brandName: string
  tagline: string[]
  description: string
  ctaPrimary: string
  ctaSecondary: string
  featureStrip: {
    label: string
    items: string[]
  }
}

/**
 * Studio workspace copy structure
 */
export interface StudioCopy {
  pageTitle: string
  pageSubtitle: string
  pageDescription: string
  uploadSection: {
    title: string
    subtitle: string
    description: string
    dragPrompt: string
    releasePrompt: string
    helpText: string
  }
  controlsSection: {
    title: string
    subtitle: string
    description: string
    ctaPrimary: string
    ctaSecondary: string
  }
  flowNotes: {
    title: string
    subtitle: string
    items: string[]
  }
}

/**
 * Processing flow copy structure
 */
export interface ProcessingCopy {
  title: string
  subtitle: string
  steps: string[]
  completionMessage: string
}

/**
 * Feature descriptions copy structure
 */
export interface FeatureCopy {
  items: Array<{
    title: string
    description: string
  }>
}

/**
 * Microcopy structure for UI elements
 */
export interface MicrocopyCopy {
  badges: Record<string, string>
  buttons: Record<string, string>
  labels: Record<string, string>
  errors: Record<string, string>
}

/**
 * Main CopyStore interface - centralized repository for all application copy
 * 
 * Validates: Requirements 1.1, 1.2, 1.3, 1.4, 19.1, 19.2
 */
export interface CopyStore {
  hero: HeroCopy
  studio: StudioCopy
  processing: ProcessingCopy
  features: FeatureCopy
  microcopy: MicrocopyCopy
  
  /**
   * Retrieve copy by key with optional variant support
   * @param key - Dot-notation path to copy (e.g., "hero.brandName")
   * @param variant - Optional variant name for A/B testing
   * @returns Copy string or fallback if key is invalid
   */
  getCopy(key: string, variant?: string): string
  
  /**
   * Update copy value with tone validation
   * @param key - Dot-notation path to copy
   * @param value - New copy value
   * @throws Error if validation fails
   */
  updateCopy(key: string, value: string): void

  /**
   * Subscribe to copy updates
   * @param callback - Called with the updated key when copy changes
   * @returns Unsubscribe function
   */
  subscribe(callback: (key: string) => void): () => void
}

// ============================================================================
// Tone Engine Interfaces
// ============================================================================

/**
 * Context for tone application
 */
export interface ToneContext {
  section: 'hero' | 'studio' | 'processing' | 'feature' | 'microcopy'
  emphasis: 'high' | 'medium' | 'low'
  audience: 'new' | 'returning' | 'expert'
}

/**
 * Tone validation result
 */
export interface ToneValidation {
  isValid: boolean
  issues: string[]
  score: number
  sophisticationScore?: number
  clarityScore?: number
  suggestions?: string[]
}

/**
 * ToneEngine interface - applies and validates tone guidelines
 * 
 * Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5, 4.1, 4.2, 4.3, 4.4, 4.5
 */
export interface ToneEngine {
  /**
   * Apply tone guidelines to text based on context
   * @param text - Original text to transform
   * @param context - Context for tone application
   * @returns Refined text with tone applied
   */
  applyTone(text: string, context: ToneContext): string
  
  /**
   * Validate text against tone guidelines
   * @param text - Text to validate
   * @returns Validation result with issues and score
   */
  validateTone(text: string): ToneValidation
  
  /**
   * Suggest alternative refined copy
   * @param text - Original text
   * @returns Array of suggested alternatives
   */
  suggestAlternatives(text: string): string[]
}

// ============================================================================
// Copy Provider Interfaces
// ============================================================================

/**
 * Copy context value provided to components
 */
export interface CopyContext {
  copy: CopyStore
  updateCopy: (key: string, value: string) => void
  locale: string
  variant: string
}

/**
 * CopyProvider props
 */
export interface CopyProviderProps {
  children: React.ReactNode
  locale?: string
  variant?: string
}

// ============================================================================
// Tone Guidelines Data Models
// ============================================================================

/**
 * Voice attributes and guidelines
 */
export interface VoiceGuidelines {
  attributes: string[]
  avoid: string[]
}

/**
 * Vocabulary transformation mappings
 */
export interface VocabularyMap {
  preferred: Record<string, string | string[]>
  forbidden: string[]
}

/**
 * Structure guidelines for different copy types
 */
export interface StructureGuidelines {
  headlines: {
    pattern: string
    maxWords: number
    style: string
    punctuation: string
  }
  descriptions: {
    pattern: string
    maxCharacters: number
    style: string
    tone: string
  }
  microcopy: {
    pattern: string
    maxWords: number
    style: string
    tone: string
  }
}

/**
 * Complete tone guidelines
 */
export interface ToneGuidelines {
  voice: VoiceGuidelines
  vocabulary: VocabularyMap
  structure: StructureGuidelines
}

// ============================================================================
// Copy Variant Support
// ============================================================================

/**
 * Copy variant for A/B testing or personalization
 */
export interface CopyVariant {
  name: string
  copy: Partial<CopyStore>
}

/**
 * Locale-specific copy
 */
export interface LocaleCopy {
  locale: string
  copy: CopyStore
}
