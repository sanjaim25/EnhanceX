/**
 * ToneEngine implementation - applies and validates tone guidelines
 * 
 * Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5, 4.1, 4.2, 4.3, 4.4, 4.5,
 *            5.1, 5.2, 5.3, 5.4, 5.5, 6.1, 6.2, 6.3, 6.4, 15.1, 15.2, 15.3,
 *            15.4, 15.5, 16.1, 16.2, 16.3, 16.4, 16.5, 17.1, 17.2, 17.3,
 *            17.4, 17.5, 18.4
 */

import type {
  ToneEngine,
  ToneContext,
  ToneValidation,
  ToneGuidelines,
} from './types'

/**
 * Tone guidelines configuration
 */
export const toneGuidelines: ToneGuidelines = {
  voice: {
    attributes: [
      'Sophisticated',
      'Precise',
      'Dramatic',
      'Refined',
      'Exclusive'
    ],
    avoid: [
      'Casual language',
      'Slang or colloquialisms',
      'Overly technical jargon',
      'Apologetic tone',
      'Excessive enthusiasm'
    ]
  },
  
  vocabulary: {
    preferred: {
      'start': 'commence',
      'begin': 'initiate',
      'make': 'create',
      'create': 'craft',
      'build': 'architect',
      'improve': 'enhance',
      'enhance': 'elevate',
      'better': 'refine',
      'picture': 'frame',
      'image': 'composition',
      'photo': 'work',
      'upload': 'introduce',
      'add': 'present',
      'select': 'curate',
      'process': 'refine',
      'transform': 'reconstruct',
      'result': 'masterwork',
      'output': 'creation',
      'workspace': 'atelier',
      'studio': 'atelier',
      'settings': 'parameters',
      'config': 'architecture',
      'options': 'sequence',
      'choose': 'select',
      'pick': 'designate',
      'use': 'employ',
      'get': 'acquire',
      'show': 'present',
      'see': 'witness',
      'look': 'observe',
      'view': 'review',
      'check': 'verify',
      'test': 'validate',
      'try': 'attempt',
      'help': 'assist',
      'guide': 'direct',
      'tell': 'inform',
      'give': 'provide',
      'take': 'acquire',
      'put': 'position',
      'set': 'establish',
      'change': 'modify',
      'update': 'revise',
      'fix': 'resolve',
      'error': 'issue',
      'problem': 'concern',
      'issue': 'matter'
    },
    forbidden: [
      'stuff',
      'things',
      'cool',
      'awesome',
      'nice',
      'good',
      'bad',
      'broken',
      'oops',
      'uh-oh',
      'yay',
      'nope',
      'yeah',
      'ok',
      'okay'
    ]
  },
  
  structure: {
    headlines: {
      pattern: 'Short. Dramatic. Impactful.',
      maxWords: 6,
      style: 'Title Case',
      punctuation: 'Minimal - use periods for emphasis'
    },
    descriptions: {
      pattern: 'Concise yet evocative. Paint a picture with precision.',
      maxCharacters: 200,
      style: 'Sentence case',
      tone: 'Confident and refined'
    },
    microcopy: {
      pattern: 'Clear. Direct. Sophisticated.',
      maxWords: 4,
      style: 'UPPERCASE for labels, Title Case for buttons',
      tone: 'Authoritative yet approachable'
    }
  }
}

/**
 * Minimum thresholds for validation
 */
const MINIMUM_SOPHISTICATION_THRESHOLD = 60
const MINIMUM_CLARITY_THRESHOLD = 70

/**
 * ToneEngine class implementation
 */
export class ToneEngineImpl implements ToneEngine {
  private guidelines: ToneGuidelines
  
  constructor(guidelines: ToneGuidelines = toneGuidelines) {
    this.guidelines = guidelines
  }
  
  /**
   * Apply tone guidelines to text based on context
   * Validates: Requirements 4.1, 4.2, 4.3, 4.5, 16.1, 16.2, 16.3, 16.4, 16.5, 17.1, 17.2, 17.3
   */
  applyTone(text: string, context: ToneContext): string {
    if (!text || text.trim() === '') {
      return text
    }
    
    let transformed = text
    
    // Step 1: Apply vocabulary transformations
    transformed = this.transformVocabulary(transformed, context)
    
    // Step 2: Apply structure rules based on section
    transformed = this.applyStructure(transformed, context)
    
    // Step 3: Adjust for emphasis level
    transformed = this.adjustEmphasis(transformed, context.emphasis)
    
    // Step 4: Adjust for audience
    transformed = this.adjustForAudience(transformed, context.audience)
    
    // Step 5: Ensure clarity is maintained
    const clarityScore = this.calculateClarityScore(transformed)
    if (clarityScore < MINIMUM_CLARITY_THRESHOLD) {
      transformed = this.balanceSophisticationWithClarity(transformed, text)
    }
    
    return transformed
  }
  
  /**
   * Transform vocabulary to refined alternatives
   * Validates: Requirements 4.1, 4.2, 4.3, 4.4, 4.5
   */
  private transformVocabulary(text: string, context: ToneContext): string {
    let transformed = text
    const { preferred } = this.guidelines.vocabulary
    
    // Replace common words with refined alternatives
    for (const [common, refined] of Object.entries(preferred)) {
      const refinedWord = typeof refined === 'string' ? refined : refined[0]
      
      // Use word boundaries to avoid partial matches
      const regex = new RegExp(`\\b${common}\\b`, 'gi')
      transformed = transformed.replace(regex, (match) => {
        // Preserve original case pattern
        if (match === match.toUpperCase()) {
          return refinedWord.toUpperCase()
        } else if (match[0] === match[0].toUpperCase()) {
          return refinedWord.charAt(0).toUpperCase() + refinedWord.slice(1)
        }
        return refinedWord
      })
    }
    
    return transformed
  }
  
  /**
   * Apply structure rules based on context
   * Validates: Requirements 5.1, 5.2, 5.3, 5.4, 5.5
   */
  private applyStructure(text: string, context: ToneContext): string {
    const { section } = context
    
    if (section === 'hero' || section === 'feature') {
      // Apply headline structure
      return this.applyHeadlineStructure(text)
    } else if (section === 'microcopy') {
      // Apply microcopy structure
      return this.applyMicrocopyStructure(text)
    }
    
    return text
  }
  
  /**
   * Apply headline structure rules
   * Validates: Requirements 5.1, 5.2
   */
  private applyHeadlineStructure(text: string): string {
    const words = text.trim().split(/\s+/)
    
    // Enforce max 6 words
    const truncated = words.slice(0, this.guidelines.structure.headlines.maxWords).join(' ')
    
    // Apply Title Case
    return this.toTitleCase(truncated)
  }
  
  /**
   * Apply microcopy structure rules
   * Validates: Requirements 5.4, 5.5
   */
  private applyMicrocopyStructure(text: string): string {
    const words = text.trim().split(/\s+/)
    
    // Enforce max 4 words
    const truncated = words.slice(0, this.guidelines.structure.microcopy.maxWords).join(' ')
    
    // Apply UPPERCASE for labels
    return truncated.toUpperCase()
  }
  
  /**
   * Convert text to Title Case
   */
  private toTitleCase(text: string): string {
    const smallWords = ['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'with']
    
    return text
      .toLowerCase()
      .split(' ')
      .map((word, index) => {
        if (index === 0 || !smallWords.includes(word)) {
          return word.charAt(0).toUpperCase() + word.slice(1)
        }
        return word
      })
      .join(' ')
  }
  
  /**
   * Adjust text based on emphasis level
   * Validates: Requirements 16.2, 16.3
   */
  private adjustEmphasis(text: string, emphasis: 'high' | 'medium' | 'low'): string {
    if (emphasis === 'high') {
      // Add dramatic vocabulary for high emphasis
      return text
        .replace(/\bgood\b/gi, 'exceptional')
        .replace(/\bgreat\b/gi, 'extraordinary')
        .replace(/\bnice\b/gi, 'exquisite')
    } else if (emphasis === 'low') {
      // Use more approachable language for low emphasis
      return text
        .replace(/\bexceptional\b/gi, 'refined')
        .replace(/\bextraordinary\b/gi, 'elevated')
    }
    
    return text
  }
  
  /**
   * Adjust text based on audience
   * Validates: Requirements 16.4, 16.5
   */
  private adjustForAudience(text: string, audience: 'new' | 'returning' | 'expert'): string {
    if (audience === 'expert') {
      // Use more technical refined terminology
      return text
        .replace(/\bpicture\b/gi, 'composition')
        .replace(/\bsettings\b/gi, 'parameters')
        .replace(/\bprocess\b/gi, 'algorithm')
    } else if (audience === 'new') {
      // Prioritize clarity alongside sophistication
      return text
        .replace(/\balgorithm\b/gi, 'process')
        .replace(/\bparameters\b/gi, 'settings')
    }
    
    return text
  }
  
  /**
   * Calculate clarity score for text
   * Validates: Requirements 6.1, 6.2
   */
  private calculateClarityScore(text: string): number {
    let score = 100
    
    // Penalize very long sentences
    const sentences = text.split(/[.!?]+/)
    const avgSentenceLength = sentences.reduce((sum, s) => sum + s.split(/\s+/).length, 0) / sentences.length
    if (avgSentenceLength > 20) {
      score -= 10
    }
    
    // Penalize excessive complexity
    const complexWords = text.split(/\s+/).filter(word => word.length > 12).length
    const totalWords = text.split(/\s+/).length
    const complexityRatio = complexWords / totalWords
    if (complexityRatio > 0.3) {
      score -= 15
    }
    
    // Penalize unclear structure
    if (text.length > 200 && !text.includes('.') && !text.includes(',')) {
      score -= 10
    }
    
    return Math.max(0, score)
  }
  
  /**
   * Balance sophistication with clarity
   * Validates: Requirements 6.2, 6.3, 6.4, 17.3
   */
  private balanceSophisticationWithClarity(sophisticated: string, original: string): string {
    // If sophistication compromises clarity, use a middle ground
    // This is a simplified implementation - a real one would use NLP
    
    // Keep the structure but simplify some vocabulary
    return sophisticated
      .replace(/\bcommence\b/gi, 'begin')
      .replace(/\barchitect\b/gi, 'create')
      .replace(/\bacquire\b/gi, 'get')
  }
  
  /**
   * Validate text against tone guidelines
   * Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5, 15.1, 15.2, 15.3, 15.4, 15.5
   */
  validateTone(text: string): ToneValidation {
    const validation: ToneValidation = {
      isValid: true,
      issues: [],
      score: 100,
      sophisticationScore: 0,
      clarityScore: 0,
      suggestions: []
    }
    
    // Check for forbidden vocabulary
    const forbiddenWords = this.findForbiddenWords(text)
    if (forbiddenWords.length > 0) {
      validation.isValid = false
      validation.issues.push(`Forbidden vocabulary: ${forbiddenWords.join(', ')}`)
      validation.score -= 10 * forbiddenWords.length
      
      // Suggest alternatives
      forbiddenWords.forEach(word => {
        const alternative = this.guidelines.vocabulary.preferred[word.toLowerCase()]
        if (alternative) {
          validation.suggestions!.push(`Replace "${word}" with "${alternative}"`)
        }
      })
    }
    
    // Calculate sophistication score
    validation.sophisticationScore = this.calculateSophisticationScore(text)
    if (validation.sophisticationScore < MINIMUM_SOPHISTICATION_THRESHOLD) {
      validation.isValid = false
      validation.issues.push(`Sophistication score (${validation.sophisticationScore}) below threshold (${MINIMUM_SOPHISTICATION_THRESHOLD})`)
      validation.score -= 20
      validation.suggestions!.push('Use more refined vocabulary and dramatic structure')
    }
    
    // Calculate clarity score
    validation.clarityScore = this.calculateClarityScore(text)
    if (validation.clarityScore < MINIMUM_CLARITY_THRESHOLD) {
      validation.isValid = false
      validation.issues.push(`Clarity score (${validation.clarityScore}) below threshold (${MINIMUM_CLARITY_THRESHOLD})`)
      validation.score -= 25
      validation.suggestions!.push('Simplify sentence structure while maintaining sophistication')
    }
    
    // Ensure score doesn't go negative
    validation.score = Math.max(0, validation.score)
    
    return validation
  }
  
  /**
   * Find forbidden words in text
   * Validates: Requirements 3.2, 15.3
   */
  private findForbiddenWords(text: string): string[] {
    const { forbidden } = this.guidelines.vocabulary
    const words = text.toLowerCase().split(/\b/)
    
    return forbidden.filter(forbiddenWord => 
      words.includes(forbiddenWord.toLowerCase())
    )
  }
  
  /**
   * Calculate sophistication score
   * Validates: Requirements 3.4, 3.5
   */
  private calculateSophisticationScore(text: string): number {
    let score = 50 // Base score
    
    const { preferred } = this.guidelines.vocabulary
    const words = text.toLowerCase().split(/\b/)
    
    // Award points for refined vocabulary
    const refinedWords = Object.values(preferred).flat()
    const refinedCount = words.filter(word => 
      refinedWords.some(refined => 
        typeof refined === 'string' && refined.toLowerCase() === word
      )
    ).length
    
    score += refinedCount * 5
    
    // Award points for proper structure
    if (text.length > 0 && text[0] === text[0].toUpperCase()) {
      score += 5
    }
    
    // Award points for conciseness
    const wordCount = text.split(/\s+/).length
    if (wordCount <= 10) {
      score += 10
    }
    
    return Math.min(100, score)
  }
  
  /**
   * Suggest alternative refined copy
   * Validates: Requirements 3.3, 15.5
   */
  suggestAlternatives(text: string): string[] {
    const alternatives: string[] = []
    
    // Generate alternatives with different emphasis levels
    const contexts: ToneContext[] = [
      { section: 'hero', emphasis: 'high', audience: 'new' },
      { section: 'studio', emphasis: 'medium', audience: 'returning' },
      { section: 'feature', emphasis: 'high', audience: 'expert' }
    ]
    
    contexts.forEach(context => {
      const alternative = this.applyTone(text, context)
      if (alternative !== text && !alternatives.includes(alternative)) {
        alternatives.push(alternative)
      }
    })
    
    return alternatives
  }
}

/**
 * Create a new ToneEngine instance
 */
export function createToneEngine(guidelines?: ToneGuidelines): ToneEngine {
  return new ToneEngineImpl(guidelines)
}
