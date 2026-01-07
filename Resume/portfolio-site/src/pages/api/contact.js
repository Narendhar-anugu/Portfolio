export default function handler(req, res){
  if(req.method === 'POST'){
    // Placeholder: integrate with email service or serverless function
    return res.status(200).json({ ok: true, message: 'Simulated — replace with real integration' })
  }
  res.status(405).json({ error: 'Method not allowed' })
}