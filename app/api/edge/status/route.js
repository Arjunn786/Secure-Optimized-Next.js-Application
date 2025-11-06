import { NextResponse } from 'next/server'

export const runtime = 'edge'

export async function GET() {
  const timestamp = new Date().toISOString()
  
  return NextResponse.json({
    message: 'Fast Edge Response',
    timestamp,
    runtime: 'edge',
    performance: {
      coldStart: false,
      region: 'auto'
    }
  }, {
    headers: {
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=300'
    }
  })
}