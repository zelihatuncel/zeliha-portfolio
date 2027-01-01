// Dil: ziyaretçinin seçimi, yoksa tarayıcının dili
const TR = {
  "Home": "Ana sayfa",
  "Projects": "Projeler",
  "About": "Hakkımda",
  "Let's talk": "İletişim",
  "View projects": "Projeleri gör",
  "Download CV": "CV indir",
  "Scroll to explore": "Kaydırarak keşfet",
  "Drag me": "Sürükle",
  "Sound on": "Ses açık",
  "Sound off": "Ses kapalı",
  "Selected": "Seçili",
  "GitHub profile": "GitHub profilim",
  "Drag to explore": "Sürükleyerek gez",
  "Swipe to explore": "Kaydırarak gez",
  "Featured project": "Öne çıkan proje",
  "Close": "Kapat",
  "Contact": "İletişim",
  "Say hi": "Selam ver",
  "LET’S TALK": "KONUŞALIM",
  "Back to top": "Başa dön",
  "Template by": "Şablon:",
  "Copied": "Kopyalandı",
  "About me": "Hakkımda",
  "Skills": "Yetenekler",
  "Education": "Eğitim",
  "Experience": "Deneyim",
  "Certificates": "Sertifikalar",
  "Volunteering": "Gönüllülük",
  "Certs": "Belge",
  "Work": "İş",
  "Volunteer": "Gönüllü",
  "Hello!": "Merhaba!",
  "My toolkit": "Araçlarım",
  "Studies": "Okul",
  "My journey": "Tecrübem",
  "Training": "Kurslar",
  "In person": "Sahada",
  "Scroll": "Kaydır",
  "Next": "İleri",
  "I learn, build and keep improving.": "Öğreniyor, üretiyor ve gelişmeye devam ediyorum.",
  "I am a computer programming graduate working on full-stack web development, databases and networking. I like research, problem solving and turning what I learn into real projects.": "Bilgisayar programcılığı mezunuyum. Full-stack web geliştirme, veritabanları ve ağ konularında çalışıyorum. Araştırmayı, problem çözmeyi ve öğrendiklerimi gerçek projelere dönüştürmeyi seviyorum.",
  "Full-stack e-commerce": "Full-stack e-ticaret",
  "Data analysis": "Veri analizi",
  "Networking": "Ağ",
  "Linux scripting": "Linux betikleri",
  "Product filtering, shopping cart and a relational database for users, products and orders.": "Ürün filtreleme, alışveriş sepeti ve kullanıcı, ürün, sipariş için ilişkisel veritabanı.",
  "Imported open data into SQL Server and analysed Wi-Fi locations with SQL queries.": "Açık veriyi SQL Server’a aktarıp Wi-Fi noktalarını SQL sorgularıyla analiz ettim.",
  "Separated departments with VLANs and connected them using Router-on-a-Stick.": "Departmanları VLAN’larla ayırıp Router-on-a-Stick ile birbirine bağladım.",
  "Bash scripts that collect hardware logs into a report and encrypt it with AES256.": "Donanım kayıtlarını raporlayan ve AES256 ile şifreleyen Bash betikleri.",
  "Web": "Web",
  "Data": "Veri",
  "Network and systems": "Ağ ve sistem",
  "Programming": "Programlama",
  "Associate Degree · June 2026": "Ön Lisans · Haziran 2026",
  "İstinye University · Computer Technology and Programming": "İstinye Üniversitesi · Bilgisayar Teknolojisi ve Programlama",
  "IT and Technical Service Intern": "Bilgi İşlem ve Teknik Servis Stajyeri",
  "Gaziosmanpaşa Municipality · Aug 2025 · 1 month": "Gaziosmanpaşa Belediyesi · Ağustos 2025 · 1 ay",
  "What I did": "Neler yaptım",
  "Hardware troubleshooting, network device maintenance and user support.": "Donanım arıza giderme, ağ cihazı bakımı ve kullanıcı desteği.",
  "Full-Stack Web Development (London) · Python (Michigan)": "Full-Stack Web Geliştirme (Londra) · Python (Michigan)",
  "Full-Stack certificate": "Full-Stack sertifikası",
  "Python certificate": "Python sertifikası",
  "IT Specialist · Linux A-Z · SQL Database": "Bilişim Uzmanlığı · Linux A-Z · SQL Veritabanı",
  "C Programming Language": "C Programlama Dili",
  "Web Programming (HTML, CSS, JS)": "Web Programlama (HTML, CSS, JS)",
  "Koç University · Coursera": "Koç Üniversitesi · Coursera",
  "Effective Speaking": "Etkili Konuşma",
  "T3 Foundation · Oct 2026 – Present": "T3 Vakfı · Ekim 2026 – Devam ediyor",
  "Deneyap Technology Workshops": "Deneyap Teknoloji Atölyeleri",
  "Workshop Volunteer": "Atölye Gönüllüsü",
  "Mentoring young technology students and helping organise the workshops.": "Genç teknoloji öğrencilerine mentorluk yapıyor, atölyelerin düzenlenmesine yardım ediyorum."
}
const load = (store, key) => { try { return window[store].getItem(key) } catch { return null } }
const save = (store, key, value) => { try { window[store].setItem(key, value) } catch {} }
const asked = new URLSearchParams(location.search).get('lang')
export const lang = ['tr', 'en'].includes(asked) ? asked
  : load('localStorage', 'lang') || (navigator.language.toLowerCase().startsWith('tr') ? 'tr' : 'en')
document.documentElement.lang = lang
export const skipIntro = load('sessionStorage', 'skipIntro') === '1'
save('sessionStorage', 'skipIntro', '0')
export const say = text => (lang === 'tr' && TR[text]) || text
export const translate = value =>
  typeof value === 'string' ? say(value)
    : Array.isArray(value) ? value.map(translate)
      : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translate(item)]))
export function switchLang() {
  const next = lang === 'tr' ? 'en' : 'tr'
  save('localStorage', 'lang', next)
  save('sessionStorage', 'skipIntro', '1')
  const url = new URL(location.href)
  url.searchParams.set('lang', next)
  location.replace(url)
}
