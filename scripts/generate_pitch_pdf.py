"""
Generates a beautifully formatted, executive-ready PDF Pitch Deck for VoiceRx.
Designed with proper page margins, exact table column widths, wrapped paragraph cells,
comfortable line heights, and clean typography tailored for Scaler Hackathon: Build for Bharat.
"""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.pagesizes import landscape, A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

def build_pitch_deck(output_path: str):
    # Total A4 Landscape: 841.89 pt width x 595.28 pt height
    # Margins: 40 left, 40 right -> Usable width = 761.89 pt
    # Top 36, Bottom 36 -> Usable height = 523.28 pt
    doc = SimpleDocTemplate(
        output_path,
        pagesize=landscape(A4),
        leftMargin=40,
        rightMargin=40,
        topMargin=36,
        bottomMargin=36
    )
    
    usable_width = 761.0

    styles = getSampleStyleSheet()

    # Base typography styles
    title_style = ParagraphStyle(
        'DeckTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=colors.HexColor('#0f766e'), # Deep teal
        spaceAfter=3
    )

    badge_style = ParagraphStyle(
        'DeckBadge',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=13,
        textColor=colors.HexColor('#0284c7'), # Sky 600
        spaceAfter=12
    )

    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=colors.HexColor('#0f172a'), # Slate 900
        spaceBefore=6,
        spaceAfter=4
    )

    body_lead = ParagraphStyle(
        'BodyLead',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10.5,
        leading=15,
        textColor=colors.HexColor('#334155'), # Slate 700
        spaceAfter=8
    )

    bullet_style = ParagraphStyle(
        'BulletText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=14,
        textColor=colors.HexColor('#1e293b'), # Slate 800
        leftIndent=14,
        spaceAfter=4
    )

    # Table text styles
    th_style = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=12,
        textColor=colors.white
    )

    td_style = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor('#1e293b')
    )

    td_bold = ParagraphStyle(
        'TableCellBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor('#0f172a')
    )

    story = []

    # =========================================================================
    # SLIDE 1: COVER & MISSION
    # =========================================================================
    story.append(Paragraph("VoiceRx: AI Voice-First Prescription Automation", title_style))
    story.append(Paragraph("Scaler Hackathon – Build for Bharat | Activity 03 Pitch Deck", badge_style))
    story.append(Spacer(1, 6))

    story.append(Paragraph("<b>The Core Vision:</b> Make outpatient consultations fast, safe, and paperless for every Indian doctor through natural voice dictation.", section_heading))
    story.append(Paragraph(
        "In India, a doctor sees 60 to 100 patients every day across private clinics, polyclinics, nursing homes, and busy government hospitals. "
        "Writing every single prescription by hand takes up half their consultation time. Patients struggle to decipher handwriting, "
        "chemists guess brand names, and paper slips get lost within a week. VoiceRx enables doctors to speak out patient vitals and medicines "
        "in their natural Indian accent, verifies each medication instantly against a recognized Indian drug database, and prints or shares a clean, "
        "legible digital prescription in under 30 seconds.",
        body_lead
    ))
    story.append(Spacer(1, 10))

    # Two side-by-side cards
    card_width = (usable_width - 15) / 2 # ~373 pt each
    cover_col1 = [
        Paragraph("<b>What VoiceRx Does:</b>", section_heading),
        Paragraph("• <b>Natural Speech Dictation:</b> Captures doctor speech using browser Web Speech API or Wispr Flow.", bullet_style),
        Paragraph("• <b>Smart Medical Extraction:</b> Extracts drug name, dosage strength, frequency (1-0-1), and duration.", bullet_style),
        Paragraph("• <b>Indian Drug DB Match:</b> Matches against 440+ verified Indian medications with Green/Yellow/Red badges.", bullet_style),
        Paragraph("• <b>Doctor Approval:</b> 1-click in-place editing, digital signature seal, and instant clinic letterhead PDF.", bullet_style),
    ]
    cover_col2 = [
        Paragraph("<b>Why Now in Bharat:</b>", section_heading),
        Paragraph("• <b>Extreme OPD Rush:</b> Doctors have zero time to type on keyboards or navigate complex software.", bullet_style),
        Paragraph("• <b>Patient Safety:</b> Stops sound-alike drug mix-ups (e.g. Taxim vs Taxol) at retail pharmacies.", bullet_style),
        Paragraph("• <b>ABDM Digital Records:</b> Meets Ayushman Bharat digital health standards without extra clinic staff.", bullet_style),
        Paragraph("• <b>Zero Extra Hardware:</b> Runs immediately on any existing clinic laptop, tablet, or mobile browser.", bullet_style),
    ]

    t_cover = Table([[cover_col1, cover_col2]], colWidths=[card_width, card_width])
    t_cover.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#f8fafc')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#cbd5e1')),
        ('LINEBEFORE', (1,0), (1,0), 1, colors.HexColor('#e2e8f0')),
        ('TOPPADDING', (0,0), (-1,-1), 8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 10),
        ('LEFTPADDING', (0,0), (-1,-1), 14),
        ('RIGHTPADDING', (0,0), (-1,-1), 14),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ]))
    story.append(t_cover)
    story.append(PageBreak())

    # =========================================================================
    # SLIDE 2: PROBLEM AND SOLUTION
    # =========================================================================
    story.append(Paragraph("Slide 1 · Problem and Solution", title_style))
    story.append(Paragraph("Who has the problem and how VoiceRx solves it in everyday clinic practice", badge_style))
    story.append(Spacer(1, 4))

    story.append(Paragraph("The Reality in Indian Clinics Today:", section_heading))
    story.append(Paragraph("• <b>Heavy OPD Rush:</b> Doctors in tier-1, tier-2, and tier-3 towns examine 50 to 100 patients daily. Each consultation lasts barely 3 to 5 minutes, out of which 2 full minutes are spent scribbling on a paper pad.", bullet_style))
    story.append(Paragraph("• <b>Illegible Handwriting & Dispensing Errors:</b> Cursive handwriting on low-quality paper slips causes severe confusion at medical stores. Similar sounding brand names (like <i>Taxim</i> vs <i>Taxol</i>, or <i>Metformin</i> vs <i>Metoprolol</i>) get wrongly dispensed, putting patient health at risk.", bullet_style))
    story.append(Paragraph("• <b>Zero Patient History:</b> Patients carry old crushed paper envelopes or lose past slips. When they return after a month, doctors must re-ask everything because no digital clinic record exists.", bullet_style))
    story.append(Paragraph("• <b>Typing is Impractical:</b> Traditional hospital software forces doctors to click through 15 dropdowns and type on keyboards. Doctors reject typing because it breaks direct eye contact with their patients.", bullet_style))

    story.append(Spacer(1, 8))
    story.append(Paragraph("How VoiceRx Solves This End-to-End:", section_heading))
    story.append(Paragraph("• <b>Voice-First, Zero Typing:</b> Doctor taps one large mic button and dictates naturally: <i>'Tab Dolo 650mg TDS for 3 days after food, Tab Pantocid 40mg OD before breakfast for 5 days'</i>.", bullet_style))
    story.append(Paragraph("• <b>Clinical Entity Parsing:</b> Instantly parses medicine name, formulation (Tab/Syp/Cap), dosage strength, timing frequency, and duration into an interactive clinical table.", bullet_style))
    story.append(Paragraph("• <b>Indian Drug Database Verification:</b> Cross-checks against recognized Indian medicines. Displays 🟢 Green badge if matched, 🟡 Yellow badge if variant/strength needs check, and 🔴 Red badge if unknown, mandating doctor review.", bullet_style))
    story.append(Paragraph("• <b>Doctor Stays in 100% Control:</b> The doctor edits any cell with a single click, approves with their digital stamp, and generates an official clinic PDF prescription in under 30 seconds.", bullet_style))
    story.append(PageBreak())

    # =========================================================================
    # SLIDE 3: WHO IT IS FOR & MARKET SIZE
    # =========================================================================
    story.append(Paragraph("Slide 2 · Who It Is For & Market Size", title_style))
    story.append(Paragraph("Our target users in India and the massive addressable opportunity", badge_style))
    story.append(Spacer(1, 4))

    story.append(Paragraph("Primary User Personas Across Bharat:", section_heading))
    story.append(Paragraph("1. <b>Solo General Practitioners (GPs) & Family Physicians:</b> Running neighbourhood clinics in residential colonies with minimal staff. They write 60-80 prescriptions daily and need speed without typing hassle.", bullet_style))
    story.append(Paragraph("2. <b>Specialist Consultants (Cardiologists, Diabetologists, Pediatricians):</b> Practicing across multiple private clinics or polyclinics who need accurate branded medicines, dosage tracking, and quick follow-up history.", bullet_style))
    story.append(Paragraph("3. <b>Government Primary Health Centres (PHCs) & District OPDs:</b> High patient volume where doctors see 120+ patients every morning and desperately need digital assistance to keep ABDM-compliant records.", bullet_style))
    story.append(Paragraph("4. <b>Local Pharmacists & Patients (Indirect Beneficiaries):</b> Medical store staff get 100% legible printed medicine names with timings in local format (1-0-1), preventing dispensing mistakes.", bullet_style))

    story.append(Spacer(1, 8))
    story.append(Paragraph("Addressable Market Opportunity in India:", section_heading))

    # Market Table: usable_width = 761 pt -> 145 + 130 + 196 + 290 = 761
    m_headers = [
        Paragraph("Segment", th_style),
        Paragraph("Number in India", th_style),
        Paragraph("Our Target Focus", th_style),
        Paragraph("Why They Need VoiceRx", th_style)
    ]
    m_rows = [
        [
            Paragraph("Registered Allopathic Doctors", td_bold),
            Paragraph("~13+ Lakh doctors", td_style),
            Paragraph("Top 1.5 Lakh active OPD prescribers", td_style),
            Paragraph("Save 1-2 hours daily on repetitive handwritten prescription writing.", td_style)
        ],
        [
            Paragraph("Private Clinics & Nursing Homes", td_bold),
            Paragraph("~3.5 Lakh clinics", td_style),
            Paragraph("10,000 independent clinics in 3 years", td_style),
            Paragraph("Cannot afford expensive enterprise hospital software; need lightweight SaaS.", td_style)
        ],
        [
            Paragraph("Daily Prescriptions Written", td_bold),
            Paragraph("Over 2 Crore daily Rx", td_style),
            Paragraph("10,000 daily prescriptions in Year 1", td_style),
            Paragraph("Massive clinical need for standardized, clear printed prescriptions.", td_style)
        ],
        [
            Paragraph("ABDM Digital Health Shift", td_bold),
            Paragraph("Pan-India mandate", td_style),
            Paragraph("Clinics adopting Ayushman Bharat", td_style),
            Paragraph("Requires digital prescription generation without hiring extra IT staff.", td_style)
        ]
    ]

    t_market = Table([m_headers] + m_rows, colWidths=[145, 130, 196, 290])
    t_market.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0f766e')),
        ('TOPPADDING', (0,0), (-1,0), 6),
        ('BOTTOMPADDING', (0,0), (-1,0), 6),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#f8fafc')]),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#cbd5e1')),
        ('TOPPADDING', (0,1), (-1,-1), 6),
        ('BOTTOMPADDING', (0,1), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ]))
    story.append(t_market)
    story.append(PageBreak())

    # =========================================================================
    # SLIDE 4: WHAT IT DEPENDS ON & FALLBACK PLAN
    # =========================================================================
    story.append(Paragraph("Slide 3 · Technical Dependencies & Fallback Strategy", title_style))
    story.append(Paragraph("Voice tools, AI models, third-party services, and business continuity safeguards", badge_style))
    story.append(Spacer(1, 4))

    story.append(Paragraph("Core Technical Stack & Services Used:", section_heading))
    story.append(Paragraph("• <b>Voice & Speech-to-Text:</b> Primary input uses browser-native Web Speech API configured for Indian English (<code>en-IN</code>) with zero per-minute API costs. Cloud speech options (Wispr Flow / AssemblyAI / OpenAI Whisper) provide fallback for noisy clinic environments.", bullet_style))
    story.append(Paragraph("• <b>Clinical Extraction Engine:</b> Deterministic regex-based medical parsing combined with local lightweight LLM structuring (Groq / Gemini / OpenAI API) for converting speech into structured JSON.", bullet_style))
    story.append(Paragraph("• <b>Verified Drug Catalog:</b> Local SQLite/JSON catalog of 440+ verified Indian medications (brands, strengths, and generics) running on-premise without requiring third-party API queries.", bullet_style))

    story.append(Spacer(1, 8))
    story.append(Paragraph("Risk Management: What Happens if APIs Fail or Costs Rise?", section_heading))

    # Risk Table: 761 pt = 155 + 175 + 431
    r_headers = [
        Paragraph("Dependency / Risk", th_style),
        Paragraph("Potential Failure Mode", th_style),
        Paragraph("VoiceRx Mitigation & Offline Fallback", th_style)
    ]
    r_rows = [
        [
            Paragraph("Cloud Speech API Cost / Downtime", td_bold),
            Paragraph("Third-party APIs become costly or experience network latency", td_style),
            Paragraph("Zero-cost local Web Speech API (en-IN) works directly in Chrome/Edge. Built-in fast manual search allows doctor to type 2 letters to pick any drug.", td_style)
        ],
        [
            Paragraph("LLM API Rate Limits / Outages", td_bold),
            Paragraph("External LLM goes down during busy morning OPD hours", td_style),
            Paragraph("Our deterministic rule-based extractor runs locally on FastAPI backend. It parses dose, frequency, and duration even with zero internet or API outage.", td_style)
        ],
        [
            Paragraph("Clinic Internet Failure", td_bold),
            Paragraph("Broadband cuts in small town clinics", td_style),
            Paragraph("Core frontend and local drug catalog cached. Prescriptions can be printed locally over clinic WiFi printer or saved to local queue.", td_style)
        ],
        [
            Paragraph("Drug Availability at Chemist", td_bold),
            Paragraph("Recognized drug might not be in stock at nearby medical store", td_style),
            Paragraph("Prescriptions print both generic salt and brand name so the pharmacist can provide approved generic alternatives if brand is out of stock.", td_style)
        ]
    ]

    t_risk = Table([r_headers] + r_rows, colWidths=[155, 175, 431])
    t_risk.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0284c7')), # Sky 600
        ('TOPPADDING', (0,0), (-1,0), 6),
        ('BOTTOMPADDING', (0,0), (-1,0), 6),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#f8fafc')]),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#cbd5e1')),
        ('TOPPADDING', (0,1), (-1,-1), 6),
        ('BOTTOMPADDING', (0,1), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ]))
    story.append(t_risk)
    story.append(PageBreak())

    # =========================================================================
    # SLIDE 5: LAUNCH PLAN & GO-TO-MARKET
    # =========================================================================
    story.append(Paragraph("Slide 4 · Launch Plan & Growth Strategy", title_style))
    story.append(Paragraph("How we will reach our first 100 doctors, build trust, and scale across India", badge_style))
    story.append(Spacer(1, 4))

    # Phase Breakdown in 3 concise blocks
    story.append(Paragraph("Execution Phases to Reach Scale:", section_heading))
    story.append(Paragraph("• <b>Phase 1 · First 25 Pilot Doctors (Weeks 1 to 6):</b> Direct in-clinic demos across 50 solo general practitioners in Delhi NCR & Bangalore. Install on their existing laptop or tablet in 2 minutes. Provide 60 days of free trial and gather real Indian accent feedback.", bullet_style))
    story.append(Paragraph("• <b>Phase 2 · Word-of-Mouth & Medical Associations (Months 2 to 6):</b> Live 2-minute dictation demos at Indian Medical Association (IMA) branch meetings and CME conferences. 3-month free referral incentive for doctor-to-doctor recommendations. Freemium pricing: free up to 25 Rx/day, paid tier at Rs 699/month (~$8) for unlimited prescriptions.", bullet_style))
    story.append(Paragraph("• <b>Phase 3 · Ecosystem Integration (Months 6 to 18):</b> 1-tap WhatsApp prescription delivery for patients; integration with ABDM health lockers; local pharmacy software partnerships for live stock availability.", bullet_style))

    story.append(Spacer(1, 8))
    story.append(Paragraph("Target Growth Milestones:", section_heading))

    # Launch summary table: 761 pt = 110 + 105 + 140 + 170 + 236
    l_headers = [
        Paragraph("Milestone", th_style),
        Paragraph("Timeline", th_style),
        Paragraph("Doctor Target", th_style),
        Paragraph("Prescription Target", th_style),
        Paragraph("Key Success Metric", th_style)
    ]
    l_rows = [
        [
            Paragraph("Closed Beta", td_bold),
            Paragraph("Month 1 - 2", td_style),
            Paragraph("25 Pilot Doctors", td_style),
            Paragraph("1,500 Rx / week", td_style),
            Paragraph(">= 80% weekly retention, < 35s per Rx generation", td_style)
        ],
        [
            Paragraph("Early Launch", td_bold),
            Paragraph("Month 3 - 6", td_style),
            Paragraph("200 Active Clinics", td_style),
            Paragraph("15,000 Rx / week", td_style),
            Paragraph("40% organic doctor-to-doctor referral rate", td_style)
        ],
        [
            Paragraph("Pan-India Scale", td_bold),
            Paragraph("Month 7 - 18", td_style),
            Paragraph("2,500+ Clinics", td_style),
            Paragraph("2,00,000 Rx / month", td_style),
            Paragraph("Positive clinic unit economics at Rs 699/month SaaS", td_style)
        ]
    ]

    t_launch = Table([l_headers] + l_rows, colWidths=[110, 105, 140, 170, 236])
    t_launch.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0f766e')),
        ('TOPPADDING', (0,0), (-1,0), 6),
        ('BOTTOMPADDING', (0,0), (-1,0), 6),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#f8fafc')]),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#cbd5e1')),
        ('TOPPADDING', (0,1), (-1,-1), 6),
        ('BOTTOMPADDING', (0,1), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ]))
    story.append(t_launch)

    doc.build(story)
    print("Pitch deck PDF successfully formatted and generated at:", output_path)

if __name__ == '__main__':
    output = Path("d:/workspace/VoiceRX/docs/VoiceRx_Pitch_Deck.pdf")
    output.parent.mkdir(parents=True, exist_ok=True)
    build_pitch_deck(str(output))
