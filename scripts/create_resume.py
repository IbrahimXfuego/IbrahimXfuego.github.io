"""Generate the public resume from central content exported as JSON on stdin.
Requires reportlab. Run through scripts/resume.mjs; no website runtime dependency.
"""
import json, sys
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

sys.stdin.reconfigure(encoding='utf-8')
data = json.load(sys.stdin)
p = data['profile']
font_root = Path('C:/Windows/Fonts')
if (font_root / 'arial.ttf').exists():
    pdfmetrics.registerFont(TTFont('Resume', str(font_root / 'arial.ttf')))
    pdfmetrics.registerFont(TTFont('ResumeBold', str(font_root / 'arialbd.ttf')))
    pdfmetrics.registerFontFamily('Resume', normal='Resume', bold='ResumeBold', italic='Resume', boldItalic='ResumeBold')
    regular, bold = 'Resume', 'ResumeBold'
else:
    regular, bold = 'Helvetica', 'Helvetica-Bold'

styles = {
    'name': ParagraphStyle('Name', fontName=bold, fontSize=23, leading=27, spaceAfter=4, textColor=colors.black),
    'contact': ParagraphStyle('Contact', fontName=regular, fontSize=8.3, leading=12, spaceAfter=2, textColor=colors.HexColor('#333333')),
    'body': ParagraphStyle('Body', fontName=regular, fontSize=9, leading=12.6, spaceAfter=4, textColor=colors.HexColor('#202020')),
    'section': ParagraphStyle('Section', fontName=bold, fontSize=10.2, leading=13, spaceBefore=10, spaceAfter=5, textColor=colors.black),
    'project': ParagraphStyle('Project', fontName=bold, fontSize=9.3, leading=12.5, spaceBefore=4, spaceAfter=3, textColor=colors.black),
    'bullet': ParagraphStyle('Bullet', fontName=regular, fontSize=9, leading=12.5, leftIndent=10, firstLineIndent=-8, spaceAfter=3, textColor=colors.HexColor('#202020')),
}
def clean(s):
    return escape(s.replace('–','-').replace('—','-').replace('’',"'").replace('·','|'))
def para(s, style='body'):
    return Paragraph(s, styles[style])
def text(s, style='body'):
    return para(clean(s), style)
def bullet(s):
    return para('&#8226; ' + clean(s), 'bullet')
def section(name):
    story.append(text(name.upper(), 'section'))

out = Path('assets/ibrahim-mallick-resume.pdf')
out.parent.mkdir(exist_ok=True)
doc = SimpleDocTemplate(str(out), pagesize=A4, leftMargin=40, rightMargin=40, topMargin=33, bottomMargin=32,
    title='Ibrahim Mallick Resume', author='Ibrahim Mallick', subject='Robotics and embedded systems engineering resume', pageCompression=1)
story = [text(p['name'],'name')]
links = [(f"mailto:{p['email']}",p['email']), (p['linkedin'],'LinkedIn'), (p['github'],'github.com/IbrahimXfuego')]
story.append(para('  |  '.join(f'<a href="{escape(url, {chr(34): "&quot;"})}" color="#222222">{clean(label)}</a>' for url,label in links if url),'contact'))
story.append(Spacer(1,7))
story.append(text(data['resume']['summary']))
section('Education')
story.append(para(f'<b>{clean(p["institution"])}</b> | {clean(p["university"])}', 'body'))
story.append(text(f'{p["degree"]} | {p["honours"]} | Expected {p["graduation"]}'))
section('Experience')
story.append(para(f'<b>{clean(data["experience"]["role"])}</b> | Defence startup | Current', 'body'))
story.append(bullet(data['experience']['handsOn']))
story.append(bullet('Exposure to motion modes and trajectory generation, motor-control concepts, Isaac Sim, computer vision, electronics testing, and system integration.'))
section('Projects in progress')
for project in data['projects']:
    if not project.get('published') or project.get('group') != 'building': continue
    items=[text(project['title']+' | In progress','project')]
    items += [bullet(s) for s in project['resumeBullets']]
    story.append(KeepTogether(items))
section('Completed projects')
for project in data['projects']:
    if project.get('published') and project.get('group')=='completed':
        story.append(KeepTogether([text(project['title']+' | '+project['status'],'project')] + [bullet(s) for s in project['resumeBullets']]))
section('Technical skills')
for label, detail in data['resume']['skills']:
    story.append(para(f'<b>{clean(label)}:</b> {clean(detail)}'))
doc.build(story)
print(f'Created {out}')
