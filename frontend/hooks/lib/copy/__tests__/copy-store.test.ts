/**
 * Unit tests for CopyStore
 * 
 * Tests basic functionality of the CopyStore implementation
 */

import { createCopyStore, defaultCopy } from '../copy-store'
import type { CopyStore } from '../types'

describe('CopyStore', () => {
  let copyStore: CopyStore
  
  beforeEach(() => {
    copyStore = createCopyStore()
  })
  
  describe('getCopy', () => {
    it('should return copy for valid keys', () => {
      const brandName = copyStore.getCopy('hero.brandName')
      expect(brandName).toBe('LUMINAI')
    })
    
    it('should return fallback for invalid keys', () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation()
      const result = copyStore.getCopy('invalid.key')
      
      expect(result).toBe('[Missing: invalid.key]')
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('Invalid copy key: "invalid.key"')
      )
      
      consoleSpy.mockRestore()
    })
    
    it('should return copy within 1 millisecond', () => {
      const start = performance.now()
      copyStore.getCopy('hero.brandName')
      const end = performance.now()
      
      expect(end - start).toBeLessThan(1)
    })
  })
  
  describe('updateCopy', () => {
    it('should update copy for valid keys', () => {
      copyStore.updateCopy('hero.brandName', 'NEW BRAND')
      const result = copyStore.getCopy('hero.brandName')
      
      expect(result).toBe('NEW BRAND')
    })
    
    it('should throw error for invalid keys', () => {
      expect(() => {
        copyStore.updateCopy('invalid.key', 'value')
      }).toThrow('Cannot update invalid copy key')
    })
    
    it('should throw error for empty values', () => {
      expect(() => {
        copyStore.updateCopy('hero.brandName', '')
      }).toThrow('Cannot set copy to empty value')
    })
  })
  
  describe('property access', () => {
    it('should provide access to hero section', () => {
      expect(copyStore.hero).toBeDefined()
      expect(copyStore.hero.brandName).toBe('LUMINAI')
    })
    
    it('should provide access to studio section', () => {
      expect(copyStore.studio).toBeDefined()
      expect(copyStore.studio.pageTitle).toBe('Atelier')
    })
    
    it('should provide access to processing section', () => {
      expect(copyStore.processing).toBeDefined()
      expect(copyStore.processing.title).toBe('Refining your masterwork')
    })
    
    it('should provide access to features section', () => {
      expect(copyStore.features).toBeDefined()
      expect(copyStore.features.items).toHaveLength(4)
    })
    
    it('should provide access to microcopy section', () => {
      expect(copyStore.microcopy).toBeDefined()
      expect(copyStore.microcopy.badges).toBeDefined()
    })
  })
  
  describe('type safety', () => {
    it('should enforce TypeScript types at compile time', () => {
      // This test verifies that TypeScript compilation succeeds
      // The actual type checking happens at compile time
      const hero = copyStore.hero
      const brandName: string = hero.brandName
      const tagline: string[] = hero.tagline
      
      expect(typeof brandName).toBe('string')
      expect(Array.isArray(tagline)).toBe(true)
    })
  })
})
