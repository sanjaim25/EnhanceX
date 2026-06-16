/**
 * Property-based tests for Enhanced UI Copy and Messaging
 * 
 * Uses fast-check to verify properties hold across all valid inputs
 * 
 * **Validates: Requirements 1.4, 19.1, 19.2**
 */

import fc from 'fast-check'
import { createCopyStore } from '../copy-store'
import { createToneEngine } from '../tone-engine'
import type { ToneContext } from '../types'

describe('Copy System Properties', () => {
  describe('Property 1: Forbidden Vocabulary Exclusion', () => {
    it('should never contain forbidden words in default copy', () => {
      const copyStore = createCopyStore()
      const toneEngine = createToneEngine()
      
      // Get all copy values
      const allCopy = [
        copyStore.hero.brandName,
        ...copyStore.hero.tagline,
        copyStore.hero.description,
        copyStore.hero.ctaPrimary,
        copyStore.hero.ctaSecondary,
        copyStore.studio.pageTitle,
        copyStore.studio.pageSubtitle,
        copyStore.processing.title,
        ...copyStore.processing.steps,
        ...copyStore.features.items.map(f => f.title),
        ...copyStore.features.items.map(f => f.description),
        ...Object.values(copyStore.microcopy.badges),
        ...Object.values(copyStore.microcopy.buttons),
        ...Object.values(copyStore.microcopy.labels),
        ...Object.values(copyStore.microcopy.errors),
      ]
      
      // Validate each copy string
      allCopy.forEach(copy => {
        const validation = toneEngine.validateTone(copy)
        const hasForbiddenWords = validation.issues.some(issue => 
          issue.includes('Forbidden vocabulary')
        )
        expect(hasForbiddenWords).toBe(false)
      })
    })
  })
  
  describe('Property 2: Invalid Key Fallback', () => {
    it('should return fallback for any invalid key without throwing', () => {
      fc.assert(
        fc.property(
          fc.string({ minLength: 1, maxLength: 50 }),
          (invalidKey) => {
            const copyStore = createCopyStore()
            const consoleSpy = jest.spyOn(console, 'warn').mockImplementation()
            
            // Should not throw
            const result = copyStore.getCopy(invalidKey)
            
            // Should return fallback
            expect(result).toContain('[Missing:')
            
            consoleSpy.mockRestore()
            return true
          }
        ),
        { numRuns: 50 }
      )
    })
  })
  
  describe('Property 3: Copy Update Notification', () => {
    it('should notify listeners for any valid copy update', () => {
      const copyStore = createCopyStore()
      let notificationCount = 0
      
      // Subscribe to updates
      copyStore.subscribe(() => {
        notificationCount++
      })
      
      // Update copy
      copyStore.updateCopy('hero.brandName', 'NEW BRAND')
      
      // Should have been notified
      expect(notificationCount).toBeGreaterThan(0)
    })
  })
  
  describe('Property 8: Sophistication Score Calculation', () => {
    it('should calculate sophistication score for any text', () => {
      fc.assert(
        fc.property(
          fc.string({ minLength: 5, maxLength: 100 }),
          (text) => {
            const toneEngine = createToneEngine()
            const validation = toneEngine.validateTone(text)
            
            // Should have a sophistication score
            expect(validation.sophisticationScore).toBeDefined()
            expect(typeof validation.sophisticationScore).toBe('number')
            expect(validation.sophisticationScore).toBeGreaterThanOrEqual(0)
            expect(validation.sophisticationScore).toBeLessThanOrEqual(100)
            
            return true
          }
        ),
        { numRuns: 50 }
      )
    })
  })
  
  describe('Property 10: Common Vocabulary Transformation', () => {
    it('should transform common words to refined alternatives', () => {
      const toneEngine = createToneEngine()
      const context: ToneContext = {
        section: 'hero',
        emphasis: 'high',
        audience: 'new'
      }
      
      const commonWords = ['start', 'make', 'improve', 'upload', 'process']
      
      commonWords.forEach(word => {
        const text = `Please ${word} the task`
        const result = toneEngine.applyTone(text, context)
        
        // Should not contain the common word (case-insensitive)
        expect(result.toLowerCase()).not.toContain(word.toLowerCase())
      })
    })
  })
  
  describe('Property 11: Transformed Copy Vocabulary Compliance', () => {
    it('should never produce forbidden vocabulary after transformation', () => {
      fc.assert(
        fc.property(
          fc.string({ minLength: 5, maxLength: 50 }),
          fc.constantFrom<'hero' | 'studio' | 'processing' | 'feature' | 'microcopy'>(
            'hero', 'studio', 'processing', 'feature', 'microcopy'
          ),
          fc.constantFrom<'high' | 'medium' | 'low'>('high', 'medium', 'low'),
          fc.constantFrom<'new' | 'returning' | 'expert'>('new', 'returning', 'expert'),
          (text, section, emphasis, audience) => {
            const toneEngine = createToneEngine()
            const context: ToneContext = { section, emphasis, audience }
            
            const transformed = toneEngine.applyTone(text, context)
            const validation = toneEngine.validateTone(transformed)
            
            // Should not have forbidden vocabulary
            const hasForbiddenWords = validation.issues.some(issue => 
              issue.includes('Forbidden vocabulary')
            )
            
            expect(hasForbiddenWords).toBe(false)
            return true
          }
        ),
        { numRuns: 30 }
      )
    })
  })
  
  describe('Property 12: Unknown Word Preservation', () => {
    it('should preserve words without refined alternatives', () => {
      const toneEngine = createToneEngine()
      const context: ToneContext = {
        section: 'studio',
        emphasis: 'medium',
        audience: 'new'
      }
      
      // Use a made-up word that has no mapping
      const text = 'The xylophone resonates beautifully'
      const result = toneEngine.applyTone(text, context)
      
      // Should preserve 'xylophone' since it has no mapping
      expect(result.toLowerCase()).toContain('xylophone')
    })
  })
  
  describe('Property 13: Headline Word Count Limit', () => {
    it('should enforce max 6 words for headlines', () => {
      fc.assert(
        fc.property(
          fc.array(fc.word(), { minLength: 7, maxLength: 15 }),
          (words) => {
            const toneEngine = createToneEngine()
            const context: ToneContext = {
              section: 'hero',
              emphasis: 'high',
              audience: 'new'
            }
            
            const text = words.join(' ')
            const result = toneEngine.applyTone(text, context)
            const resultWords = result.split(/\s+/)
            
            expect(resultWords.length).toBeLessThanOrEqual(6)
            return true
          }
        ),
        { numRuns: 30 }
      )
    })
  })
  
  describe('Property 16: Microcopy Word Count Limit', () => {
    it('should enforce max 4 words for microcopy', () => {
      fc.assert(
        fc.property(
          fc.array(fc.word(), { minLength: 5, maxLength: 10 }),
          (words) => {
            const toneEngine = createToneEngine()
            const context: ToneContext = {
              section: 'microcopy',
              emphasis: 'low',
              audience: 'new'
            }
            
            const text = words.join(' ')
            const result = toneEngine.applyTone(text, context)
            const resultWords = result.split(/\s+/)
            
            expect(resultWords.length).toBeLessThanOrEqual(4)
            return true
          }
        ),
        { numRuns: 30 }
      )
    })
  })
  
  describe('Property 17: Label Uppercase Formatting', () => {
    it('should enforce UPPERCASE for microcopy labels', () => {
      fc.assert(
        fc.property(
          fc.string({ minLength: 3, maxLength: 20 }),
          (text) => {
            const toneEngine = createToneEngine()
            const context: ToneContext = {
              section: 'microcopy',
              emphasis: 'low',
              audience: 'new'
            }
            
            const result = toneEngine.applyTone(text, context)
            
            // Should be all uppercase
            expect(result).toBe(result.toUpperCase())
            return true
          }
        ),
        { numRuns: 30 }
      )
    })
  })
  
  describe('Property 18: Clarity Score Calculation', () => {
    it('should calculate clarity score for any transformed text', () => {
      fc.assert(
        fc.property(
          fc.string({ minLength: 10, maxLength: 100 }),
          (text) => {
            const toneEngine = createToneEngine()
            const context: ToneContext = {
              section: 'studio',
              emphasis: 'medium',
              audience: 'new'
            }
            
            const transformed = toneEngine.applyTone(text, context)
            const validation = toneEngine.validateTone(transformed)
            
            // Should have a clarity score
            expect(validation.clarityScore).toBeDefined()
            expect(typeof validation.clarityScore).toBe('number')
            expect(validation.clarityScore).toBeGreaterThanOrEqual(0)
            expect(validation.clarityScore).toBeLessThanOrEqual(100)
            
            return true
          }
        ),
        { numRuns: 30 }
      )
    })
  })
})
