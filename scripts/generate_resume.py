"""Generate Eli Mishriki's public resume without a phone number."""

from pathlib import Path
from shutil import copy2

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    KeepTogether,
    ListFlowable,
    ListItem,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf" / "eli-mishriki-resume.pdf"
PUBLIC = ROOT / "public" / "eli-mishriki-resume.pdf"

INK = colors.HexColor("#111720")
MUTED = colors.HexColor("#53606E")
BLUE = colors.HexColor("#506FDE")
TEAL = colors.HexColor("#288C85")
LINE = colors.HexColor("#CBD1D5")

styles = getSampleStyleSheet()
styles.add(
    ParagraphStyle(
        name="Name",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=22,
        leading=24,
        alignment=TA_CENTER,
        textColor=INK,
        spaceAfter=3,
    )
)
styles.add(
    ParagraphStyle(
        name="Headline",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=9.4,
        leading=11.5,
        alignment=TA_CENTER,
        textColor=MUTED,
        spaceAfter=4,
    )
)
styles.add(
    ParagraphStyle(
        name="Links",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.2,
        leading=10.2,
        alignment=TA_CENTER,
        textColor=BLUE,
        spaceAfter=8,
    )
)
styles.add(
    ParagraphStyle(
        name="Section",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=10,
        leading=12,
        textColor=INK,
        spaceBefore=7,
        spaceAfter=4,
        borderWidth=0,
        borderPadding=0,
    )
)
styles.add(
    ParagraphStyle(
        name="Role",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=9.2,
        leading=11,
        textColor=INK,
    )
)
styles.add(
    ParagraphStyle(
        name="Org",
        parent=styles["Normal"],
        fontName="Helvetica-Oblique",
        fontSize=8.4,
        leading=10,
        textColor=MUTED,
    )
)
styles.add(
    ParagraphStyle(
        name="Meta",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8,
        leading=10,
        alignment=TA_RIGHT,
        textColor=MUTED,
    )
)
styles.add(
    ParagraphStyle(
        name="Body",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.35,
        leading=10.3,
        textColor=INK,
    )
)
styles.add(
    ParagraphStyle(
        name="ResumeBullet",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.25,
        leading=10.25,
        leftIndent=0,
        textColor=INK,
    )
)
styles.add(
    ParagraphStyle(
        name="Skills",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.15,
        leading=10.2,
        textColor=INK,
        spaceAfter=2,
    )
)


def section(title: str):
    heading = Table(
        [[Paragraph(title.upper(), styles["Section"])]],
        colWidths=[7.45 * inch],
    )
    heading.setStyle(
        TableStyle(
            [
                ("LINEBELOW", (0, 0), (-1, -1), 0.65, LINE),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ]
        )
    )
    return heading


def bullets(items: list[str]):
    return ListFlowable(
        [
            ListItem(Paragraph(item, styles["ResumeBullet"]), leftIndent=8)
            for item in items
        ],
        bulletType="bullet",
        start="circle",
        leftIndent=11,
        bulletFontName="Helvetica",
        bulletFontSize=4.5,
        bulletColor=TEAL,
        spaceBefore=1,
        spaceAfter=4,
    )


def entry(
    role: str,
    org: str,
    location: str,
    period: str,
    points: list[str],
):
    heading = Table(
        [
            [
                Paragraph(role, styles["Role"]),
                Paragraph(location, styles["Meta"]),
            ],
            [
                Paragraph(org, styles["Org"]),
                Paragraph(period, styles["Meta"]),
            ],
        ],
        colWidths=[5.35 * inch, 2.1 * inch],
    )
    heading.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
            ]
        )
    )
    return KeepTogether([heading, bullets(points)])


def build_resume():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    PUBLIC.parent.mkdir(parents=True, exist_ok=True)

    document = SimpleDocTemplate(
        str(OUTPUT),
        pagesize=letter,
        rightMargin=0.525 * inch,
        leftMargin=0.525 * inch,
        topMargin=0.35 * inch,
        bottomMargin=0.33 * inch,
        title="Eli Mishriki - Resume",
        author="Eli Mishriki",
        subject="Systems engineering, infrastructure, automation, and applied AI",
    )

    story = [
        Paragraph("Eli Mishriki", styles["Name"]),
        Paragraph(
            "SYSTEMS ENGINEER  |  INFRASTRUCTURE  |  AUTOMATION  |  APPLIED AI",
            styles["Headline"],
        ),
        Paragraph(
            '<link href="mailto:eli.mishriki@gmail.com">eli.mishriki@gmail.com</link>'
            '  |  <link href="https://www.linkedin.com/in/elimishriki">linkedin.com/in/elimishriki</link>'
            '  |  <link href="https://github.com/thefinalcoder">github.com/thefinalcoder</link>'
            '  |  <link href="https://mishriki.org">mishriki.org</link>',
            styles["Links"],
        ),
        section("Education"),
    ]

    education = Table(
        [
            [
                Paragraph("San Diego State University (SDSU)", styles["Role"]),
                Paragraph("San Diego, CA", styles["Meta"]),
            ],
            [
                Paragraph(
                    "Bachelor of Science in Computer Science", styles["Org"]
                ),
                Paragraph("Aug 2022 - Dec 2025", styles["Meta"]),
            ],
        ],
        colWidths=[5.35 * inch, 2.1 * inch],
    )
    education.setStyle(
        TableStyle(
            [
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.extend(
        [
            education,
            section("Skills & Interests"),
            Paragraph(
                "<b>Systems Engineering & Infrastructure:</b> Enterprise application migrations, data center infrastructure, VM design and deployment, high-level design (HLD)",
                styles["Skills"],
            ),
            Paragraph(
                "<b>Networking & Security:</b> F5 BIG-IP, IBM DataPower, Palo Alto Networks, Cisco FTD, Fortinet FortiGate, BGP, OSPF, VLANs, VPNs, DNS, Wireshark, Splunk",
                styles["Skills"],
            ),
            Paragraph(
                "<b>Cloud, Automation & Development:</b> VMware vSphere/ESXi, Proxmox, AWS, Microsoft Azure, Docker, Python, C++, Bash, Java, infrastructure automation",
                styles["Skills"],
            ),
            section("Experience"),
            entry(
                "System Engineer",
                "LPL Financial",
                "San Diego, CA",
                "Jan 2026 - Present",
                [
                    "Lead infrastructure design and coordination for 8+ enterprise application migrations supporting platforms used by 80,000+ financial advisors across on-premises and cloud-integrated data center environments.",
                    "Coordinate work across 4+ application, networking, and security teams while designing 200+ VMs and 1,000+ firewall, F5, and IBM DataPower configurations.",
                    "Built an AI-powered HLD automation platform using Anthropic Claude and Microsoft Copilot that reduced infrastructure design errors by 90% and improved delivery speed by 2-3x.",
                ],
            ),
            entry(
                "System Engineer",
                "VLI-EV",
                "San Diego, CA",
                "Jan 2024 - Present",
                [
                    "Led development and deployment of Battery Management System software for multi-million-dollar projects supporting electric trains, microgrids, and large-scale energy storage.",
                    "Managed, trained, and mentored three engineering interns across BMS development and AWS long-term telemetry and data-storage initiatives.",
                    "Translated customer safety and functional requirements into production BMS firmware and control systems for deployed energy infrastructure.",
                ],
            ),
            entry(
                "Network Engineer Intern",
                "LPL Financial",
                "San Diego, CA",
                "Jun 2025 - Aug 2025",
                [
                    "Improved enterprise firewall visibility by developing Splunk dashboards and automating migration of 1,000+ Layer 7 firewall rules across security platforms.",
                ],
            ),
            entry(
                "Instructional Student Assistant",
                "San Diego State University",
                "San Diego, CA",
                "Sep 2024 - Dec 2025",
                [
                    "Supported software systems and wireless security courses by mentoring 50+ students and refining hands-on lab content.",
                ],
            ),
            section("Leadership & Activities"),
            entry(
                "President",
                "Cyber Defense Team at SDSU",
                "San Diego, CA",
                "May 2023 - May 2025",
                [
                    "Led the campus's largest cybersecurity organization with 100+ active members and delivered 6+ hours of weekly workshops on security, networking, and incident response.",
                ],
            ),
            entry(
                "Team Captain",
                "Collegiate Cyber Defense Competition",
                "Anaheim, CA",
                "Oct 2023 - Jun 2025",
                [
                    "Led an enterprise-defense team through live red-team simulations, executive briefings, and three consecutive competition qualifications.",
                ],
            ),
        ]
    )

    document.build(story)
    copy2(OUTPUT, PUBLIC)
    print(f"Created {OUTPUT}")
    print(f"Published {PUBLIC}")


if __name__ == "__main__":
    build_resume()
