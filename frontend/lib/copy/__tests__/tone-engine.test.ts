/**
 * Unit tests for ToneEngine
 * 
 * Tests tone application and validation functionality
 */

import { createToneEngine, toneGuidelines } from '../tone-engine'
import type { ToneEngine, ToneContext } from '../types'

describe('ToneEngine', () => {
  let toneEngine: ToneEngine
  
  beforeEach(() => {
    toneEngine = createToneEngine()
  })
  
  describe('validateTone', () => {
    it('should validate copy without forbidden words', () => {
      const validation = toneEngine.validateTone('Commence the refinement process')
      
      expect(validation.isValid).toBe(true)
      expect(validation.issues).toHaveLength(0)
    })
    
    it('should reject copy with forbidden words', () => {
      const validation = toneEngine.validateTone('This is cool stuff')
      
      expect(validation.isValid).toBe(false)
      expect(validation.issues.length).toBeGreaterThan(0)
      expect(validation.issues[0]).toContain('Forbidden vocabulary')
    })
    
    it('should identify specific forbidden words', () => {
      const validation = toneEngine.validateTone('This is awesome stuff')
      
      expect(validation.issues[0]).toContain('awesome')
      expect(validation.issues[0]).toContain('stuff')
    })
    
    it('should calculate sophistication score', () => {
      const validation = toneEngine.validateTone('Commence the refinement')
      
      expect(validation.sophisticationScore).toBeDefined()
      expect(validation.sophisticationScore).toBeGreaterThan(0)
    })
    
    it('should calculate clarity score', () => {
      const validation = toneEngine.validateTone('Commence the refinement')
      
      expect(validation.clarityScore).toBeDefined()
      expect(validation.clarityScore).toBeGreaterThan(0)
    })
    
    it('should provide suggestions for invalid copy', () => {
      const validation = toneEngine.validateTone('This is cool stuff')
      
      expect(validation.suggestions).toBeDefined()
      expect(validation.suggestions!.length).toBeGreaterThan(0)
    })
    
    it('should complete validation within 10 milliseconds', () => {
      const start = performance.now()
      toneEngine.validateTone('Commence the refinement process with precision')
      const end = performance.now()
      
      expect(end - start).toBeLessThan(10)
    })
  })
  
  describe('applyTone', () => {
    it('should transform common vocabulary to refined alternatives', () => {
      const context: ToneContext = {
        section: 'hero',
        emphasis: 'high',
        audience: 'new'
      }
      
      const result = toneEngine.applyTone('Start the process', context)
      
      expect(result).toContain('Commence')
      expect(result).not.toContain('Start')
    })
    
    it('should preserve semantic meaning', () => {
      const context: ToneContext = {
        section: 'studio',
        emphasis: 'medium',
        audience: 'returning'
      }
      
      const original = 'Upload your image to begin'
      const result = toneEngine.applyTone(original, context)
      
      // Should still convey the same action
      expect(result.toLowerCase()).toMatch(/introduce|present|upload/)
      expect(result.toLowerCase()).toMatch(/commence|begin|initiate/)
    })
    
    it('should apply headline structure for hero section', () => {
      const context: ToneContext = {
        section: 'hero',
        emphasis: 'high',
        audience: 'new'
      }
      
      const result = toneEngine.applyTone('This is a very long headline with many words', context)
      const wordCount = result.split(/\s+/).length
      
      expect(wordCount).toBeLessThanOrEqual(6)
    })
    
    it('should apply Title Case for headlines', () => {
      const context: ToneContext = {
        section: 'hero',
        emphasis: 'high',
        audience: 'new'
      }
      
      const result = toneEngine.applyTone('create amazing results', context)
      
      // First letter should be uppercase
      expect(result[0]).toBe(result[0].toUpperCase())
    })
    
    it('should apply UPPERCASE for microcopy', () => {
      const context: ToneContext = {
        section: 'microcopy',
        emphasis: 'low',
        audience: 'new'
      }
      
      const result = toneEngine.applyTone('active status', context)
      
      expect(result).toBe(result.toUpperCase())
    })
    
    it('should adjust for high emphasis', () => {
      const highContext: ToneContext = {
        section: 'hero',
        emphasis: 'high',
        audience: 'new'
      }
      
      const lowContext: ToneContext = {
        section: 'hero',
        emphasis: 'low',
        audience: 'new'
      }
      
      const text = 'Create great results'
      const highResult = toneEngine.applyTone(text, highContext)
      const lowResult = toneEngine.applyTone(text, lowContext)
      
      // High emphasis should use more dramatic vocabulary
      expect(highResult).not.toBe(lowResult)
    })
    
    it('should adjust for expert audience', () => {
      const expertContext: ToneContext = {
        section: 'studio',
        emphasis: 'medium',
        audience: 'expert'
      }
      
      const newContext: ToneContext = {
        section: 'studio',
        emphasis: 'medium',
        audience: 'new'
      }
      
      const text = 'Adjust the settings'
      const expertResult = toneEngine.applyTone(text, expertContext)
      const newResult = toneEngine.applyTone(text, newContext)
      
      // Expert audience should get more technical terminology
      expect(expertResult).not.toBe(newResult)
    })
  })
  
  describe('suggestAlternatives', () => {
    it('should provide alternative refined copy', () => {
      const alternatives = toneEngine.suggestAlternatives('Start the process')
      
      expect(alternatives).toBeDefined()
      expect(alternatives.length).toBeGreaterThan(0)
    })
    
    it('should provide different alternatives', () => {
      const alternatives = toneEngine.suggestAlternatives('Upload your image')
      
      // All alternatives should be different from each other
      const uniqueAlternatives = new Set(alternatives)
      expect(uniqueAlternatives.size).toBe(alternatives.length)
    })
  })
  
  describe('tone guidelines', () => {
    it('should have defined voice attributes', () => {
      expect(toneGuidelines.voice.attributes).toBeDefined()
      expect(toneGuidelines.voice.attributes.length).toBeGreaterThan(0)
    })
    
    it('should have forbidden vocabulary list', () => {
      expect(toneGuidelines.vocabulary.forbidden).toBeDefined()
      expect(toneGuidelines.vocabulary.forbidden.length).toBeGreaterThan(0)
    })
    
    it('should have preferred vocabulary mappings', () => {
      expect(toneGuidelines.vocabulary.preferred).toBeDefined()
      expect(Object.keys(toneGuidelines.vocabulary.preferred).length).toBeGreaterThan(0)
    })
    
    it('should have structure guidelines', () => {
      expect(toneGuidelines.structure.headlines).toBeDefined()
      expect(toneGuidelines.structure.descriptions).toBeDefined()
      expect(toneGuidelines.structure.microcopy).toBeDefined()
    })
  })
})
