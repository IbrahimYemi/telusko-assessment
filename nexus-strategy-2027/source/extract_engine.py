import concurrent.futures, datetime, json, pathlib, urllib.request, urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent
HEADERS = json.loads(pathlib.Path('/tmp/nexus-strategy-auth.json').read_text())
BASE = 'https://markovgamesengine.com/api/v1'
APPS = json.loads((ROOT/'apps.json').read_text())['data']

def fetch(job):
    key, app, route, params = job
    target = ROOT / (key + '.json')
    if target.exists():
        return
    headers = dict(HEADERS)
    if app: headers['X-App-ID'] = app['id']
    result = {'extracted_at': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'route':route, 'params':params, 'app':app}
    try:
        request = urllib.request.Request(BASE+route+'?'+urllib.parse.urlencode(params), headers=headers)
        with urllib.request.urlopen(request, timeout=38) as response:
            body = json.load(response)
        if route == '/app/players':
            body = {k:v for k,v in body.items() if k not in ('data','links')}
        result['response'] = body
        print('OK', key, flush=True)
    except Exception as error:
        result['error'] = type(error).__name__ + ': ' + str(error)
        print('ERROR', key, result['error'], flush=True)
    target.write_text(json.dumps(result, indent=2))

jobs=[]
for name,start,end in [('oct','2026-10-01','2026-10-31'),('dec14','2026-12-01','2026-12-14')]:
    jobs.append(('finance-'+name,None,'/app/finance/report',{'from':start,'to':end}))
for app in APPS:
    slug=app['slug']
    jobs.append((slug+'-players-nov',app,'/app/players',{'from':'2026-11-01','to':'2026-11-30','per_page':1}))
    for name,start,end,segment in [('nov','2026-11-01','2026-11-30','regular'),('oct','2026-10-01','2026-10-31','regular'),('nov','2026-11-01','2026-11-30','all')]:
        params={'from':start,'to':end}
        if segment!='all':params['player_type']=segment
        jobs.append((slug+'-sessions-'+name+'-'+segment,app,'/app/sessions/analytics',params))
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as executor:
    list(executor.map(fetch,jobs))
