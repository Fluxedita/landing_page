'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

interface FooterData {
  companyName: string
  description: string
  socialLinks: {
    facebook?: string
    twitter?: string
    instagram?: string
    linkedin?: string
    youtube?: string
  }
  contactInfo: {
    email?: string
    phone?: string
    address?: string
  }
  links: {
    title: string
    items: { label: string; href: string }[]
  }[]
  copyright: string
  showSocialLinks: boolean
  showContactInfo: boolean
  backgroundColor: string
  textColor: string
}

interface FooterContextType {
  footerData: FooterData
  updateFooterData: (data: Partial<FooterData>) => void
  isEditing: boolean
  setIsEditing: (editing: boolean) => void
  hasCustomFooter: boolean
  setHasCustomFooter: (hasCustom: boolean) => void
}

const defaultFooterData: FooterData = {
  companyName: 'Your Company',
  description: 'Your company description goes here.',
  socialLinks: {},
  contactInfo: {},
  links: [],
  copyright: '© 2024 Your Company. All rights reserved.',
  showSocialLinks: true,
  showContactInfo: true,
  backgroundColor: '#1f2937',
  textColor: '#ffffff'
}

const FooterContext = createContext<FooterContextType | undefined>(undefined)

export function FooterProvider({ children }: { children: ReactNode }) {
  const [footerData, setFooterData] = useState<FooterData>(defaultFooterData)
  const [isEditing, setIsEditing] = useState(false)
  const [hasCustomFooter, setHasCustomFooter] = useState(false)

  const updateFooterData = (data: Partial<FooterData>) => {
    setFooterData(prev => ({ ...prev, ...data }))
  }

  return (
    <FooterContext.Provider value={{
      footerData,
      updateFooterData,
      isEditing,
      setIsEditing,
      hasCustomFooter,
      setHasCustomFooter
    }}>
      {children}
    </FooterContext.Provider>
  )
}

export function useFooter() {
  const context = useContext(FooterContext)
  if (context === undefined) {
    throw new Error('useFooter must be used within a FooterProvider')
  }
  return context
}
