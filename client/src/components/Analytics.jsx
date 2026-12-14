import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const Analytics = () => {
  const location = useLocation()

  useEffect(() => {
    // Track page views (replace with your analytics service)
    if (typeof window !== 'undefined') {
      // Google Analytics example
      if (window.gtag) {
        window.gtag('config', 'GA_MEASUREMENT_ID', {
          page_path: location.pathname,
        })
      }

      // Simple page view tracking
      console.log(`Page view: ${location.pathname}`)
      
      // You can also send to your own analytics endpoint
      // fetch('/api/analytics/pageview', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ 
      //     path: location.pathname,
      //     timestamp: new Date().toISOString()
      //   })
      // })
    }
  }, [location])

  return null
}

export default Analytics