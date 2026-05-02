const defaultLeadEndpoint = 'https://api-production-cae59.up.railway.app/api/landing/leads'

async function readBody(req) {
  if (req.body) {
    return typeof req.body === 'string' ? req.body : JSON.stringify(req.body)
  }

  const chunks = []
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
  }

  return Buffer.concat(chunks).toString('utf8')
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS')
    res.status(405).json({ message: 'Method not allowed' })
    return
  }

  const endpoint = process.env.RAILWAY_LEAD_ENDPOINT || defaultLeadEndpoint

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': req.headers['content-type'] || 'application/json',
      },
      body: await readBody(req),
    })

    const text = await response.text()
    const contentType = response.headers.get('content-type') || 'application/json'

    res.status(response.status)
    res.setHeader('Content-Type', contentType)
    res.send(text)
  } catch {
    res.status(502).json({ message: 'Lead service is unavailable' })
  }
}
