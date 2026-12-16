from pathlib import Path
import json,zipfile,xml.etree.ElementTree as ET
from docx import Document
from docx.shared import Inches,Pt,RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT

ROOT=Path('/Users/ibrahimsarafadeen/IdeaProjects/JavaClass/telusko-assessment/nexus-year-end-review')
OUT=ROOT/'Nexus_Squad_2026_Presenter_Guide.docx'
content=json.loads(Path('/tmp/nexus-review/speaking_guide_content.json').read_text())
z=zipfile.ZipFile(ROOT/'Nexus_Squad_2026_Year_End_Review.pptx')
ns={'a':'http://schemas.openxmlformats.org/drawingml/2006/main','p':'http://schemas.openxmlformats.org/presentationml/2006/main'}
titles={}
for n in range(1,24):
    r=ET.fromstring(z.read(f'ppt/slides/slide{n}.xml'))
    for shape in r.findall('.//p:sp',ns):
        name=shape.find('p:nvSpPr/p:cNvPr',ns)
        if name is not None and name.get('name')=='Title':
            titles[n]=' '.join(x.text or '' for x in shape.findall('.//a:t',ns))
            break
assert len(titles)==23

doc=Document();sec=doc.sections[0]
sec.page_width=Inches(8.5);sec.page_height=Inches(11)
sec.top_margin=sec.bottom_margin=sec.left_margin=sec.right_margin=Inches(1)
sec.header_distance=sec.footer_distance=Inches(.45)
for name in ['Normal','Title','Subtitle','Heading 1','Heading 2','Heading 3','List Bullet','List Number','Header','Footer']:
    st=doc.styles[name];st.font.name='Times New Roman'
    st.element.get_or_add_rPr().rFonts.set(qn('w:eastAsia'),'Times New Roman')
    rf=st.element.rPr.rFonts
    for attr in ['asciiTheme','hAnsiTheme','eastAsiaTheme','cstheme']:
        rf.attrib.pop(qn('w:'+attr),None)
    st.font.color.rgb=RGBColor(0,0,0)
normal=doc.styles['Normal'];normal.font.size=Pt(12)
normal.paragraph_format.line_spacing=1.1
normal.paragraph_format.space_after=Pt(6)
normal.paragraph_format.widow_control=True
for name,size in [('Title',19),('Heading 1',15),('Heading 2',12),('Subtitle',12)]:
    st=doc.styles[name];st.font.size=Pt(size)
    st.paragraph_format.space_before=Pt(12 if name=='Heading 1' else 7)
    st.paragraph_format.space_after=Pt(5)
    st.paragraph_format.keep_with_next=True
doc.styles['Title'].font.bold=True
doc.styles['Heading 1'].font.bold=True
doc.styles['Heading 2'].font.bold=True
for b in doc.styles['Title'].element.xpath('./w:pPr/w:pBdr/w:bottom'):b.set(qn('w:val'),'nil')

# Repeated running head and native page field.
h=sec.header.paragraphs[0]
h.text='NEXUS SQUAD   Presenter’s guide'
h.runs[0].font.size=Pt(9)
h.runs[0].font.color.rgb=RGBColor.from_string('102C46')
f=sec.footer.paragraphs[0];f.alignment=WD_ALIGN_PARAGRAPH.LEFT
rr=f.add_run('Ibrahim Opeyemi Sarafadeen');rr.font.size=Pt(9)
tab=OxmlElement('w:ptab')
for a,v in [('alignment','right'),('relativeTo','margin'),('leader','none')]:tab.set(qn('w:'+a),v)
f.add_run()._r.append(tab)
rr=f.add_run('Page ');rr.font.size=Pt(9)
field=OxmlElement('w:fldSimple');field.set(qn('w:instr'),'PAGE');f._p.append(field)

def p(text='',style=None,bold=False):
    a=doc.add_paragraph(style=style);r=a.add_run(text);r.bold=bold;return a
def label(text):
    a=p(text);a.paragraph_format.space_before=Pt(0);a.paragraph_format.space_after=Pt(5)
    a.runs[0].font.size=Pt(10.5);a.runs[0].font.bold=True;a.runs[0].font.color.rgb=RGBColor.from_string('C75B17')
    a.paragraph_format.keep_with_next=True
    return a
def hyperlink(paragraph,text,target):
    rel=paragraph.part.relate_to(target,RT.HYPERLINK,is_external=True)
    link=OxmlElement('w:hyperlink');link.set(qn('r:id'),rel)
    run=OxmlElement('w:r');props=OxmlElement('w:rPr')
    fonts=OxmlElement('w:rFonts');fonts.set(qn('w:ascii'),'Times New Roman');fonts.set(qn('w:hAnsi'),'Times New Roman');props.append(fonts)
    color=OxmlElement('w:color');color.set(qn('w:val'),'234F70');props.append(color)
    under=OxmlElement('w:u');under.set(qn('w:val'),'single');props.append(under)
    run.append(props);t=OxmlElement('w:t');t.text=text;run.append(t);link.append(run);paragraph._p.append(link)
def inline(labeltext,body):
    a=doc.add_paragraph();a.add_run(labeltext+' ').bold=True;a.add_run(body);return a

label('2026 REVIEW   Rehearsal edition')
p('Nexus Squad presenter’s guide','Title')
p('A speaking companion to the 23-slide year-end executive review','Subtitle')
p('Prepared for Ibrahim Opeyemi Sarafadeen, Squad Lead / Engineering Lead')
inline('Reporting basis:', 'Financial actuals through 30 November 2026. October-onward engine engagement. Application status confirmed on 6 December 2026.')
p('How to use this guide','Heading 1')
p('Each slide has its own guide page. Read the talk track aloud, understand the calculation beneath it, then practise explaining the slide without reading the script word for word. Use the suggested answer when challenged and the transition when you move on.')
for text in [
 'Present slides 1–18 as the main review. Allow roughly 15–18 minutes including short pauses. Keep slides 19–23 for questions and evidence checks.',
 'Lead with the main message. Point to the figure that supports it, explain the business consequence and stop. You do not need to read every row aloud.',
 'Use rounded numbers when speaking. Say “about fifteen point six four million naira” rather than reading every digit. Keep exact amounts available for questions.',
 'When asked why something happened, distinguish an observed result from a confirmed cause. Offer the next measurement or action when the cause is still uncertain.'
]:p(text,'List Number')
p('Your answer when a figure is unavailable','Heading 2')
p('“I cannot confirm that from this dataset. What we can establish is [the supported result]. The next step is [the check or action needed].”')
p('Sources used for this guide','Heading 2')
a=p('Primary reference: ');hyperlink(a,'Nexus Squad 2026 Year-End Review','Nexus_Squad_2026_Year_End_Review.pptx');a.add_run(', including its native charts and speaker notes.')
a=p('Historical revenue: ');hyperlink(a,'Markov Games Master','https://docs.google.com/spreadsheets/d/1v1n_S7CDIqdugheAvVoAWyUPCnE95Bkw5qK8cKhtgFk/edit')
a=p('Reported retention and product status: ');hyperlink(a,'Product prioritisation 2026','https://docs.google.com/spreadsheets/d/1j3ndJhjtu_P0POy0qHIaKek_YbYS0GBCfdB-AkVwcfg/edit')
p('Engagement: direct app-scoped engine analytics extracted on 6 December 2026. Current release status and migration dates: your supplied updates. This guide explains the existing deck; it does not introduce a new data cutoff.')

doc.add_page_break()
p('Language to have ready','Heading 1')
p('These definitions prevent the most likely misunderstandings in the meeting. Use the plain explanation first and add the technical detail only when asked.')
terms=[
('Reported revenue','The supplied in-app revenue lines. They include web and do not establish total VAS service revenue or profit.'),
('VAS / regular player','The engine’s VAS classification flag separates VAS from non-VAS, or regular, accounts. It does not prove that every account paid during November.'),
('Active player','An account that started at least one recorded session within the app and reporting period. This is different from an install or registered account.'),
('Started session','A recorded gameplay attempt with a start time. One player may generate many sessions.'),
('Web / mobile','The recorded request/play channel. This is a separate dimension from VAS / regular classification.'),
('DAU / MAU','Daily active users relative to monthly active users, used as a stickiness measure. The source does not document its exact aggregation method.'),
('D7 / D30 retention','Cohort return around day seven or day thirty. The spreadsheet’s precise cohort definition is unspecified, so quote its figures as reported snapshots.'),
('Percentage points','The absolute difference between two rates. A rise from 4.13% to 4.90% is 0.77 percentage points, not 0.77% relative growth.'),
('Sessions per active player','Total started sessions divided by active players. It is an average, not a median or a retention percentage.'),
('Completed status','A session marked completed in the engine. It does not directly establish customer satisfaction, churn or payment success.'),
('First observed play','The earliest session seen in the selected extract. It is not necessarily the commercial launch or restoration date.')
]
t=doc.add_table(rows=1,cols=2);t.autofit=False;t.columns[0].width=Inches(1.47);t.columns[1].width=Inches(5.03)
for j,txt in enumerate(['Term','Plain explanation']):t.rows[0].cells[j].text=txt
for term,definition in terms:
    cells=t.add_row().cells;cells[0].text=term;cells[1].text=definition
for i,row in enumerate(t.rows):
    for j,cell in enumerate(row.cells):
        tcpr=cell._tc.get_or_add_tcPr();shade=OxmlElement('w:shd');shade.set(qn('w:fill'),'E7EDF2' if i==0 else ('F5F7F9' if i%2 else 'FFFFFF'));tcpr.append(shade)
        margins=OxmlElement('w:tcMar')
        for edge,val in [('top','65'),('bottom','65'),('left','90'),('right','90')]:
            e=OxmlElement('w:'+edge);e.set(qn('w:w'),val);e.set(qn('w:type'),'dxa');margins.append(e)
        tcpr.append(margins)
        for para in cell.paragraphs:
            para.paragraph_format.space_after=Pt(0);para.paragraph_format.line_spacing=1.0
            for run in para.runs:run.font.size=Pt(10.5);run.bold=(i==0 or j==0)
    trpr=row._tr.get_or_add_trPr();nosplit=OxmlElement('w:cantSplit');trpr.append(nosplit)
repeat=OxmlElement('w:tblHeader');t.rows[0]._tr.get_or_add_trPr().append(repeat)
p('Five distinctions to remember','Heading 2')
p('Revenue is not profit. Registered accounts are not active players. Mobile activity is not the combined app audience. Session completion is not retention. Missing tracking is not zero historical usage.')

for entry in content:
    n=entry['slide'];doc.add_page_break()
    label(f'SLIDE {n:02d} OF 23')
    p(titles[n],'Heading 1')
    a=p('Suggested speaking time: '+entry['time']);a.paragraph_format.space_after=Pt(8)
    for r in a.runs:r.font.size=Pt(10.5);r.italic=True
    inline('Main message:',entry['message'])
    p('What to say','Heading 2')
    p(entry['say'])
    p('How to understand the data','Heading 2')
    for item in entry['explain']:
        a=p(item,'List Bullet');a.paragraph_format.space_after=Pt(4)
    p('Likely executive question','Heading 2')
    p(entry['question'],bold=True)
    p(entry['answer'])
    inline('Transition:',entry['bridge'])
    a=p(f'Evidence: Presentation slide {n} and its speaker notes. The source ranges and calculation basis are retained in the deck.')
    a.paragraph_format.space_before=Pt(8)
    for r in a.runs:r.font.size=Pt(9);r.italic=True;r.font.color.rgb=RGBColor.from_string('555555')

doc.core_properties.title='Nexus Squad 2026 Presenter’s Guide'
doc.core_properties.subject='Slide-by-slide explanation and executive discussion preparation'
doc.core_properties.author='Ibrahim Opeyemi Sarafadeen'
doc.core_properties.keywords='Nexus Squad, year-end review, presenter guide, VAS, engagement'
doc.save(OUT)
print(OUT)
print('Slide sections:',len(content))
