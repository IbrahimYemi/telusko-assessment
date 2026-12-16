import csv, html, json, pathlib, re
P=pathlib.Path(__file__).resolve().parent
OUT=P.parent
raw=json.loads((P/'spreadsheets-current.json').read_text())
hist=json.loads((P/'historical-2026.json').read_text())
prior=json.loads((P/'historical-2025.json').read_text())
apps=json.loads((P/'apps.json').read_text())['data']
def money(v): return '₦'+format(v,',.0f')
def num(v):
    try:return float(re.sub(r'[₦,\s]','',str(v)))
    except (ValueError,TypeError):return None
def payload(slug,suffix):
    f=P/(slug+suffix+'.json')
    return json.loads(f.read_text()).get('response',{}).get('data',{}) if f.exists() else {}
def table(headers,rows):
    return '\n'.join(['| '+' | '.join(headers)+' |','|'+'|'.join(['---']*len(headers))+'|']+['| '+' | '.join(str(v) for v in r)+' |' for r in rows])

rows=[]
for a in apps:
    slug=a['slug'];s=payload(slug,'-sessions-nov-all').get('summary',{})
    directory=json.loads((P/(slug+'-players-nov.json')).read_text()).get('response',{}).get('summary',{})
    regular=payload(slug,'-sessions-nov-regular').get('summary',{})
    octo=payload(slug,'-sessions-oct-regular').get('summary',{})
    if slug=='2canplay' and not s:
        weeks=[payload(slug,'-sessions-nov-all-week'+x).get('summary',{}) for x in ['01','08','15','22']]
        if all(weeks):
            s={k:sum(w.get(k,0) for w in weeks) for k in ['total_sessions','completed_sessions','vas_sessions','regular_sessions']}
            s['unique_players_count']=directory.get('active_players')
            s['regular_players_count']=regular.get('unique_players_count',0)
            s['vas_players_count']=s['unique_players_count']-s['regular_players_count']
    rows.append({'app':a['name'],'slug':slug,'currently_active':a['is_active'],'nov_active':s.get('unique_players_count'),'nov_vas_active':s.get('vas_players_count'),'nov_regular_active':regular.get('unique_players_count'),'oct_regular_active':octo.get('unique_players_count'),'nov_sessions':s.get('total_sessions'),'nov_regular_sessions':regular.get('total_sessions'),'oct_regular_sessions':octo.get('total_sessions'),'nov_regular_completion_pct':regular.get('completion_rate_percent'),'new_records_nov_not_acquisition':directory.get('new_players')})
with (OUT/'Markov_Engine_Engagement_Oct_Nov_2026.csv').open('w') as f:
    w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
with (OUT/'Markov_Historical_Revenue_2026.csv').open('w') as f:
    w=csv.writer(f);w.writerow(['product']+['2026-'+str(i).zfill(2) for i in range(1,12)]+['Jan_Nov_total','H1_monthly_average','Jul_Nov_monthly_average','pace_change_pct'])
    for r in hist:w.writerow([r['name']]+r['months']+[r['jan_nov'],r['h1']/6,r['jul_nov']/5,r['monthly_pace_change_pct']])
total=sum(r['jan_nov'] for r in hist);old=sum(r['jan_nov'] for r in prior)
months=[sum(r['months'][i] or 0 for r in hist) for i in range(11)]
payrows=raw['Payout Combined 2026']['values'][5:]
payout=[num(v) for v in payrows[-1][1:12]]
growth=[]
for r in hist:
    matching=next((x for x in prior if x['name']==r['name'] or (r['name']=='SpinnWin' and x['name']=='SpinAndWin')),None)
    baseline=matching['jan_nov'] if matching else 0
    growth.append([r['name'],money(r['jan_nov']),f'{(r["jan_nov"]/baseline-1)*100:.1f}%' if baseline else 'No comparable recorded baseline',f'{r["monthly_pace_change_pct"]:+.1f}%' if r['monthly_pace_change_pct'] is not None else 'Not comparable'])
brief=f'''# Markov Games: company strategy evidence base

Refreshed 15 December 2026. Historical comparison: January–November 2025 versus January–November 2026. Engine engagement: October and November 2026. December finance is an interim 1–14 December snapshot, not a completed month. All working files are local.

## What the evidence establishes

Recorded portfolio in-app revenue increased from {money(old)} to {money(total)}, or {(total/old-1)*100:.1f}%. This is a comparison of recorded portfolio totals; launches and differing product histories affect comparability. It is not total company revenue or total VAS revenue.

H1 2026 averaged {money(sum(months[:6])/6)} per month. July–November averaged {money(sum(months[6:])/5)}, a {(sum(months[6:])/5/(sum(months[:6])/6)-1)*100:.1f}% increase in monthly pace. H2 is incomplete; six-month and five-month totals should not be presented as equivalent halves.

October recorded {money(months[9])}; November recorded {money(months[10])}, up {(months[10]/months[9]-1)*100:.1f}%. 2CanPlay web added ₦1,669,690 and Spin n Win added ₦1,161,430. Together they account for 98.2% of the net portfolio increase and 75.9% of November recorded in-app revenue. November remained below July's ₦7,703,000.

{table(['Product/channel','Jan–Nov 2026','YoY recorded revenue','Jul–Nov monthly pace vs H1'],growth)}

## Payout dependence: evidence and its limits

The company reports that players shift toward Spin n Win when other games reduce payouts. The spreadsheets support a substantial change in the portfolio's revenue and payout mix, but do not identify individual player movement or establish causal attribution.

Wheel of Fortune: July payout ₦3,165,103 fell to ₦275,000 in August (-91.3%); recorded revenue fell from ₦328,000 to ₦47,000 (-85.7%). Spin n Win revenue also fell that month, from ₦1,690,000 to ₦1,509,000 (-10.7%). Therefore, do not claim that the August cut immediately produced a matching Spin n Win revenue increase.

Spin n Win's July–November monthly revenue pace exceeded H1 by 159.6%, while Wheel of Fortune's fell 75.5%. In November, Spin n Win payouts rose from ₦4,075,000 to ₦5,635,000 (+38.3%) and revenue rose 67.2%. This is association, not a measured payout return on investment.

The payout sheet totals {money(sum(payout))} for Jan–Nov across networks, against {money(total)} in recorded in-app receipts. These have different revenue/channel scopes. Their difference is NOT company loss or product profitability. Full VAS revenue, settlement terms, fees, support/infrastructure costs and funding attribution are needed for contribution economics. Reward credits and settled withdrawals must not be added together as separate costs for the same payment.

## Engine engagement by product

Active players below mean distinct players with played sessions within the app and reporting window. App counts are NOT deduplicated across the portfolio. Regular means non-VAS classification, not web/mobile. Current player classification may not reconstruct a player's historical VAS status.

{table(['App','November active','VAS active','Regular active','Oct regular active','Nov regular sessions'],[[r['app'],r['nov_active'],r['nov_vas_active'],r['nov_regular_active'],r['oct_regular_active'],r['nov_regular_sessions']] for r in rows])}

October adoption began at different dates; these are recorded activity windows, not like-for-like full-month acquisition growth. The inactive campaign and test records remain visible for scope transparency; they should be separated from the ongoing commercial portfolio. Ultimate Challenge is absent from this production tenant list; this does not establish its current release status.

Spin n Win recorded 9,740 active players in November, of whom 9,358 were VAS and 382 regular. Regular players generated 19,437 sessions, about 50.9 per active regular player. This indicates a concentrated repeat-play audience; it does not establish paying conversion, D7 retention or how many of these players came from another game.

Fifty-Fifty regular active players declined from 301 to 86 while regular sessions rose from 4,147 to 4,578. Fewer regular players produced more sessions; that is concentration, not evidence of broad audience growth.

Player-directory new records include imports/migration. Do not present the hundreds of thousands of new November records as acquired users. The directory's returning_players, total_sessions and engagement measures use lifetime activity for the selected population; they are not monthly retention or monthly session counts. Only its active_players uses the requested activity window.

The 2CanPlay full-November all-session aggregate timed out. Its session counts use four non-overlapping weekly queries; monthly unique active count uses the full-month player directory. Weekly unique players are never summed. Live extracts can differ slightly from earlier snapshots due to corrections or record changes.

## Historical retention

The product scorecards are snapshots without a documented cohort method. They are directional evidence, not independently verified cohorts. November examples from Overall numbers: Spin n Win D7 1.94%, D30 0.95%; 2CanPlay web D7 0.28%, D30 0.24%; Football Mania web D7 19.97%, D30 16.22%. These differences deserve investigation before assuming a single portfolio-wide retention problem has a single cause. Some source percentage calculations and Q3 labels are inconsistent.

## Finance reconciliation and technology claims

The engine November finance report records ₦7,155,240 paid in, ₦7,240,700 commerce earnings, ₦15,028,000 rewards credited and ₦15,542,500 settled withdrawals. These are different measures, not interchangeable revenue totals. The spreadsheet records ₦7,190,473 in-app revenue, ₦35,233 above engine paid-in. The difference remains unreconciled.

October engine paid-in is only ₦734,410 versus spreadsheet revenue of ₦4,307,210. Migration coverage makes a simple October-to-November API revenue growth claim invalid. Historical revenue comparisons use spreadsheet monthly rows only.

Management reports that engine stability stopped leakage and lifted collections. This analysis establishes the financial and activity trends but does not quantify recovered leakage or isolate the engine's causal effect. That needs payment-provider reconciliation, failed/duplicate transaction rates, payout corrections, uptime and incident timelines.

December 1–14 engine paid-in is ₦3,422,100; it is a partial-period operational snapshot and is not extrapolated to a full month.

## Data quality decisions

- The October Actual & Target tab includes ₦400 Cash Rush, whereas MOM Rev 2026 shows a dash; the corresponding portfolio totals differ by ₦400. Use MOM Rev consistently for historical series and flag the omission.
- H1 numbers in Overall numbers disagree with monthly rows for some products. Use the monthly revenue rows for consistent half-period comparisons.
- Football Mania web's Jan–Nov change recalculates to +49.1%; a summary-sheet percentage differs. Use recomputed values.
- Blanks and dashes mean no recorded value, not confirmed zero business activity. Summations are explicitly of recorded amounts.
- Payout sheet dates are monthly, not campaign dates. No payout-to-acquisition attribution or causal elasticity is established.
- This extraction does not contain deduplicated cross-app player identity, marketing spend/source attribution, payer cohorts, a complete VAS financial breakdown or measured D7/D30 cohort retention.

## Practical questions for the strategy discussion

1. Growth quality: why is most November growth concentrated in two product lines, and which can grow contribution without proportional prize increases?
2. Portfolio economics: what is the contribution by app and by VAS/regular channel once all revenue and direct costs are reconciled?
3. Retention: what fraction of a new activated cohort returns in week one and month one, and does it persist after a promotion?
4. Product allocation: which existing products merit focused growth experiments, which need repair, and which should remain bounded pilots?
5. Reliability: what collection leakage was actually removed, measured against provider settlements and incidents?
6. Company expansion: what evidence would justify investing scarce commercial and engineering capacity in external engine SaaS customers and Amani/The Haven?

Suggested initial experiments remain proposals: test duel invitation-to-first-play conversion; measure daily challenge retention against a comparison group; compare campaign cohorts after prize normalization. Define success and stop criteria before implementation. Do not treat roadmap promises as measured outcomes.

## Source map

- Markov Games Master: MOM Rev 2025; MOM Rev 2026; Payout Combined 2026; Payouts 2026; Actual & Target; Product scorecard. Read 15 December; file modified 7 December.
- Product_prioritisation 2026: Product Status and Overall numbers. Read 15 December; file modified 5 December. Dated roadmap submissions and the user's explicit status corrections take precedence over stale release labels.
- Direct API: tenant app inventory; app sessions analytics; app player directory summaries; tenant-wide finance report. Every saved response contains its period and extraction context, except the initial sample finance response.
- Repository: routes/tenant.php; routes/app.php; AppSessionController; AppPlayerController; GetAppSessionAnalyticsQuery; SessionAnalyticsAggregator; AppPlayerInsightsService; TenantFinanceController; AppFinanceReportService; request filter definitions.
'''
(OUT/'Markov_Portfolio_Evidence_Brief.md').write_text(brief)
(P/'engagement-summary.json').write_text(json.dumps(rows,indent=2))

# Exact-data local SVG charts; no image generation or external storage.
def chart(filename,title,series,maxy,ylabel):
    width,height=1100,560;x0,y0,w,h=100,100,940,340
    colors=['#17365D','#D45A18','#9C2542']
    parts=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}"><rect width="100%" height="100%" fill="#fff"/>',f'<text x="40" y="42" font-family="Arial" font-size="25" fill="#17365D">{html.escape(title)}</text>',f'<text x="40" y="72" font-family="Arial" font-size="15">{html.escape(ylabel)}</text>']
    for i in range(5):
        y=y0+h-i*h/4;parts += [f'<line x1="{x0}" y1="{y}" x2="{x0+w}" y2="{y}" stroke="#e0e5eb"/>',f'<text x="{x0-12}" y="{y+5}" text-anchor="end" font-family="Arial" font-size="13">{i*maxy/4:.1f}</text>']
    for i,label in enumerate(['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov']):
        parts.append(f'<text x="{x0+i*w/10}" y="{y0+h+25}" text-anchor="middle" font-family="Arial" font-size="14">{label}</text>')
    for j,(name,vals) in enumerate(series):
        points=' '.join(f'{x0+i*w/10:.2f},{y0+h-v/maxy*h:.2f}' for i,v in enumerate(vals))
        parts.append(f'<polyline fill="none" stroke="{colors[j]}" stroke-width="3" points="{points}"/>')
        parts.append(f'<text x="{x0+j*310}" y="505" font-family="Arial" font-size="15" fill="{colors[j]}">{html.escape(name)}</text>')
    parts.append('<text x="100" y="540" font-family="Arial" font-size="12" fill="#555">Source: spreadsheet monthly rows. In-app revenue excludes unreported VAS revenue. No causal attribution.</text></svg>')
    (OUT/filename).write_text(''.join(parts))
chart('Markov_Revenue_2025_vs_2026.svg','Recorded portfolio in-app revenue: 2025 vs 2026',[('2025',[sum(r['months'][i] or 0 for r in prior)/1e6 for i in range(11)]),('2026',[v/1e6 for v in months])],8,'NGN millions per month; January–November')
spin=next(r for r in hist if r['name']=='SpinnWin');wheel=next(r for r in hist if r['name']=='Wheel of Fortune')
chart('Spin_and_Wheel_Revenue_2026.svg','Spin n Win and Wheel of Fortune: recorded in-app revenue',[('Spin n Win',[v/1e6 for v in spin['months']]),('Wheel of Fortune',[v/1e6 for v in wheel['months']])],3,'NGN millions per month; timing does not establish player switching')
print('Built evidence brief, two CSVs, two exact-data SVG charts.')
