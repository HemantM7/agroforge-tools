import mongoose from 'mongoose'
import { promisify } from 'util'
import { exec } from 'child_process'

const execAsync = promisify(exec)

export const getSystemHealth = async () => {
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: process.version,
    environment: process.env.NODE_ENV || 'development',
    services: {},
    system: {}
  }

  try {
    // Database health
    const dbState = mongoose.connection.readyState
    health.services.database = {
      status: dbState === 1 ? 'connected' : 'disconnected',
      readyState: dbState,
      host: mongoose.connection.host || 'unknown',
      name: mongoose.connection.name || 'unknown'
    }

    // Memory usage
    const memUsage = process.memoryUsage()
    health.system.memory = {
      rss: Math.round(memUsage.rss / 1024 / 1024) + ' MB',
      heapTotal: Math.round(memUsage.heapTotal / 1024 / 1024) + ' MB',
      heapUsed: Math.round(memUsage.heapUsed / 1024 / 1024) + ' MB',
      external: Math.round(memUsage.external / 1024 / 1024) + ' MB'
    }

    // Check if any critical services are down
    if (health.services.database.status !== 'connected') {
      health.status = 'unhealthy'
    }

    // Check memory usage (alert if over 80%)
    const heapUsedPercent = (memUsage.heapUsed / memUsage.heapTotal) * 100
    if (heapUsedPercent > 80) {
      health.status = 'warning'
      health.warnings = health.warnings || []
      health.warnings.push('High memory usage detected')
    }

  } catch (error) {
    health.status = 'error'
    health.error = error.message
  }

  return health
}

export const getDatabaseStats = async () => {
  try {
    const db = mongoose.connection.db
    const stats = await db.stats()
    
    return {
      collections: stats.collections,
      dataSize: Math.round(stats.dataSize / 1024 / 1024) + ' MB',
      storageSize: Math.round(stats.storageSize / 1024 / 1024) + ' MB',
      indexes: stats.indexes,
      indexSize: Math.round(stats.indexSize / 1024 / 1024) + ' MB',
      objects: stats.objects
    }
  } catch (error) {
    return { error: error.message }
  }
}

export const getApiStats = () => {
  // This would typically come from a monitoring service
  // For now, return basic process stats
  return {
    processId: process.pid,
    nodeVersion: process.version,
    platform: process.platform,
    architecture: process.arch,
    startTime: new Date(Date.now() - process.uptime() * 1000).toISOString(),
    uptime: {
      seconds: Math.floor(process.uptime()),
      human: formatUptime(process.uptime())
    }
  }
}

const formatUptime = (seconds) => {
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = Math.floor(seconds % 60)
  
  return `${days}d ${hours}h ${minutes}m ${secs}s`
}