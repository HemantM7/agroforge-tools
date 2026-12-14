import { useEffect } from 'react'

const PerformanceMonitor = () => {
  useEffect(() => {
    // Monitor Core Web Vitals
    const observeWebVitals = () => {
      // Largest Contentful Paint (LCP)
      if ('PerformanceObserver' in window) {
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries()
          const lastEntry = entries[entries.length - 1]
          console.log('LCP:', lastEntry.startTime)
          
          // Send to analytics
          if (window.gtag) {
            window.gtag('event', 'web_vitals', {
              name: 'LCP',
              value: Math.round(lastEntry.startTime),
              event_category: 'Performance'
            })
          }
        })
        
        try {
          lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] })
        } catch (e) {
          console.warn('LCP observer not supported')
        }

        // First Input Delay (FID)
        const fidObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries()
          entries.forEach((entry) => {
            console.log('FID:', entry.processingStart - entry.startTime)
            
            if (window.gtag) {
              window.gtag('event', 'web_vitals', {
                name: 'FID',
                value: Math.round(entry.processingStart - entry.startTime),
                event_category: 'Performance'
              })
            }
          })
        })
        
        try {
          fidObserver.observe({ entryTypes: ['first-input'] })
        } catch (e) {
          console.warn('FID observer not supported')
        }

        // Cumulative Layout Shift (CLS)
        let clsValue = 0
        const clsObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries()
          entries.forEach((entry) => {
            if (!entry.hadRecentInput) {
              clsValue += entry.value
            }
          })
          console.log('CLS:', clsValue)
          
          if (window.gtag) {
            window.gtag('event', 'web_vitals', {
              name: 'CLS',
              value: Math.round(clsValue * 1000),
              event_category: 'Performance'
            })
          }
        })
        
        try {
          clsObserver.observe({ entryTypes: ['layout-shift'] })
        } catch (e) {
          console.warn('CLS observer not supported')
        }
      }
    }

    // Monitor page load performance
    const monitorPageLoad = () => {
      if ('performance' in window) {
        window.addEventListener('load', () => {
          setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0]
            
            if (perfData) {
              const metrics = {
                dns: perfData.domainLookupEnd - perfData.domainLookupStart,
                tcp: perfData.connectEnd - perfData.connectStart,
                ttfb: perfData.responseStart - perfData.requestStart,
                download: perfData.responseEnd - perfData.responseStart,
                domReady: perfData.domContentLoadedEventEnd - perfData.navigationStart,
                windowLoad: perfData.loadEventEnd - perfData.navigationStart
              }
              
              console.log('Performance Metrics:', metrics)
              
              // Send to analytics
              if (window.gtag) {
                Object.entries(metrics).forEach(([key, value]) => {
                  window.gtag('event', 'timing_complete', {
                    name: key,
                    value: Math.round(value),
                    event_category: 'Performance'
                  })
                })
              }
            }
          }, 0)
        })
      }
    }

    // Monitor resource loading
    const monitorResources = () => {
      if ('PerformanceObserver' in window) {
        const resourceObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries()
          entries.forEach((entry) => {
            // Log slow resources (>1s)
            if (entry.duration > 1000) {
              console.warn('Slow resource:', entry.name, entry.duration + 'ms')
              
              if (window.gtag) {
                window.gtag('event', 'slow_resource', {
                  resource_url: entry.name,
                  duration: Math.round(entry.duration),
                  event_category: 'Performance'
                })
              }
            }
          })
        })
        
        try {
          resourceObserver.observe({ entryTypes: ['resource'] })
        } catch (e) {
          console.warn('Resource observer not supported')
        }
      }
    }

    // Monitor memory usage (if available)
    const monitorMemory = () => {
      if ('memory' in performance) {
        const logMemory = () => {
          const memory = performance.memory
          console.log('Memory Usage:', {
            used: Math.round(memory.usedJSHeapSize / 1048576) + ' MB',
            total: Math.round(memory.totalJSHeapSize / 1048576) + ' MB',
            limit: Math.round(memory.jsHeapSizeLimit / 1048576) + ' MB'
          })
        }
        
        // Log memory usage every 30 seconds
        const memoryInterval = setInterval(logMemory, 30000)
        
        return () => clearInterval(memoryInterval)
      }
    }

    // Initialize monitoring
    observeWebVitals()
    monitorPageLoad()
    monitorResources()
    const cleanupMemory = monitorMemory()

    return () => {
      if (cleanupMemory) cleanupMemory()
    }
  }, [])

  return null
}

export default PerformanceMonitor