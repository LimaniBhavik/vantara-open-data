// Store only UTC day and one of four page groups. No per-person data.
export async function onRequestPost({request,env}) {
  const url=new URL(request.url)
  if(request.headers.get('Origin')!==url.origin || url.hostname!=='vantara-open-data.pages.dev' ||
     request.headers.get('Sec-GPC')==='1' || request.headers.get('DNT')==='1')
    return new Response(null,{status:403})
  const area=request.headers.get('X-Page-Group')
  if(!['home','atlas','profile','organisations'].includes(area))
    return new Response(null,{status:400})
  await env.COUNTS.prepare("INSERT INTO totals VALUES(date('now'),?,1) ON CONFLICT(day,area) DO UPDATE SET views=views+1").bind(area).run()
  return new Response(null,{status:204})
}
