"""Build the one-page portfolio resume from content.mjs via npm run resume."""
import json
import sys
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import os

# Embed a portable serif when available. Times has compatible line metrics.
face = 'Times-Roman'
folder = Path(os.getenv('RESUME_FONT_DIR', '/usr/share/fonts/truetype/liberation'))
variants = ['Regular','Bold','Italic','BoldItalic']
paths = [folder / f'LiberationSerif-{style}.ttf' for style in variants]
if all(path.exists() for path in paths):
    face = 'ResumeSerif'
    for style, path in zip(variants, paths):
        pdfmetrics.registerFont(TTFont(face+style, str(path)))
    pdfmetrics.registerFontFamily(face, *[face+style for style in variants])
    face += 'Regular'

data = json.load(sys.stdin)
profile = data['profile']
resume = data['resume']
projects = {x['id']: x for x in data['projects'] if x['published']}
out = Path(profile['resume'])
pdf = Canvas(str(out), pagesize=letter, invariant=True)
pdf.setTitle(profile['resumeName'] + ' | Embedded Systems and Robotics')
pdf.setAuthor(profile['resumeName'])
width, height = letter
margin = 37
inner = width - 2 * margin
y = height - 27


def row(markup, *, size=10.6, gap=1.8, indent=0, center=False, bullet=False):
    global y
    style = ParagraphStyle('resume', fontName=face, fontSize=size,
                           leading=size * 1.15, alignment=1 if center else 0,
                           leftIndent=indent, bulletIndent=indent-10,
                           bulletFontName=face, bulletFontSize=10)
    paragraph = Paragraph(markup, style, bulletText='•' if bullet else None)
    _, h = paragraph.wrap(inner, height)
    y -= h
    paragraph.drawOn(pdf, margin, y)
    y -= gap


def link(url, label):
    return f'<a href="{escape(url)}"><u>{escape(label)}</u></a>'


def section(label):
    global y
    y -= 8
    row('<b>'+escape(label)+'</b>', size=13, gap=2)
    pdf.setLineWidth(.55)
    pdf.line(margin, y, width-margin, y)
    y -= 5


def project(key, tech):
    global y
    item = projects[key]
    y -= 2
    title = link(item['repoUrl'], item['title'])
    extra = '  |  ' + link(item['repoUrl'], 'GitHub') if key == 'stabilization' else ''
    row('<b>'+title+'</b>  |  <i>'+escape(tech)+'</i>'+extra, size=11)
    for detail in item['resumeBullets']:
        row(escape(detail), indent=15, bullet=True)


row('<b>'+escape(profile['resumeName'])+'</b>', size=25, center=True)
contacts = [('mailto:'+profile['email'],profile['email']), (profile['siteUrl'],'Portfolio'),
            (profile['linkedin'],'LinkedIn'), (profile['github'],'GitHub')]
row('Thane, Maharashtra  |  '+'  |  '.join(link(*p) for p in contacts), center=True, size=10)
section('Professional Summary')
row(escape(resume['summary']))
section('Technical Skills')
for label, detail in resume['skills']:
    row(f'<b>{escape(label)}</b>  |  {escape(detail)}')
section('Experience')
job = data['experience']
row('<b>'+escape(job['role'])+'</b>  |  Elsomech Systems Pvt Ltd  |  <i>'+escape(job['period'])+'</i>', size=11)
row(escape(job['handsOn']), indent=15, bullet=True)
section('Research and Ongoing Work')
emg = projects['prosthetic']
row('<b>'+escape(emg['title'])+'</b>  |  ESP32-S3, TinyML, PyBullet  |  '+
    '  /  '.join(link(emg[k],label) for k,label in [('repoUrl','Code'),('paper','Preprint'),('model','ML model')]),size=11)
for s in emg['resumeBullets']:
    row(escape(s), indent=15, bullet=True)
section('Completed Projects')
project('stabilization', 'STM32F103, MPU-6500, Embedded C')
project('tracking', 'Python, OpenCV, Arduino Uno')
project('ros-nav', 'Nav2, SLAM Toolbox, Gazebo')
project('rover', 'ESP32, ESP32-CAM, LoRa')
project('surveillance', 'ESP8266, ESP32-CAM, Telegram')
section('Education')
row('<b>'+escape(profile['institution'])+'</b>  |  '+escape(profile['university'])+'  |  Expected '+profile['graduation'])
row(escape(profile['degree'])+'  |  '+profile['honours']+'  |  Semester average (1–6) '+profile['semesterMean'])
row('<b>Certification</b>  |  NPTEL Robotics (2025)')
if y < 23:
    raise ValueError(f'Resume exceeds one page. Bottom margin {y:.1f} pt')
pdf.save()
print(f'Created {out} with {y:.1f} pt bottom margin')
