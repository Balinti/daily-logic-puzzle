'use client'

import { useEffect } from 'react'
import { useReportWebVitals } from 'next/web-vitals'
import { captureEvent } from './posthog-client'

type WebVitalMetric = {
  id: string
  name: string
  value: number
  rating: 'good' | 'needs-improvement' | 'poor'
  delta: number
  navigationType: string
}

export function WebVitalsReporter() {
  useReportWebVitals((metric: WebVitalMetric) => {
    captureEvent('web_vitals', {
      metric_name: metric.name,
      metric_id: metric.id,
      metric_value: metric.value,
      metric_rating: metric.rating,
      metric_delta: metric.delta,
      navigation_type: metric.navigationType,
    })
  })

  return null
}

export function useWebVitals() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    // Report connection type for performance context
    const connection = (navigator as Navigator & { connection?: { effectiveType?: string; downlink?: number } }).connection
    if (connection) {
      captureEvent('connection_info', {
        effective_type: connection.effectiveType,
        downlink: connection.downlink,
      })
    }

    // Report device memory if available
    const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
    if (deviceMemory) {
      captureEvent('device_info', {
        device_memory_gb: deviceMemory,
        hardware_concurrency: navigator.hardwareConcurrency,
      })
    }
  }, [])
}
