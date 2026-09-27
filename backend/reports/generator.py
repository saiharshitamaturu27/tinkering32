from pathlib import Path

REPORT_DIR = Path(__file__).resolve().parent

def generate_report(analysis: dict, filename: str):
    out = REPORT_DIR / filename
    try:
        from reportlab.lib.pagesizes import A4
        from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
        from reportlab.lib import colors
        from reportlab.lib.styles import getSampleStyleSheet
        from reportlab.lib.enums import TA_CENTER

        styles = getSampleStyleSheet()
        story = [
            Paragraph("AI Patent Novelty & Innovation Analysis", styles["Title"]),
            Spacer(1, 12),
            Paragraph(f"<b>Invention:</b> {analysis.get('title','')}", styles["BodyText"]),
            Spacer(1, 8),
            Paragraph(f"<b>Novelty indicator:</b> {analysis.get('novelty',{}).get('score','--')}/100", styles["BodyText"]),
            Spacer(1, 8),
            Paragraph("<b>Extracted features</b>", styles["Heading2"]),
        ]
        for f in analysis.get("features", []):
            story.append(Paragraph(f"{f['id']}. {f['feature']}", styles["BodyText"]))
        story.append(Spacer(1, 10))
        story.append(Paragraph("<b>Similar patents</b>", styles["Heading2"]))
        data = [["ID", "Title", "Similarity"]]
        for p in analysis.get("similar_patents", []):
            data.append([p.get("id",""), p.get("title","")[:70], f"{p.get('similarity',0)*100:.1f}%"])
        table = Table(data, colWidths=[70, 350, 80])
        table.setStyle(TableStyle([("GRID",(0,0),(-1,-1),0.5,colors.grey),("BACKGROUND",(0,0),(-1,0),colors.lightgrey)]))
        story += [table, Spacer(1, 12), Paragraph("AI-assisted research output; not a legal opinion.", styles["BodyText"])]
        SimpleDocTemplate(str(out), pagesize=A4).build(story)
    except Exception:
        out.write_text(str(analysis), encoding="utf-8")
    return out
