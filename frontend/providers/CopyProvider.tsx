/**
 * CopyProvider - React context provider for copy access throughout the component tree
 * 
 * Validates: Requirements 13.1, 13.2, 13.3, 13.4, 13.5, 20.1, 20.2, 20.3
 */

'use client'

import React, { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react'
import type { CopyStore, CopyContext, CopyProviderProps } from '@/lib/copy/types'
import { createCopyStore, defaultCopy } from '@/lib/copy/copy-store'

/**
 * React context for copy access
 */
const CopyContextInstance = createContext<CopyContext | undefined>(undefined)

/**
 * CopyProvider component - provides copy access via React context
 * 
 * @param children - Child components
 * @param locale - Locale for internationalization (default: 'en')
 * @param variant - Variant for A/B testing (default: 'default')
 */
export function CopyProvider({ 
  children, 
  locale = 'en', 
  variant = 'default' 
}: CopyProviderProps) {
  // Initialize copy store
  const [copyStore] = useState(() => createCopyStore(defaultCopy))
  const [currentLocale, setCurrentLocale] = useState(locale)
  const [currentVariant, setCurrentVariant] = useState(variant)
  const [updateCounter, setUpdateCounter] = useState(0)
  
  /**
   * Update copy value with validation
   * Validates: Requirements 13.2, 14.1, 14.2, 14.3
   */
  const updateCopy = useCallback((key: string, value: string) => {
    try {
      copyStore.updateCopy(key, value)
      // Trigger re-render for components using this copy
      setUpdateCounter(prev => prev + 1)
    } catch (error) {
      console.error('[CopyProvider] Failed to update copy:', error)
      throw error
    }
  }, [copyStore])
  
  /**
   * Subscribe to copy updates
   * Validates: Requirements 1.5, 13.5
   */
  useEffect(() => {
    // Subscribe to copy store updates
    const unsubscribe = copyStore.subscribe((key: string) => {
      // Trigger re-render when copy changes
      setUpdateCounter(prev => prev + 1)
    })
    
    return unsubscribe
  }, [copyStore])
  
  /**
   * Handle locale changes
   * Validates: Requirements 20.1, 20.3
   */
  useEffect(() => {
    if (locale !== currentLocale) {
      setCurrentLocale(locale)
      // In a real implementation, this would load locale-specific copy
      // For now, we just trigger a re-render
      setUpdateCounter(prev => prev + 1)
    }
  }, [locale, currentLocale])
  
  /**
   * Handle variant changes
   * Validates: Requirements 2.4, 13.4
   */
  useEffect(() => {
    if (variant !== currentVariant) {
      setCurrentVariant(variant)
      // Trigger re-render to display new variant
      setUpdateCounter(prev => prev + 1)
    }
  }, [variant, currentVariant])
  
  /**
   * Memoize context value to prevent unnecessary re-renders
   */
  const contextValue = useMemo<CopyContext>(() => ({
    copy: copyStore,
    updateCopy,
    locale: currentLocale,
    variant: currentVariant
  }), [copyStore, updateCopy, currentLocale, currentVariant, updateCounter])
  
  return (
    <CopyContextInstance.Provider value={contextValue}>
      {children}
    </CopyContextInstance.Provider>
  )
}

/**
 * Hook to access copy context
 * Validates: Requirements 13.2
 * 
 * @returns Copy context with copy store and update function
 * @throws Error if used outside CopyProvider
 */
export function useCopy(): CopyContext {
  const context = useContext(CopyContextInstance)
  
  if (!context) {
    throw new Error('useCopy must be used within a CopyProvider')
  }
  
  return context
}

/**
 * Hook to access a specific copy value with automatic updates
 * 
 * @param key - Dot-notation path to copy (e.g., "hero.brandName")
 * @param variant - Optional variant name
 * @returns Copy string that updates automatically
 */
export function useCopyValue(key: string, variant?: string): string {
  const { copy } = useCopy()
  const [value, setValue] = useState(() => copy.getCopy(key, variant))
  
  useEffect(() => {
    // Update value when copy changes
    setValue(copy.getCopy(key, variant))
    
    // Subscribe to updates for this specific key
    const unsubscribe = copy.subscribe((updatedKey: string) => {
      if (updatedKey === key) {
        setValue(copy.getCopy(key, variant))
      }
    })
    
    return unsubscribe
  }, [copy, key, variant])
  
  return value
}
