import os

path = '/Users/alanjoshua/Desktop/portfolio/app/page.js'
with open(path, 'r') as f:
    content = f.read()

replacements = [
    ("We Build Tech.<br />", "Intelligent Tech.<br />"),
    ("<span className=\"block italic text-[var(--terra)]\">Your Business Grows.</span>", "<span className=\"block italic text-[var(--terra)]\">Automated Growth.</span>"),
    ("Websites. AI Automation. ERP. LMS. Apps.<br />", "AI Automation. Enterprise Systems. High-Performance Websites.<br />"),
    ("<strong className=\"font-semibold text-[var(--sage)]\">20+ projects delivered.</strong> Real results for real businesses — in Thoothukudi and beyond.", "<strong className=\"font-semibold text-[var(--sage)]\">Specialized, high-impact projects delivered.</strong> Real results for real businesses, in Coimbatore and beyond."),
    ("div className=\"alan text-[38px] md:text-[44px] font-black italic leading-none text-[var(--ink)]\">20+</div>", "div className=\"alan text-[38px] md:text-[44px] font-black italic leading-none text-[var(--ink)]\">5+</div>"),
    ("div className=\"mt-3 text-[11px] md:text-[12px] uppercase tracking-[0.04em] text-[var(--muted)]\">Projects Delivered</div>", "div className=\"mt-3 text-[11px] md:text-[12px] uppercase tracking-[0.04em] text-[var(--muted)]\">Enterprise Projects</div>"),
    
    # Em dashes replacements
    ("million bucks — landing pages,", "million bucks, including landing pages,"),
    ("support using AI — saving you hours every single day.", "support using advanced AI, saving you hours every single day and driving incredible efficiency."),
    ("from one screen — inventory,", "from one screen, seamlessly integrating inventory,"),
    ("learning platform — video lessons,", "learning platform, complete with video lessons,"),
    ("beautifully — booking systems,", "beautifully, such as booking systems,"),
    ("your problem — not the solution.", "your core business challenges, and we will architect the right technology solution for you"),
    ("getting\n              started — and so can you.", "getting\n              started, and so can you."),
    ("Post-launch support — we don't vanish after delivery", "Post-launch support, because we don't vanish after delivery"),
    ("going live — here's exactly how we work.", "going live, here's exactly how we work."),
    ("business — what's broken,", "business, what's broken,"),
    ("roadmap — timeline,", "roadmap with timelines,"),
    ("every step — not just handed a product at the end.", "every step, not just handed a product at the end."),
    ("new features — we're your ongoing tech partner,", "new features, we're your ongoing tech partner,"),
    ("challenge — we'll tell you", "automation or tech challenge, and we'll tell you"),
    ("Slots are limited — book yours today", "Slots are limited, book yours today"),
    ("directly — whichever is easier.", "directly, whichever is easier."),
    ("Within 2 hours — always", "Within 2 hours, always"),

    # Other texts
    ("One team. Five powerful services. Zero excuses to stay offline.", "One team. Five powerful services. Empowering your business to work smarter and scale faster."),
    ("We're based in Thoothukudi, Tamil Nadu — but we work with businesses across India.", "We're based in Coimbatore, Tamil Nadu, but we work with businesses across India."),
    ("Thoothukudi, Tamil Nadu", "Coimbatore, Tamil Nadu"),
    ("20+ businesses already trust us", "Forward-thinking businesses already trust us"),
    ("font-black italic text-[var(--cream)] leading-none\">20+</div>", "font-black italic text-[var(--cream)] leading-none\">5+</div>"),
    ("Projects successfully delivered across industries", "High-impact enterprise automation and software projects delivered"),
    ("Projects Done", "Complex Projects"),
    ("We're not just developers. We're growth partners who happen to write great code.", "We're not just developers. We're AI automation and growth partners who happen to build great software."),
    ("Let's talk about<br />\n            <em className=\"italic text-[var(--terra)]\">your business.</em>", "Let's talk about<br />\n            <em className=\"italic text-[var(--terra)]\">automating your business.</em>"),
    ("start growing?", "start scaling?")
]

for old, new_ in replacements:
    content = content.replace(old, new_)

block_01 = '''<div className="font-playfair text-[11px] font-bold text-[var(--sand)] tracking-[0.2em] uppercase mb-7 flex items-center gap-2.5 after:flex-1 after:h-[1px] after:bg-[var(--border)]">01</div>
                <span className="block mb-5 text-[var(--terra)]"><Globe size={32} /></span>
                <h3 className="font-space text-[19px] font-bold text-[var(--ink)] mb-3 tracking-[-0.01em]">Website Development</h3>'''

block_01_new = '''<div className="font-playfair text-[11px] font-bold text-[var(--sand)] tracking-[0.2em] uppercase mb-7 flex items-center gap-2.5 after:flex-1 after:h-[1px] after:bg-[var(--border)]">01</div>
                <span className="block mb-5 text-[var(--terra)]"><Bot size={32} /></span>
                <h3 className="font-space text-[19px] font-bold text-[var(--ink)] mb-3 tracking-[-0.01em]">AI Automation</h3>'''

block_02 = '''<div className="font-playfair text-[11px] font-bold text-[var(--sand)] tracking-[0.2em] uppercase mb-7 flex items-center gap-2.5 after:flex-1 after:h-[1px] after:bg-[var(--border)]">02</div>
                <span className="block mb-5 text-[var(--terra)]"><Bot size={32} /></span>
                <h3 className="font-space text-[19px] font-bold text-[var(--ink)] mb-3 tracking-[-0.01em]">AI Automation</h3>'''

block_02_new = '''<div className="font-playfair text-[11px] font-bold text-[var(--sand)] tracking-[0.2em] uppercase mb-7 flex items-center gap-2.5 after:flex-1 after:h-[1px] after:bg-[var(--border)]">02</div>
                <span className="block mb-5 text-[var(--terra)]"><Globe size={32} /></span>
                <h3 className="font-space text-[19px] font-bold text-[var(--ink)] mb-3 tracking-[-0.01em]">Website Development</h3>'''

content = content.replace(block_01, block_01_new)
content = content.replace(block_02, block_02_new)

with open(path, 'w') as f:
    f.write(content)

print("Done")
