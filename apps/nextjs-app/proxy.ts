import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export default function proxy(request: NextRequest) {
  const response = NextResponse.next()
  
  // 设置跨域支持
  response.headers.set('Access-Control-Allow-Origin', '*')
  // response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', '*')
  
  return response
}

// export const config = {
//   matcher: '/:path*',
// }