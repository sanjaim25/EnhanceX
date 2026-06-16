/**
 * Unit tests for CopyProvider
 * 
 * Tests React context provider functionality
 */

import React from 'react'
import { render, screen, renderHook, waitFor } from '@testing-library/react'
import { CopyProvider, useCopy, useCopyValue } from '../CopyProvider'

describe('CopyProvider', () => {
  describe('provider setup', () => {
    it('should render children', () => {
      render(
        <CopyProvider>
          <div>Test Content</div>
        </CopyProvider>
      )
      
      expect(screen.getByText('Test Content')).toBeInTheDocument()
    })
    
    it('should accept locale prop', () => {
      const { rerender } = render(
        <CopyProvider locale="en">
          <div>Test</div>
        </CopyProvider>
      )
      
      expect(() => rerender(
        <CopyProvider locale="fr">
          <div>Test</div>
        </CopyProvider>
      )).not.toThrow()
    })
    
    it('should accept variant prop', () => {
      const { rerender } = render(
        <CopyProvider variant="default">
          <div>Test</div>
        </CopyProvider>
      )
      
      expect(() => rerender(
        <CopyProvider variant="premium">
          <div>Test</div>
        </CopyProvider>
      )).not.toThrow()
    })
  })
  
  describe('useCopy hook', () => {
    it('should provide copy context', () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <CopyProvider>{children}</CopyProvider>
      )
      
      const { result } = renderHook(() => useCopy(), { wrapper })
      
      expect(result.current.copy).toBeDefined()
      expect(result.current.updateCopy).toBeDefined()
      expect(result.current.locale).toBeDefined()
      expect(result.current.variant).toBeDefined()
    })
    
    it('should throw error when used outside provider', () => {
      // Suppress console.error for this test
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()
      
      expect(() => {
        renderHook(() => useCopy())
      }).toThrow('useCopy must be used within a CopyProvider')
      
      consoleSpy.mockRestore()
    })
    
    it('should provide access to copy store', () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <CopyProvider>{children}</CopyProvider>
      )
      
      const { result } = renderHook(() => useCopy(), { wrapper })
      
      expect(result.current.copy.hero).toBeDefined()
      expect(result.current.copy.hero.brandName).toBe('LUMINAI')
    })
    
    it('should provide updateCopy function', () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <CopyProvider>{children}</CopyProvider>
      )
      
      const { result } = renderHook(() => useCopy(), { wrapper })
      
      expect(typeof result.current.updateCopy).toBe('function')
    })
    
    it('should update copy when updateCopy is called', () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <CopyProvider>{children}</CopyProvider>
      )
      
      const { result } = renderHook(() => useCopy(), { wrapper })
      
      // Update copy
      result.current.updateCopy('hero.brandName', 'NEW BRAND')
      
      // Verify update
      expect(result.current.copy.hero.brandName).toBe('NEW BRAND')
    })
  })
  
  describe('useCopyValue hook', () => {
    it('should return copy value for valid key', () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <CopyProvider>{children}</CopyProvider>
      )
      
      const { result } = renderHook(() => useCopyValue('hero.brandName'), { wrapper })
      
      expect(result.current).toBe('LUMINAI')
    })
    
    it('should update when copy changes', async () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <CopyProvider>{children}</CopyProvider>
      )
      
      const { result: copyResult } = renderHook(() => useCopy(), { wrapper })
      const { result: valueResult } = renderHook(() => useCopyValue('hero.brandName'), { wrapper })
      
      expect(valueResult.current).toBe('LUMINAI')
      
      // Update copy
      copyResult.current.updateCopy('hero.brandName', 'UPDATED BRAND')
      
      // Wait for update to propagate
      await waitFor(() => {
        expect(valueResult.current).toBe('UPDATED BRAND')
      })
    })
  })
  
  describe('locale handling', () => {
    it('should provide current locale', () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <CopyProvider locale="fr">{children}</CopyProvider>
      )
      
      const { result } = renderHook(() => useCopy(), { wrapper })
      
      expect(result.current.locale).toBe('fr')
    })
    
    it('should default to "en" locale', () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <CopyProvider>{children}</CopyProvider>
      )
      
      const { result } = renderHook(() => useCopy(), { wrapper })
      
      expect(result.current.locale).toBe('en')
    })
  })
  
  describe('variant handling', () => {
    it('should provide current variant', () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <CopyProvider variant="premium">{children}</CopyProvider>
      )
      
      const { result } = renderHook(() => useCopy(), { wrapper })
      
      expect(result.current.variant).toBe('premium')
    })
    
    it('should default to "default" variant', () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <CopyProvider>{children}</CopyProvider>
      )
      
      const { result } = renderHook(() => useCopy(), { wrapper })
      
      expect(result.current.variant).toBe('default')
    })
  })
  
  describe('component integration', () => {
    it('should work with functional components', () => {
      function TestComponent() {
        const { copy } = useCopy()
        return <div>{copy.hero.brandName}</div>
      }
      
      render(
        <CopyProvider>
          <TestComponent />
        </CopyProvider>
      )
      
      expect(screen.getByText('LUMINAI')).toBeInTheDocument()
    })
    
    it('should provide copy to multiple components', () => {
      function Component1() {
        const { copy } = useCopy()
        return <div data-testid="comp1">{copy.hero.brandName}</div>
      }
      
      function Component2() {
        const { copy } = useCopy()
        return <div data-testid="comp2">{copy.studio.pageTitle}</div>
      }
      
      render(
        <CopyProvider>
          <Component1 />
          <Component2 />
        </CopyProvider>
      )
      
      expect(screen.getByTestId('comp1')).toHaveTextContent('LUMINAI')
      expect(screen.getByTestId('comp2')).toHaveTextContent('Atelier')
    })
  })
})
