/**
 * CopyStore implementation - centralized repository for all application copy
 * 
 * Validates: Requirements 1.1, 1.2, 1.3, 1.4, 1.5, 18.1, 18.2, 18.3, 19.1, 19.2
 */

import type {
  CopyStore,
  HeroCopy,
  StudioCopy,
  ProcessingCopy,
  FeatureCopy,
  MicrocopyCopy,
} from './types'

/**
 * Default copy content for the application
 */
export const defaultCopy: CopyStore = {
  hero: {
    brandName: 'LUMINAI',
    tagline: [
      'One atelier.',
      'Every pixel',
      'perfected.'
    ],
    description: 'Curate the source. Orchestrate the reconstruction. Witness transformation through a singular, refined workflow.',
    ctaPrimary: 'Enter the atelier',
    ctaSecondary: 'Explore the craft',
    featureStrip: {
      label: 'PRECISION ENHANCEMENT • MULTI-STAGE REFINEMENT • REAL-ESRGAN + GFPGAN',
      items: [
        'AI enhancement',
        'Multi-stage refinement',
        'Real-ESRGAN + GFPGAN'
      ]
    }
  },
  
  studio: {
    pageTitle: 'Atelier',
    pageSubtitle: 'Architect your vision with precision and restraint.',
    pageDescription: 'Select the source. Compose the reconstruction sequence. Initiate transformation through dedicated refinement.',
    
    uploadSection: {
      title: 'Present the canvas for transformation',
      subtitle: 'Curated imagery',
      description: 'Introduce a singular frame. Prepare the foundation before orchestrating the refinement sequence.',
      dragPrompt: 'Introduce the masterwork',
      releasePrompt: 'Release to commence curation',
      helpText: 'Begin with archival material, portraiture, or any frame worthy of meticulous reconstruction. Select to browse or position the file directly.'
    },
    
    controlsSection: {
      title: 'Orchestrate the output with precision',
      subtitle: 'Reconstruction sequence',
      description: 'Commence with a curated preset. Layer or remove stages until the frame achieves your exacting standard.',
      ctaPrimary: 'Proceed to refinement',
      ctaSecondary: 'Reset atelier'
    },
    
    flowNotes: {
      title: 'Discrete stages, refined execution',
      subtitle: 'Process architecture',
      items: [
        'This atelier is reserved for source selection and refinement architecture.',
        'Transformation executes on a dedicated stage, preserving clarity of progress.',
        'The completed work resides on the gallery page for review and acquisition.'
      ]
    }
  },
  
  processing: {
    title: 'Refining your masterwork',
    subtitle: 'Transformation in progress',
    steps: [
      'Analyzing compositional structure',
      'Reconstructing foundational elements',
      'Enhancing textural fidelity',
      'Refining facial characteristics',
      'Elevating chromatic precision',
      'Finalizing architectural details',
      'Completing transformation sequence'
    ],
    completionMessage: 'Refinement complete. Your masterwork awaits.'
  },
  
  features: {
    items: [
      {
        title: 'STRUCTURAL ELEVATION',
        description: 'Resurrect edges, texture, and foundational form through Real-ESRGAN precision.'
      },
      {
        title: 'PORTRAIT RESTORATION',
        description: 'Revive portraiture without compromising expression or dermal subtlety.'
      },
      {
        title: 'MODE ORCHESTRATION',
        description: 'Navigate between photographic, portrait, precision, and illustrative profiles.'
      },
      {
        title: 'REFINED OUTPUT',
        description: 'Review, compare, and acquire the frame through one seamless workflow.'
      }
    ]
  },
  
  microcopy: {
    badges: {
      active: 'ACTIVE',
      ready: 'READY',
      processing: 'IN PROGRESS',
      complete: 'COMPLETE',
      formats: 'PNG • JPG • WEBP',
      maxSize: '25MB MAXIMUM'
    },
    
    buttons: {
      getStarted: 'Enter the atelier',
      continue: 'Proceed to refinement',
      reset: 'Reset atelier',
      download: 'Acquire masterwork',
      compare: 'Compare transformation',
      newProject: 'New commission'
    },
    
    labels: {
      studio: 'ATELIER',
      generate: 'REFINE',
      results: 'GALLERY',
      upload: 'SOURCE MATERIAL',
      controls: 'REFINEMENT ARCHITECTURE',
      preview: 'PREVIEW',
      options: 'RECONSTRUCTION SEQUENCE'
    },
    
    errors: {
      uploadFailed: 'Unable to process source material. Please verify format and dimensions.',
      processingFailed: 'Refinement sequence interrupted. Please retry or select alternative parameters.',
      networkError: 'Connection to refinement service unavailable. Please verify network status.',
      invalidFormat: 'Source format incompatible. Please provide PNG, JPG, or WEBP.',
      fileTooLarge: 'Source exceeds maximum dimensions. Please provide file under 25MB.'
    }
  },
  
  getCopy(key: string, variant?: string): string {
    // This will be implemented in the class below
    return ''
  },
  
  updateCopy(key: string, value: string): void {
    // This will be implemented in the class below
  },

  subscribe(callback: (key: string) => void): () => void {
    // This will be implemented in the class below
    return () => {}
  }
}

/**
 * Get nested property value from object using dot notation
 * @param obj - Object to traverse
 * @param path - Dot-notation path (e.g., "hero.brandName")
 * @returns Value at path or undefined
 */
function getNestedValue(obj: any, path: string): any {
  return path.split('.').reduce((current, key) => current?.[key], obj)
}

/**
 * Set nested property value in object using dot notation
 * @param obj - Object to modify
 * @param path - Dot-notation path
 * @param value - Value to set
 */
function setNestedValue(obj: any, path: string, value: any): void {
  const keys = path.split('.')
  const lastKey = keys.pop()!
  const target = keys.reduce((current, key) => {
    if (!current[key]) current[key] = {}
    return current[key]
  }, obj)
  target[lastKey] = value
}

/**
 * CopyStore class implementation with Map-based storage for O(1) lookup
 */
export class CopyStoreImpl implements CopyStore {
  private copyData: CopyStore
  private copyCache: Map<string, string>
  private variants: Map<string, Partial<CopyStore>>
  private listeners: Set<(key: string) => void>
  
  constructor(initialCopy: CopyStore = defaultCopy) {
    this.copyData = JSON.parse(JSON.stringify(initialCopy))
    this.copyCache = new Map()
    this.variants = new Map()
    this.listeners = new Set()
    
    // Pre-populate cache for frequently accessed copy
    this.populateCache()
  }
  
  /**
   * Populate cache with all copy keys for O(1) lookup
   */
  private populateCache(): void {
    const flattenObject = (obj: any, prefix = ''): void => {
      for (const key in obj) {
        const value = obj[key]
        const fullKey = prefix ? `${prefix}.${key}` : key
        
        if (typeof value === 'string') {
          this.copyCache.set(fullKey, value)
        } else if (Array.isArray(value)) {
          // Store arrays as JSON strings
          this.copyCache.set(fullKey, JSON.stringify(value))
        } else if (typeof value === 'object' && value !== null) {
          flattenObject(value, fullKey)
        }
      }
    }
    
    flattenObject(this.copyData)
  }
  
  /**
   * Get copy by key with optional variant support
   * Validates: Requirements 1.2, 1.3, 2.1, 2.2, 18.1, 18.2
   */
  getCopy(key: string, variant?: string): string {
    // Check variant first if specified
    if (variant && this.variants.has(variant)) {
      const variantCopy = this.variants.get(variant)!
      const variantValue = getNestedValue(variantCopy, key)
      if (variantValue !== undefined) {
        return typeof variantValue === 'string' ? variantValue : JSON.stringify(variantValue)
      }
    }
    
    // Try cache first for O(1) lookup
    const cachedValue = this.copyCache.get(key)
    if (cachedValue !== undefined) {
      return cachedValue
    }
    
    // Fallback to nested lookup
    const value = getNestedValue(this.copyData, key)
    
    if (value === undefined) {
      console.warn(`[CopyStore] Invalid copy key: "${key}". Returning fallback.`)
      return `[Missing: ${key}]`
    }
    
    const stringValue = typeof value === 'string' ? value : JSON.stringify(value)
    
    // Cache the result
    this.copyCache.set(key, stringValue)
    
    return stringValue
  }
  
  /**
   * Update copy value with validation and notification
   * Validates: Requirements 1.5, 14.1, 14.2, 14.3
   */
  updateCopy(key: string, value: string): void {
    // Validate key exists
    const currentValue = getNestedValue(this.copyData, key)
    if (currentValue === undefined) {
      throw new Error(`Cannot update invalid copy key: "${key}"`)
    }
    
    // Validate value is non-empty
    if (!value || value.trim() === '') {
      throw new Error(`Cannot set copy to empty value for key: "${key}"`)
    }
    
    // Update the copy data
    setNestedValue(this.copyData, key, value)
    
    // Update cache
    this.copyCache.set(key, value)
    
    // Notify listeners
    this.notifyListeners(key)
  }
  
  /**
   * Register a variant for A/B testing
   * Validates: Requirements 2.1, 2.3
   */
  registerVariant(name: string, copy: Partial<CopyStore>): void {
    this.variants.set(name, copy)
  }
  
  /**
   * Subscribe to copy updates
   * Validates: Requirements 1.5, 13.5
   */
  subscribe(listener: (key: string) => void): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }
  
  /**
   * Notify all listeners of copy update
   */
  private notifyListeners(key: string): void {
    this.listeners.forEach(listener => listener(key))
  }
  
  // Expose copy sections as properties
  get hero(): HeroCopy {
    return this.copyData.hero
  }
  
  get studio(): StudioCopy {
    return this.copyData.studio
  }
  
  get processing(): ProcessingCopy {
    return this.copyData.processing
  }
  
  get features(): FeatureCopy {
    return this.copyData.features
  }
  
  get microcopy(): MicrocopyCopy {
    return this.copyData.microcopy
  }
}

/**
 * Create a new CopyStore instance
 */
export function createCopyStore(initialCopy?: CopyStore): CopyStore {
  return new CopyStoreImpl(initialCopy)
}
