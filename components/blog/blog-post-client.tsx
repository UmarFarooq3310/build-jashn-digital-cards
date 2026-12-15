'use client'

import Link from 'next/link'
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  Share2,
  Sparkles,
  CheckCircle,
  Crown,
  BookOpen,
  HelpCircle,
  ExternalLink,
  Award,
  UserCheck,
} from 'lucide-react'
import { BLOG_POSTS, getLocalizedPost, type BlogPost } from '@/lib/blog/data'
import { useLang } from '@/lib/lang/context'
import { useState } from 'react'
import { AdBanner } from '@/components/ad-banner'
import { Breadcrumbs } from '@/components/breadcrumbs'

const POST_UI_STRINGS: Record<string, Record<string, string>> = {
  backToBlog: {
    en: 'Back to All Guides & Articles',
    ur: 'تمام گائیڈز اور مضامین پر واپس جائیں',
    ar: 'العودة إلى جميع الأدلة والمقالات',
    es: 'Volver a Todas las Guías y Artículos',
    fr: 'Retour à Tous les Guides et Articles',
    hi: 'सभी गाइड और लेखों पर वापस जाएं',
    zh: '返回所有指南与文章',
    pt: 'Voltar a Todos os Guias e Artigos',
    ru: 'Назад ко всем руководствам и статьям',
    de: 'Zurück zu allen Anleitungen & Artikeln',
    ja: 'すべてのガイド＆記事に戻る',
    ko: '모든 가이드 & 아티클로 돌아가기',
    it: 'Torna a Tutte le Guide e gli Articoli',
    tr: 'Tüm Rehberlere ve Makalelere Dön',
    id: 'Kembali ke Semua Panduan & Artikel',
    bn: 'সমস্ত গাইড এবং নিবন্ধে ফিরে যান',
    vi: 'Quay Lại Tất Cả Hướng Dẫn & Bài Viết',
    sw: 'Rudi Kwenye Miongozo na Makala Yote',
  },
  tableOfContents: {
    en: 'Table of Contents',
    ur: 'فہرست عنوانات',
    ar: 'جدول المحتويات',
    es: 'Tabla de Contenidos',
    fr: 'Table des Matières',
    hi: 'सामग्री की तालिका',
    zh: '文章目录',
    pt: 'Índice de Conteúdos',
    ru: 'Содержание',
    de: 'Inhaltsverzeichnis',
    ja: '目次',
    ko: '목차',
    it: 'Indice dei Contenuti',
    tr: 'İçindekiler',
    id: 'Daftar Isi',
    bn: 'সূচিপত্র',
    vi: 'Mục Lục Bài Viết',
    sw: 'Yaliyomo',
  },
  faqTitle: {
    en: 'Frequently Asked Questions',
    ur: 'بار بار پوچھے گئے سوالات (FAQ)',
    ar: 'الأسئلة الشائعة',
    es: 'Preguntas Frecuentes',
    fr: 'Foire Aux Questions',
    hi: 'अक्सर पूछे जाने वाले प्रश्न',
    zh: '常见问题解答',
    pt: 'Perguntas Frequentes',
    ru: 'Часто задаваемые вопросы',
    de: 'Häufig gestellte Fragen',
    ja: 'よくある質問',
    ko: '자주 묻는 질문',
    it: 'Domande Frequenti',
    tr: 'Sıkça Sorulan Sorular',
    id: 'Pertanyaan yang Sering Diajukan',
    bn: 'সাধারণ জিজ্ঞাসা (FAQ)',
    vi: 'Câu Hỏi Thường Gặp',
    sw: 'Maswali Yanayoulizwa Mara Kwa Mara',
  },
  keyTakeaway: {
    en: 'Key Takeaway & Recommendation',
    ur: 'اہم ترین خلاصہ اور تجویز',
    ar: 'الخلاصة والتوصية الرئيسية',
    es: 'Resumen y Recomendación Clave',
    fr: 'Résumé et Recommandation Clé',
    hi: 'मुख्य निष्कर्ष और अनुशंसा',
    zh: '核心总结与建议',
    pt: 'Conclusão e Recomendação Principal',
    ru: 'Главный вывод и рекомендация',
    de: 'Wichtigstes Fazit & Empfehlung',
    ja: '要点とおすすめのポイント',
    ko: '핵심 요약 및 추천',
    it: 'Conclusione e Raccomandazione Chiave',
    tr: 'Önemli Çıkarım ve Tavsiye',
    id: 'Kesimpulan & Rekomendasi Utama',
    bn: 'প্রধান মূল কথা ও পরামর্শ',
    vi: 'Tóm Tắt & Lời Khuyên Chính',
    sw: 'Muhtasari na Mapendekezo Makuu',
  },
  shareArticle: {
    en: 'Share This Article',
    ur: 'یہ آرٹیکل شیئر کریں',
    ar: 'مشاركة هذا المقال',
    es: 'Compartir Este Artículo',
    fr: 'Partager Cet Article',
    hi: 'यह लेख शेयर करें',
    zh: '分享这篇文章',
    pt: 'Partilhar Este Artigo',
    ru: 'Поделиться этой статьей',
    de: 'Diesen Artikel teilen',
    ja: 'この記事をシェアする',
    ko: '이 아티클 공유하기',
    it: 'Condividi Questo Articolo',
    tr: 'Bu Makaleyi Paylaş',
    id: 'Bagikan Artikel Ini',
    bn: 'এই নিবন্ধটি শেয়ার করুন',
    vi: 'Chia Sẻ Bài Viết Này',
    sw: 'Shiriki Makala Hii',
  },
  copyLink: {
    en: 'Copy Article Link',
    ur: 'لینک کاپی کریں',
    ar: 'نسخ رابط المقال',
    es: 'Copiar Enlace',
    fr: 'Copier Le Lien',
    hi: 'लिंक कॉपी करें',
    zh: '复制文章链接',
    pt: 'Copiar Ligação',
    ru: 'Скопировать ссылку',
    de: 'Link kopieren',
    ja: 'リンクをコピー',
    ko: '링크 복사',
    it: 'Copia Link',
    tr: 'Bağlantıyı Kopyala',
    id: 'Salin Tautan',
    bn: 'লিংক কপি করুন',
    vi: 'Sao Chép Đường Dẫn',
    sw: 'Nakili Kiungo',
  },
  copied: {
    en: 'Link Copied!',
    ur: 'لینک کاپی ہو گیا!',
    ar: 'تم نسخ الرابط!',
    es: '¡Enlace Copiado!',
    fr: 'Lien Copié !',
    hi: 'लिंक कॉपी हो गया!',
    zh: '链接已复制！',
    pt: 'Ligação Copiada!',
    ru: 'Ссылка скопирована!',
    de: 'Link kopiert!',
    ja: 'コピーしました！',
    ko: '복사되었습니다!',
    it: 'Link Copiato!',
    tr: 'Bağlantı Kopyalandı!',
    id: 'Tautan Disalin!',
    bn: 'লিংক কপি হয়েছে!',
    vi: 'Đã Sao Chép!',
    sw: 'Imenakiliwa!',
  },
  relatedTitle: {
    en: 'Related Guides & Articles',
    ur: 'مزید متعلقہ گائیڈز اور مضامین',
    ar: 'أدلة ومقالات ذات صلة',
    es: 'Guías y Artículos Relacionados',
    fr: 'Guides et Articles Similaires',
    hi: 'संबंधित गाइड और लेख',
    zh: '相关指南与文章',
    pt: 'Guias e Artigos Relacionados',
    ru: 'Похожие руководства и статьи',
    de: 'Ähnliche Anleitungen & Artikel',
    ja: '関連ガイド＆記事',
    ko: '관련 가이드 & 아티클',
    it: 'Guide e Articoli Correlati',
    tr: 'İlgili Rehberler ve Makaleler',
    id: 'Panduan & Artikel Terkait',
    bn: 'সম্পর্কিত নির্দেশিকা এবং নিবন্ধ',
    vi: 'Hướng Dẫn & Bài Viết Liên Quan',
    sw: 'Miongozo na Makala Yanayohusiana',
  },
  aboutAuthor: {
    en: 'About the Author',
    ur: 'مصنف کے بارے میں',
    ar: 'عن الكاتب',
    es: 'Sobre el Autor',
    fr: 'À Propos de l’Auteur',
    hi: 'लेखक के बारे में',
    zh: '关于作者',
    pt: 'Sobre o Autor',
    ru: 'Об авторе',
    de: 'Über den Autor',
    ja: '著者について',
    ko: '저자 소개',
    it: 'Informazioni sull’Autore',
    tr: 'Yazar Hakkında',
    id: 'Tentang Penulis',
    bn: 'লেখক সম্পর্কে',
    vi: 'Về Tác Giả',
    sw: 'Kuhusu Mwandishi',
  },
  viewAllByAuthor: {
    en: 'View all guides by this author',
    ur: 'اس مصنف کے تمام مضامین دیکھیں',
    ar: 'عرض جميع أدلة الكاتب',
    es: 'Ver todas las guías del autor',
    fr: 'Voir tous les guides de cet auteur',
    hi: 'इस लेखक के सभी गाइड देखें',
    zh: '查看该作者的所有指南',
    pt: 'Ver todos os guias deste autor',
    ru: 'Все руководства автора',
    de: 'Alle Anleitungen dieses Autors',
    ja: 'この著者のすべての記事を見る',
    ko: '이 저자의 모든 가이드 보기',
    it: 'Vedi tutte le guide di questo autore',
    tr: 'Yazarın tüm rehberlerini gör',
    id: 'Lihat semua panduan penulis ini',
    bn: 'এই লেখকের সমস্ত গাইড দেখুন',
    vi: 'Xem tất cả hướng dẫn của tác giả này',
    sw: 'Tazama miongozo yote ya mwandishi huyu',
  },
  blogBreadcrumb: {
    en: 'Blog & Guides',
    ur: 'بلاگ اور گائیڈز',
    ar: 'المدونة والأدلة',
    es: 'Blog y Guías',
    fr: 'Blog & Guides',
    hi: 'ब्लॉग और गाइड',
    zh: '博客与指南',
    pt: 'Blog e Guias',
    ru: 'Блог и руководства',
    de: 'Blog & Ratgeber',
    ja: 'ブログ＆ガイド',
    ko: '블로그 & 가이드',
    it: 'Blog e Guide',
    tr: 'Blog ve Rehberler',
    id: 'Blog & Panduan',
    bn: 'ব্লগ ও গাইড',
    vi: 'Blog & Hướng Dẫn',
    sw: 'Blogu na Miongozo',
  },
  verifiedAuthor: {
    en: 'Verified Author',
    ur: 'تصدیق شدہ مصنف',
    ar: 'كاتب موثق',
    es: 'Autor Verificado',
    fr: 'Auteur Vérifié',
    hi: 'सत्यापित लेखक',
    zh: '认证作者',
    pt: 'Autor Verificado',
    ru: 'Верифицированный автор',
    de: 'Verifizierter Autor',
    ja: '認証済み著者',
    ko: '인증된 작성자',
    it: 'Autore Verificato',
    tr: 'Doğrulanmış Yazar',
    id: 'Penulis Terverifikasi',
    bn: 'যাচাইকৃত লেখক',
    vi: 'Tác Giả Đã Xác Minh',
    sw: 'Mwandishi Aliyethibitishwa',
  },
  published: {
    en: 'Published:',
    ur: 'شائع کردہ:',
    ar: 'تاريخ النشر:',
    es: 'Publicado:',
    fr: 'Publié le :',
    hi: 'प्रकाशित:',
    zh: '发布于：',
    pt: 'Publicado:',
    ru: 'Опубликовано:',
    de: 'Veröffentlicht:',
    ja: '公開日:',
    ko: '발행일:',
    it: 'Pubblicato:',
    tr: 'Yayınlanma:',
    id: 'Diterbitkan:',
    bn: 'প্রকাশিত:',
    vi: 'Đã đăng:',
    sw: 'Ilichapishwa:',
  },
  updated: {
    en: 'Updated:',
    ur: 'آخری ترمیم:',
    ar: 'آخر تحديث:',
    es: 'Actualizado:',
    fr: 'Mis à jour :',
    hi: 'अपडेट किया गया:',
    zh: '更新于：',
    pt: 'Atualizado:',
    ru: 'Обновлено:',
    de: 'Aktualisiert:',
    ja: '更新日:',
    ko: '업데이트일:',
    it: 'Aggiornato:',
    tr: 'Güncellenme:',
    id: 'Diperbarui:',
    bn: 'সর্বশেষ আপডেট:',
    vi: 'Cập nhật:',
    sw: 'Ilisasishwa:',
  },
  minRead: {
    en: 'min read',
    ur: 'منٹ مطالعہ',
    ar: 'دقائق للقراءة',
    es: 'min de lectura',
    fr: 'min de lecture',
    hi: 'मिनट का समय',
    zh: '分钟阅读',
    pt: 'min de leitura',
    ru: 'мин чтения',
    de: 'Min. Lesezeit',
    ja: '分で読める',
    ko: '분 소요',
    it: 'min di lettura',
    tr: 'dk okuma',
    id: 'mnt membaca',
    bn: 'মিনিট পড়া',
    vi: 'phút đọc',
    sw: 'dakika za kusoma',
  },
}

const AUTHOR_BIOS: Record<string, { bio: Record<string, string>; location: string; credentials: Record<string, string>; instagram: string; tiktok: string }> = {
  'Umar Farooq': {
    bio: {
      en: 'Senior Cultural Event & Wedding Stylist at Cardzy. Specializing in Pakistani, Islamic, and South Asian wedding traditions, bilingual invitation etiquette in Urdu & English, and WhatsApp RSVP management.',
      ur: 'کارڈزی میں سینئر ویڈنگ اور ثقافتی ایونٹ اسٹائلسٹ۔ پاکستانی اور اسلامی روایات، اردو و انگلش کارڈز اور واٹس ایپ آر ایس وی پی مینجمنٹ میں ماہر۔',
      ar: 'كبير منسقي حفلات الزفاف والفعاليات الثقافية في كاردزي، متخصص في تقاليد الزفاف الإسلامية وإدارة الحضور عبر واتساب.',
      es: 'Estilista Sénior de Eventos y Bodas en Cardzy, especializado en tradiciones de boda islámicas y gestión de RSVP.',
      fr: 'Styliste Événementiel et Mariage Senior chez Cardzy, expert des traditions de mariage islamiques et du suivi RSVP.',
      hi: 'कार्डज़ी में वरिष्ठ सांस्कृतिक कार्यक्रम व वेडिंग स्टाइलिस्ट, इस्लामिक व एशियाई विवाह परंपराओं और व्हाट्सएप आरएसवीपी के विशेषज्ञ।',
      zh: 'Cardzy 资深文化婚礼策划师，专注伊斯兰与南亚婚礼传统、双语请柬礼仪与 WhatsApp RSVP 智能管理。',
      pt: 'Estilista Sênior de Eventos e Casamentos no Cardzy, especialista em tradições de casamento islâmicas e gestão de RSVP.',
      ru: 'Ведущий стилист свадебных и культурных событий в Cardzy, эксперт по исламским традициям и управлению RSVP в WhatsApp.',
      de: 'Senior-Stylist für Kultur- und Hochzeitsevents bei Cardzy, spezialisiert auf islamische Hochzeitstraditionen und WhatsApp-RSVP.',
      ja: 'Cardzyのシニアウェディング＆カルチャースタイリスト。イスラムの結婚伝統とWhatsAppでのRSVP管理の専門家。',
      ko: 'Cardzy의 시니어 웨딩 & 문화 이벤트 스타일리스트. 이슬람 결혼 전통과 WhatsApp RSVP 관리 전문가.',
      it: 'Senior Stylist di Eventi Culturali e Matrimoni presso Cardzy, specializzato in tradizioni nuziali islamiche e gestione RSVP su WhatsApp.',
      tr: 'Cardzy Kıdemli Kültür ve Düğün Stilisti. İslami düğün gelenekleri ve WhatsApp LCV yönetimi uzmanı.',
      id: 'Penata Gaya Acara & Pernikahan Senior di Cardzy, berspesialisasi dalam tradisi pernikahan Islam dan manajemen RSVP WhatsApp.',
      bn: 'কার্ডজিতে সিনিয়র ওয়েডিং ও কালচারাল ইভেন্ট স্টাইলিস্ট, ইসলামিক বিয়ের ঐতিহ্য ও হোয়াটসঅ্যাপ আরএসভিপির বিশেষজ্ঞ।',
      vi: 'Chuyên gia phong cách sự kiện văn hóa và đám cưới cấp cao tại Cardzy, chuyên về nghi thức cưới truyền thống và quản lý RSVP WhatsApp.',
      sw: 'Mbunifu Mwandamizi wa Harusi na Matukio ya Kitamaduni katika Cardzy, mtaalamu wa mila za harusi za Kiislamu na usimamizi wa RSVP WhatsApp.'
    },
    location: 'Islamabad / Rawalpindi, Pakistan',
    credentials: {
      en: 'Lead Wedding & Cultural Stylist',
      ur: 'چیف ویڈنگ و کلچرل اسٹائلسٹ',
      ar: 'كبير منسقي حفلات الزفاف والتقاليد',
      es: 'Estilista Principal de Bodas y Eventos',
      fr: 'Styliste Principal Mariages & Culture',
      hi: 'प्रमुख वेडिंग व सांस्कृतिक स्टाइलिस्ट',
      zh: '首席婚礼与文化造型专家',
      pt: 'Estilista Principal de Casamentos e Cultura',
      ru: 'Главный свадебный и культурный стилист',
      de: 'Leitender Hochzeits- & Kulturstylist',
      ja: '主任ウェディング＆カルチャースタイリスト',
      ko: '수석 웨딩 & 문화 스타일리스트',
      it: 'Capo Stylist Matrimoni e Cultura',
      tr: 'Baş Düğün ve Kültür Stilisti',
      id: 'Kepala Penata Pernikahan & Budaya',
      bn: 'প্রধান বিবাহ ও সাংস্কৃতিক স্টাইলিস্ট',
      vi: 'Chuyên Gia Phong Cách Cưới & Văn Hóa Trưởng',
      sw: 'Mbunifu Mkuu wa Harusi na Utamaduni'
    },
    instagram: 'https://www.instagram.com/cardzyonline/',
    tiktok: 'https://www.tiktok.com/@cardzyonline',
  },
  Kainat: {
    bio: {
      en: 'Tech & Product Strategist at Cardzy. Leading research on modern digital business cards, executive vCard protocols, and cost-effective digital invitation solutions for global professionals and businesses.',
      ur: 'کارڈزی میں ٹیک اور پروڈکٹ اسٹریٹجسٹ۔ اسمارٹ ڈیجیٹل وزٹنگ کارڈز، ایگزیکٹو vCard اور جدید کارپوریٹ سلوشنز کے ریسرچ لیڈ۔',
      ar: 'خبيرة استراتيجيات التكنولوجيا والمنتجات في كاردزي، تقود أبحاث بطاقات الأعمال الرقمية الذكية vCard للشركات والمحترفين.',
      es: 'Estratega de Producto y Tecnología en Cardzy, liderando investigaciones sobre tarjetas de visita digitales y vCards inteligentes.',
      fr: 'Stratège Produit et Technologie chez Cardzy, responsable des solutions de cartes de visite digitales et vCards pour professionnels.',
      hi: 'कार्डज़ी में टेक व प्रोडक्ट रणनीतिकार, डिजिटल बिजनेस कार्ड और स्मार्ट वी-कार्ड नवाचारों की प्रमुख शोधकर्ता।',
      zh: 'Cardzy 技术与产品战略专家，主导智能 NFC 电子名片、高管 vCard 协议及数字化商务方案研发。',
      pt: 'Estrategista de Tecnologia e Produto no Cardzy, liderando pesquisas sobre cartões de visita digitais e protocolos vCard.',
      ru: 'Стратег по технологиям и продуктам в Cardzy, ведущий исследования цифровых визиток и протоколов vCard для бизнеса.',
      de: 'Tech- & Produktstrategin bei Cardzy, leitend in der Forschung zu digitalen Visitenkarten und vCard-Lösungen.',
      ja: 'Cardzyの技術・製品ストラテジスト。デジタル名刺、エグゼクティブvCardプロトコルの研究をリード。',
      ko: 'Cardzy의 테크 & 프로덕트 전략가. 디지털 명함, 비즈니스 vCard 프로토콜 및 솔루션 연구 총괄.',
      it: 'Stratega di Tecnologia e Prodotto presso Cardzy, alla guida della ricerca su biglietti da visita digitali e protocolli vCard.',
      tr: 'Cardzy Teknoloji ve Ürün Stratejisti. Dijital kartvizitler ve kurumsal vCard protokolleri üzerine araştırmalar yürütmektedir.',
      id: 'Ahli Strategi Teknologi & Produk di Cardzy, memimpin riset kartu nama digital cerdas dan protokol vCard korporat.',
      bn: 'কার্ডজিতে টেক ও প্রোডাক্ট স্ট্র্যাটেজিস্ট, স্মার্ট ডিজিটাল ভিজিটিং কার্ড ও এক্সিকিউটিভ ভিকার্ড প্রটোকলের প্রধান গবেষক।',
      vi: 'Chuyên gia chiến lược công nghệ & sản phẩm tại Cardzy, phụ trách nghiên cứu danh thiếp kỹ thuật số và giải pháp vCard doanh nghiệp.',
      sw: 'Mtaalamu wa Teknolojia na Mikakati ya Bidhaa katika Cardzy, anayeongoza utafiti wa kadi za biashara za kidijitali na itifaki za vCard.'
    },
    location: 'Lahore / Islamabad, Pakistan',
    credentials: {
      en: 'Lead Product & Tech Strategist',
      ur: 'چیف پروڈکٹ و ٹیک اسٹریٹجسٹ',
      ar: 'كبير خبراء التكنولوجيا والمنتجات',
      es: 'Estratega Líder de Producto y Tecnología',
      fr: 'Stratège Principal Produit & Tech',
      hi: 'प्रमुख प्रोडक्ट व टेक रणनीतिकार',
      zh: '首席产品与技术战略专家',
      pt: 'Estrategista Principal de Produto e Tecnologia',
      ru: 'Главный продуктовый и технический стратег',
      de: 'Leitende Produkt- & Tech-Strategin',
      ja: '主任プロダクト＆テクノロジーストラテジスト',
      ko: '수석 프로덕트 & 테크 전략가',
      it: 'Capo Stratega di Prodotto e Tecnologia',
      tr: 'Baş Ürün ve Teknoloji Stratejisti',
      id: 'Kepala Strategi Produk & Teknologi',
      bn: 'প্রধান প্রোডাক্ট ও টেক স্ট্র্যাটেজিস্ট',
      vi: 'Chuyên Gia Chiến Lược Sản Phẩm & Công Nghệ Trưởng',
      sw: 'Mkuu wa Mikakati ya Bidhaa na Teknolojia'
    },
    instagram: 'https://www.instagram.com/cardzyonline/',
    tiktok: 'https://www.tiktok.com/@cardzyonline',
  },
  Hasnain: {
    bio: {
      en: 'Global Creative & Cultural Events Editor at Cardzy. Crafting guides on 3D animated holiday e-cards, birthday party invitations, and digital sharing etiquette across 18 languages.',
      ur: 'کارڈزی کے عالمی تخلیقی ایڈیٹر۔ 3D اینیمیٹڈ کارڈز، سالگرہ کے دعوت نامے اور 18 زبانوں میں ڈیجیٹل شیئرنگ گائیڈز کے مصنف۔',
      ar: 'محرر الفعاليات الإبداعية العالمية في كاردزي، كاتب أدلة بطاقات التهنئة ثلاثية الأبعاد وأعياد الميلاد عبر 18 لغة.',
      es: 'Editor Creativo Global en Cardzy, redactor de guías de tarjetas electrónicas 3D animadas e invitaciones de cumpleaños en 18 idiomas.',
      fr: 'Rédacteur Créatif Global chez Cardzy, auteur de guides sur les cartes de vœux animées 3D et les invitations d\'anniversaire en 18 langues.',
      hi: 'कार्डज़ी में वैश्विक रचनात्मक संपादक, 3D एनिमेटेड उत्सव ई-कार्ड और जन्मदिन आमंत्रणों पर 18 भाषाओं में मार्गदर्शक।',
      zh: 'Cardzy 全球创意活动主编，倾力撰写 3D 动态节日电子贺卡、生日请柬及覆盖 18 种语言的分享礼仪指南。',
      pt: 'Editor Criativo Global no Cardzy, elaborando guias de cartões 3D animados e convites de aniversário em 18 idiomas.',
      ru: 'Главный креативный редактор Cardzy, автор руководств по 3D-анимированным открыткам и приглашениям на 18 языках.',
      de: 'Globaler Kreativ-Editor bei Cardzy, Verfasser von Leitfäden zu 3D-animierten E-Cards und Geburtstagseinladungen in 18 Sprachen.',
      ja: 'Cardzyのグローバルクリエイティブエディター。3Dアニメーションカードや誕生日招待状のガイドを18言語で執筆。',
      ko: 'Cardzy의 글로벌 크리에이티브 에디터. 18개 언어로 제공되는 3D 애니메이션 축하 카드 및 생일 초대장 가이드 집필.',
      it: 'Editor Creativo Globale presso Cardzy, autore di guide per e-card animate 3D e inviti di compleanno in 18 lingue.',
      tr: 'Cardzy Küresel Yaratıcı Editörü. 18 dilde 3D animasyonlu tebrik kartları ve doğum günü davetiyeleri rehberleri hazırlamaktadır.',
      id: 'Editor Kreatif Global di Cardzy, menyusun panduan kartu ucapan animasi 3D dan undangan ulang tahun dalam 18 bahasa.',
      bn: 'কার্ডজিতে গ্লোবাল ক্রিয়েটিভ এডিটর, ১৮টি ভাষায় ৩ডি অ্যানিমেটেড ই-কার্ড ও জন্মদিনের আমন্ত্রণ নির্দেশিকার রচয়িতা।',
      vi: 'Biên tập viên sáng tạo toàn cầu tại Cardzy, tác giả của các bài viết hướng dẫn thiệp 3D và thiệp mời sinh nhật trên 18 ngôn ngữ.',
      sw: 'Mhariri wa Ubunifu wa Kimataifa katika Cardzy, mtunzi wa miongozo ya kadi za 3D na mialiko ya siku ya kuzaliwa katika lugha 18.'
    },
    location: 'Karachi / Islamabad, Pakistan',
    credentials: {
      en: 'Global Events & Culture Editor',
      ur: 'چیف ایڈیٹر گلوبل ایونٹس',
      ar: 'محرر الفعاليات والثقافة العالمية',
      es: 'Editor Global de Eventos y Cultura',
      fr: 'Rédacteur Principal Événements & Culture',
      hi: 'वैश्विक कार्यक्रम व संस्कृति संपादक',
      zh: '全球活动与文化主编',
      pt: 'Editor Global de Eventos e Cultura',
      ru: 'Редактор международных событий и культуры',
      de: 'Editor für globale Events & Kultur',
      ja: 'グローバルイベント＆カルチャーエディター',
      ko: '글로벌 이벤트 & 컬처 에디터',
      it: 'Editor Globale di Eventi e Cultura',
      tr: 'Küresel Etkinlikler ve Kültür Editörü',
      id: 'Editor Acara & Budaya Global',
      bn: 'আন্তর্জাতিক ইভেন্ট ও সংস্কৃতি সম্পাদক',
      vi: 'Biên Tập Viên Văn Hóa & Sự Kiện Toàn Cầu',
      sw: 'Mhariri wa Matukio na Utamaduni wa Kimataifa'
    },
    instagram: 'https://www.instagram.com/cardzyonline/',
    tiktok: 'https://www.tiktok.com/@cardzyonline',
  },
}

// ─── Contextual CTA config ─────────────────────────────────────────────────
type BlogCategory = 'Wedding & Nikkah' | 'Eid & Holidays' | 'Business & vCards' | 'Event Planning'

const CATEGORY_CTA: Record<BlogCategory, {
  href: string
  label: Record<string, string>
  desc: Record<string, string>
  emoji: string
}> = {
  'Wedding & Nikkah': {
    href: '/create-invitation',
    label: {
      en: 'Create Your Wedding Invitation',
      ur: 'اپنی شادی کا دعوت نامہ بنائیں',
      ar: 'أنشئ دعوة زفافك الآن',
      es: 'Crea tu Invitación de Boda',
      fr: 'Créez votre Invitation de Mariage',
      hi: 'अपना वेडिंग इनविटेशन बनाएं',
      zh: '制作专属婚礼请柬',
      pt: 'Crie seu Convite de Casamento',
      ru: 'Создайте свадебное приглашение',
      de: 'Erstellen Sie Ihre Hochzeitseinladung',
      ja: '結婚式の招待状を作成する',
      ko: '청첩장 만들기',
      it: 'Crea il Tuo Invito di Nozze',
      tr: 'Düğün Davetiyenizi Oluşturun',
      id: 'Buat Undangan Pernikahan Anda',
      bn: 'আপনার বিয়ের আমন্ত্রণ তৈরি করুন',
      vi: 'Tạo Thiệp Mời Đám Cưới Của Bạn',
      sw: 'Unda Mwaliko Wako wa Harusi'
    },
    desc: {
      en: 'Design a stunning digital Nikkah or Walima invite with WhatsApp RSVP in minutes.',
      ur: 'واٹس ایپ آر ایس وی پی کے ساتھ نکاح یا ولیمہ کا دلکش ڈیجیٹل کارڈ منٹوں میں بنائیں۔',
      ar: 'صمم دعوة رقمية مذهلة لعقد القران أو حفل الزفاف مع تأكيد الحضور عبر واتساب في دقائق.',
      es: 'Diseña una invitación digital para Nikkah o Walima con RSVP por WhatsApp en minutos.',
      fr: 'Concevez une splendide invitation numérique avec RSVP WhatsApp en quelques minutes.',
      hi: 'व्हाट्सएप आरएसवीपी के साथ शानदार डिजिटल निकाह या वलीमा इनविटेशन मिनटों में तैयार करें।',
      zh: '几分钟内打造支持 WhatsApp RSVP 实时回执的唯美数字婚礼请柬。',
      pt: 'Crie um convite digital incrível com confirmação de presença via WhatsApp em minutos.',
      ru: 'Создайте великолепное цифровое приглашение с RSVP в WhatsApp за считанные минуты.',
      de: 'Gestalten Sie eine atemberaubende digitale Einladung mit WhatsApp-RSVP in wenigen Minuten.',
      ja: 'WhatsApp RSVP対応の美しいデジタル結婚式招待状を数分で作成。',
      ko: 'WhatsApp RSVP 기능이 탑재된 감각적인 디지털 청첩장을 몇 분 만에 완성하세요.',
      it: 'Crea uno splendido invito digitale con RSVP su WhatsApp in pochi minuti.',
      tr: 'WhatsApp LCV özellikli göz alıcı dijital düğün davetiyenizi dakikalar içinde hazırlayın.',
      id: 'Rancang undangan digital memukau dengan RSVP WhatsApp dalam hitungan menit.',
      bn: 'হোয়াটসঅ্যাপ আরএসভিপিসহ চমৎকার ডিজিটাল বিয়ের কার্ড কয়েক মিনিটে তৈরি করুন।',
      vi: 'Thiết kế thiệp cưới kỹ thuật số tuyệt đẹp kèm RSVP WhatsApp chỉ trong vài phút.',
      sw: 'Tengeneza mwaliko maridadi wa harusi wenye RSVP ya WhatsApp kwa dakika chache.'
    },
    emoji: '💍',
  },
  'Eid & Holidays': {
    href: '/create-wish',
    label: {
      en: 'Send a Free Eid Wish Card',
      ur: 'مفت عید مبارک کارڈ بھیجیں',
      ar: 'أرسل بطاقة تهنئة بالعيد مجاناً',
      es: 'Envía una Tarjeta de Eid Gratis',
      fr: 'Envoyez une Carte de l’Aïd Gratuite',
      hi: 'मुफ़्त ईद मुबारक कार्ड भेजें',
      zh: '免费发送开斋节祝福卡',
      pt: 'Envie um Cartão de Eid Grátis',
      ru: 'Отправьте бесплатную открытку на Ид',
      de: 'Kostenlose Eid-Glückwunschkarte senden',
      ja: '無料のイードお祝いカードを贈る',
      ko: '무료 이드 축하 카드 보내기',
      it: 'Invia un Biglietto di Auguri per l’Eid Gratis',
      tr: 'Ücretsiz Bayram Tebrik Kartı Gönderin',
      id: 'Kirim Kartu Ucapan Idul Fitri Gratis',
      bn: 'বিনামূল্যে ঈদ মোবারক কার্ড পাঠান',
      vi: 'Gửi Thiệp Chúc Mừng Lễ Eid Miễn Phí',
      sw: 'Tuma Kadi ya Bure ya Heri za Eid'
    },
    desc: {
      en: 'Create animated Eid, Ramadan, and holiday wish cards with your photo — free.',
      ur: 'اپنی تصویر کے ساتھ متحرک عید، رمضان اور تہواروں کے مبارکبادی کارڈز مفت بنائیں۔',
      ar: 'أنشئ بطاقات تهنئة متحركة لعيد الفطر والأضحى ورمضان مع صورتك مجاناً.',
      es: 'Crea tarjetas animadas de Eid y Ramadán con tu foto de forma gratuita.',
      fr: 'Créez des cartes animées pour l’Aïd et le Ramadan avec votre photo, gratuitement.',
      hi: 'अपनी फोटो के साथ एनिमेटेड ईद और त्योहारों के बधाई कार्ड मुफ्त में बनाएं।',
      zh: '免费制作包含个人照片的开斋节与节日动效祝福贺卡。',
      pt: 'Crie cartões animados de Eid e datas festivas com sua foto gratuitamente.',
      ru: 'Создавайте анимированные открытки на Ид и Рамадан со своим фото бесплатно.',
      de: 'Erstellen Sie animierte Eid- und Festtags-Karten mit Ihrem Foto – kostenlos.',
      ja: '写真入りの動くイードやラマダンのお祝いカードを無料で作成。',
      ko: '나만의 사진을 넣은 애니메이션 이드 & 명절 카드를 무료로 만들어보세요.',
      it: 'Crea gratuitamente cartoline animate per l’Eid e il Ramadan con la tua foto.',
      tr: 'Fotoğrafınızla birlikte animasyonlu Bayram tebrik kartlarını ücretsiz oluşturun.',
      id: 'Buat kartu ucapan Idul Fitri dan Ramadan beranimasi dengan foto Anda — gratis.',
      bn: 'আপনার ছবি দিয়ে অ্যানিমেটেড ঈদ ও উৎসবের শুভেচ্ছা কার্ড বিনামূল্যে তৈরি করুন।',
      vi: 'Tạo thiệp chuyển động cho lễ Eid và ngày lễ kèm ảnh của bạn hoàn toàn miễn phí.',
      sw: 'Tengeneza kadi zenye uhuishaji za Eid na likizo ukiwa na picha yako — bure.'
    },
    emoji: '🌙',
  },
  'Business & vCards': {
    href: '/create-visiting-card',
    label: {
      en: 'Create Your Smart Digital Business Card',
      ur: 'اپنا ڈیجیٹل وزٹنگ کارڈ بنائیں',
      ar: 'أنشئ بطاقة أعمالك الرقمية الذكية',
      es: 'Crea tu Tarjeta de Presentación Digital',
      fr: 'Créez votre Carte de Visite Digitale',
      hi: 'अपना स्मार्ट डिजिटल बिजनेस कार्ड बनाएं',
      zh: '制作专属智能数字名片',
      pt: 'Crie seu Cartão de Visita Digital Inteligente',
      ru: 'Создайте умную цифровую визитку',
      de: 'Erstellen Sie Ihre smarte digitale Visitenkarte',
      ja: 'スマートデジタル名刺を作成する',
      ko: '스마트 디지털 비즈니스 명함 만들기',
      it: 'Crea il Tuo Biglietto da Visita Digitale Smart',
      tr: 'Akıllı Dijital Kartvizitinizi Oluşturun',
      id: 'Buat Kartu Bisnis Digital Pintar Anda',
      bn: 'আপনার স্মার্ট ডিজিটাল ভিজিটিং কার্ড তৈরি করুন',
      vi: 'Tạo Danh Thiếp Kỹ Thuật Số Thông Minh Của Bạn',
      sw: 'Unda Kadi Yako Mahiri ya Biashara ya Kidijitali'
    },
    desc: {
      en: 'Generate a shareable vCard with QR code, NFC link, and all your contact details.',
      ur: 'کیو آر کوڈ، این ایف سی اور تمام رابطوں کے ساتھ شیئر کے قابل vCard بنائیں۔',
      ar: 'أنشئ بطاقة vCard قابلة للمشاركة مع رمز QR ورابط NFC وجميع تفاصيل الاتصال بك.',
      es: 'Genera una vCard con código QR, enlace NFC y todos tus datos de contacto.',
      fr: 'Générez une vCard partageable avec code QR, lien NFC et toutes vos coordonnées.',
      hi: 'क्यूआर कोड, एनएफसी लिंक और पूरी संपर्क जानकारी के साथ साझा करने योग्य vCard बनाएं।',
      zh: '生成集二维码、NFC 链接及全套联系方式于一体的高效电子名片。',
      pt: 'Gere um vCard compartilhável com QR code, link NFC e todos os seus contatos.',
      ru: 'Создайте цифровую vCard с QR-кодом, NFC и полными контактными данными.',
      de: 'Generieren Sie eine teilbare vCard mit QR-Code, NFC-Link und Kontaktdaten.',
      ja: 'QRコード、NFCリンク、連絡先情報を網羅した共有用vCardを生成。',
      ko: 'QR 코드, NFC 링크, 연락처 정보를 담은 공유형 vCard를 생성하세요.',
      it: 'Genera una vCard condivisibile con codice QR, link NFC e tutti i tuoi recapiti.',
      tr: 'QR kod, NFC bağlantısı ve tüm iletişim bilgilerinizi içeren paylaşılabilir bir vCard oluşturun.',
      id: 'Hasilkan vCard dengan kode QR, tautan NFC, dan seluruh detail kontak Anda.',
      bn: 'কিউআর কোড, এনএফসি লিংক এবং সমস্ত যোগাযোগ বিবরণীসহ শেয়ারযোগ্য vCard তৈরি করুন।',
      vi: 'Tạo vCard có thể chia sẻ với mã QR, liên kết NFC và đầy đủ thông tin liên hệ.',
      sw: 'Tengeneza vCard inayoweza kushirikiwa yenye msimbo wa QR, kiungo cha NFC na anwani zako zote.'
    },
    emoji: '💼',
  },
  'Event Planning': {
    href: '/create-magic-link',
    label: {
      en: 'Create a Magic Link Card',
      ur: 'میجک لنک کارڈ بنائیں',
      ar: 'أنشئ بطاقة رابط سحري',
      es: 'Crea una Tarjeta con Enlace Mágico',
      fr: 'Créez une Carte à Lien Magique',
      hi: 'मैजिक लिंक कार्ड बनाएं',
      zh: '制作魔法链接互动贺卡',
      pt: 'Crie um Cartão com Link Mágico',
      ru: 'Создайте открытку с волшебной ссылкой',
      de: 'Erstellen Sie eine Magic-Link-Karte',
      ja: 'マジックリンクカードを作成する',
      ko: '매직 링크 카드 만들기',
      it: 'Crea un Biglietto con Link Magico',
      tr: 'Sihirli Bağlantılı Kart Oluşturun',
      id: 'Buat Kartu Tautan Ajaib',
      bn: 'ম্যাজিক লিঙ্ক কার্ড তৈরি করুন',
      vi: 'Tạo Thiệp Liên Kết Kỳ Diệu',
      sw: 'Unda Kadi ya Kiungo cha Kichawi'
    },
    desc: {
      en: 'Share your event with a real-time view tracker and live RSVP — all in one link.',
      ur: 'ریئل ٹائم ویو ٹریکر اور لائیو آر ایس وی پی کے ساتھ اپنی تقریب کا کارڈ شیئر کریں۔',
      ar: 'شارك مناسبتك مع تتبع المشاهدات في الوقت الفعلي والردود المباشرة في رابط واحد.',
      es: 'Comparte tu evento con seguimiento en tiempo real y confirmación en vivo.',
      fr: 'Partagez votre événement avec suivi des vues en temps réel et RSVP direct.',
      hi: 'रियल-टाइम व्यू ट्रैकर और लाइव आरएसवीपी के साथ अपने कार्यक्रम का कार्ड शेयर करें।',
      zh: '通过单一链接集成实时拆卡查看追踪与活动来宾 RSVP 回执。',
      pt: 'Compartilhe seu evento com rastreamento em tempo real e confirmação em um só link.',
      ru: 'Отправьте карточку события с отслеживанием просмотров и живым RSVP в одной ссылке.',
      de: 'Teilen Sie Ihr Event mit Live-View-Tracking und RSVP – alles in einem Link.',
      ja: 'リアルタイムの閲覧追跡と出欠確認（RSVP）を一つのリンクで実現。',
      ko: '실시간 개봉 확인과 라이브 RSVP가 결합된 특별한 링크를 공유하세요.',
      it: 'Condividi il tuo evento con monitoraggio in tempo reale e RSVP in un solo link.',
      tr: 'Tek bir bağlantıda canlı görüntüleme takibi ve anlık LCV ile etkinliğinizi paylaşın.',
      id: 'Bagikan acara Anda dengan pelacak penayangan langsung dan RSVP dalam satu tautan.',
      bn: 'রিয়েল-টাইম ভিউ ট্র্যাকার এবং লাইভ আরএসভিপিসহ আপনার অনুষ্ঠানের কার্ড শেয়ার করুন।',
      vi: 'Chia sẻ sự kiện của bạn với tính năng theo dõi lượt xem và RSVP trực tiếp.',
      sw: 'Shiriki tukio lako ukiwa na ufuatiliaji wa kutazamwa na RSVP katika kiungo kimoja.'
    },
    emoji: '✨',
  },
}

const TRY_FREE_TEXT: Record<string, string> = {
  en: 'Try Free',
  ur: 'مفت آزمائیں',
  ar: 'جرب مجاناً',
  es: 'Probar Gratis',
  fr: 'Essai Gratuit',
  hi: 'मुफ़्त आज़माएं',
  zh: '免费体验',
  pt: 'Testar Grátis',
  ru: 'Попробовать бесплатно',
  de: 'Kostenlos testen',
  ja: '無料で試す',
  ko: '무료 체험',
  it: 'Prova Gratis',
  tr: 'Ücretsiz Dene',
  id: 'Coba Gratis',
  bn: 'বিনামূল্যে ব্যবহার করুন',
  vi: 'Thử Miễn Phí',
  sw: 'Jaribu Bure',
}

function CtaBanner({ category, lang }: { category: BlogCategory; lang: string }) {
  const cta = CATEGORY_CTA[category] || CATEGORY_CTA['Event Planning']
  const label = cta.label[lang] || cta.label['en']
  const desc = cta.desc[lang] || cta.desc['en']
  const tryFree = TRY_FREE_TEXT[lang] || TRY_FREE_TEXT['en']
  return (
    <Link
      href={cta.href}
      className="group flex items-center justify-between gap-4 p-5 rounded-2xl border border-[#D4AF37]/50 bg-gradient-to-r from-[#D4AF37]/10 via-[#D4AF37]/5 to-transparent hover:border-[#D4AF37] hover:from-[#D4AF37]/20 transition-all shadow-lg"
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className="text-2xl shrink-0">{cta.emoji}</span>
        <div className="min-w-0">
          <p className="text-sm font-extrabold text-[#D4AF37] leading-snug">{label}</p>
          <p className="text-xs text-zinc-400 mt-0.5 line-clamp-1">{desc}</p>
        </div>
      </div>
      <span className="shrink-0 inline-flex items-center gap-1 text-xs font-black text-slate-950 bg-[#D4AF37] px-3 py-1.5 rounded-xl group-hover:bg-amber-400 transition-colors whitespace-nowrap">
        {tryFree} <ArrowLeft className="w-3 h-3 rotate-180" />
      </span>
    </Link>
  )
}

function renderTextWithLinks(text: string) {
  if (!text) return null
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g
  const parts = []
  let lastIndex = 0
  let match

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index))
    }
    const label = match[1]
    const href = match[2]
    const isExternal = href.startsWith('http://') || href.startsWith('https://')

    if (isExternal) {
      parts.push(
        <a
          key={`${href}-${match.index}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#D4AF37] hover:underline font-semibold underline-offset-2 inline-flex items-center gap-0.5"
        >
          <span>{label}</span>
          <ExternalLink className="w-3 h-3 opacity-70" />
        </a>
      )
    } else {
      parts.push(
        <Link
          key={`${href}-${match.index}`}
          href={href}
          className="text-[#D4AF37] hover:underline font-semibold underline-offset-2"
        >
          {label}
        </Link>
      )
    }
    lastIndex = regex.lastIndex
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex))
  }

  return parts.length > 0 ? parts : text
}

export function BlogPostClient({ initialPost }: { initialPost: BlogPost }) {
  const { lang } = useLang()
  const [copied, setCopied] = useState(false)

  const post = getLocalizedPost(initialPost, lang)

  // Rotate from current post index so every post receives balanced related-post links
  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === initialPost.slug)
  const rotatedPosts =
    currentIndex >= 0
      ? [...BLOG_POSTS.slice(currentIndex + 1), ...BLOG_POSTS.slice(0, currentIndex)]
      : BLOG_POSTS.filter((p) => p.slug !== post.slug)
  const sameCat = rotatedPosts.filter((p) => p.category === initialPost.category)
  const diffCat = rotatedPosts.filter((p) => p.category !== initialPost.category)
  const relatedPosts = [...sameCat, ...diffCat]
    .slice(0, 3)
    .map((p) => getLocalizedPost(p, lang))

  const authorSlug = post.author.name.toLowerCase().replace(/\s+/g, '-')
  const rawAuthorInfo = AUTHOR_BIOS[post.author.name] || AUTHOR_BIOS['Umar Farooq']
  const authorBio = rawAuthorInfo.bio[lang] || rawAuthorInfo.bio.en || Object.values(rawAuthorInfo.bio)[0]
  const authorCreds = rawAuthorInfo.credentials[lang] || rawAuthorInfo.credentials.en || Object.values(rawAuthorInfo.credentials)[0]

  const tUI = (key: string) => {
    return POST_UI_STRINGS[key]?.[lang] || POST_UI_STRINGS[key]?.en || key
  }

  const formatReadTime = (rt: string) => {
    const digits = rt.replace(/\D/g, '') || '5'
    return `${digits} ${tUI('minRead')}`
  }

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    }
  }

  const isRtl = lang === 'ur' || lang === 'ar'

  return (
    <div className={`min-h-screen bg-[#07080c] text-white pb-24 selection:bg-[#D4AF37] selection:text-slate-950 ${isRtl ? 'font-urdu' : ''}`}>
      {/* Post Header Banner */}
      <div className="relative py-8 md:py-12 border-b border-[#D4AF37]/20 bg-[radial-gradient(50%_50%_at_50%_20%,rgba(212,175,55,0.15),transparent_70%)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-5">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-extrabold text-[#D4AF37] hover:underline"
          >
            <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
            <span>{tUI('backToBlog')}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#D4AF37] text-slate-950 font-black uppercase text-[10px]">
              {post.category}
            </span>
            <span className="text-zinc-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
              {formatReadTime(post.readTime)}
            </span>
            <span className="text-zinc-400 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
              {tUI('published')} {post.publishedAt}
            </span>
            {post.updatedAt && post.updatedAt !== post.publishedAt && (
              <span className="text-emerald-400/90 flex items-center gap-1 font-medium">
                • {tUI('updated')} {post.updatedAt}
              </span>
            )}
          </div>

          <h1
            className={`font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight ${
              isRtl ? 'dir-rtl font-serif' : ''
            }`}
          >
            {post.seoTitle || post.title}
          </h1>

          <p className={`text-base sm:text-lg text-zinc-300 leading-relaxed ${isRtl ? 'dir-rtl' : ''}`}>
            {post.subtitle}
          </p>

          {/* Author Profile Top Header Byline */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/authors/${authorSlug}`}
              className="flex items-center gap-3 group/author"
              title={`View author profile: ${post.author.name}`}
            >
              <div className="size-11 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] font-black text-base group-hover/author:border-[#D4AF37] transition-all shadow-md overflow-hidden shrink-0">
                <img
                  src={post.author.avatar || `/authors/${authorSlug}.svg`}
                  alt={post.author.name}
                  width={44}
                  height={44}
                  className="size-full object-cover"
                />
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-1.5 group-hover/author:text-[#D4AF37] transition-colors">
                  <span>{post.author.name}</span>
                  <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-1.5 py-0.2 rounded-sm">
                    {tUI('verifiedAuthor')}
                  </span>
                </div>
                <div className="text-xs text-zinc-400">{post.author.role}</div>
              </div>
            </Link>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-all active:scale-95"
            >
              <Share2 className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{copied ? tUI('copied') : tUI('copyLink')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Featured Image Banner */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl aspect-[16/9] bg-slate-900">
          <img
            src={post.featuredImage}
            alt={`${post.title} — Cardzy Featured Master Guide Header`}
            width={1200}
            height={630}
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Post Content Layout */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Table of Contents Sticky Sidebar */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 h-fit">
          <div className="rounded-3xl border border-[#D4AF37]/30 bg-[#0a0a0c]/90 p-5 backdrop-blur-xl shadow-lg space-y-4">
            <div className="flex items-center gap-2 text-xs font-black uppercase text-[#D4AF37] tracking-wider border-b border-white/10 pb-3">
              <BookOpen className="w-4 h-4 text-[#D4AF37]" />
              <span>{tUI('tableOfContents')}</span>
            </div>
            <nav className="space-y-2 text-xs">
              {post.content.sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block text-zinc-300 hover:text-[#D4AF37] transition-colors py-1 leading-snug truncate"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Article Body */}
        <article className={`lg:col-span-8 space-y-8 text-zinc-200 leading-relaxed text-base ${isRtl ? 'dir-rtl' : ''}`}>
          {/* Intro Paragraph */}
          <div className="p-6 sm:p-7 rounded-3xl border border-[#D4AF37]/30 bg-[#D4AF37]/5 backdrop-blur-md text-base sm:text-lg leading-relaxed text-zinc-100 font-medium">
            {renderTextWithLinks(post.content.intro)}
          </div>

          {/* Contextual CTA — links to the relevant core page */}
          <CtaBanner category={initialPost.category} lang={lang} />

          {/* Sections */}
          {post.content.sections.map((section) => (
            <section key={section.id} id={section.id} className="space-y-4 pt-6 border-t border-white/10 scroll-mt-24">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-tight flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <span>{section.title}</span>
              </h3>

              <p className="text-[15px] sm:text-base leading-relaxed text-zinc-200">{renderTextWithLinks(section.body)}</p>

              {section.bulletPoints && section.bulletPoints.length > 0 && (
                <ul className="space-y-3 pt-2">
                  {section.bulletPoints.map((bp, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-zinc-200">
                      <span className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 shrink-0" />
                      <span>{renderTextWithLinks(bp)}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.highlight && (
                <div className="p-4 sm:p-5 rounded-2xl border border-[#D4AF37]/40 bg-[#0a0a0c] text-sm font-semibold text-[#D4AF37] shadow-inner">
                  💡 {renderTextWithLinks(section.highlight)}
                </div>
              )}
            </section>
          ))}

          {/* Ad Banner placement */}
          <AdBanner format="display" className="my-8 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8" />

          {/* FAQs Section */}
          {post.content.faq && post.content.faq.length > 0 && (
            <div className="pt-8 border-t border-white/10 space-y-6">
              <h3 className="text-2xl font-extrabold text-white flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-[#D4AF37]" />
                <span>{tUI('faqTitle')}</span>
              </h3>

              <div className="space-y-4">
                {post.content.faq.map((f, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-white/10 bg-[#0a0a0c]/80 space-y-2">
                    <h4 className="text-sm sm:text-base font-bold text-[#D4AF37]">Q: {f.question}</h4>
                    <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">{f.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Takeaway & Conclusion */}
          <div className="p-6 rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#0a0a0c] via-[#D4AF37]/10 to-[#0a0a0c] space-y-3 shadow-xl">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#D4AF37] uppercase tracking-wider">
              <Crown className="w-4 h-4 text-[#D4AF37]" />
              <span>{tUI('keyTakeaway')}</span>
            </div>
            <p className="text-base sm:text-lg font-medium text-white leading-relaxed">
              {renderTextWithLinks(post.content.conclusion)}
            </p>
          </div>

          {/* Bottom CTA — second touch point before author box */}
          <CtaBanner category={initialPost.category} lang={lang} />

          {/* Author Box / Detailed Byline Card */}
          <div className="mt-10 p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/40 bg-[#0a0a0c] shadow-2xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#D4AF37] uppercase tracking-wider">
              <UserCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>{tUI('aboutAuthor')}</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <div className="size-20 rounded-2xl bg-[#D4AF37]/20 border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-black text-2xl shrink-0 shadow-lg overflow-hidden">
                <img
                  src={post.author.avatar || `/authors/${authorSlug}.svg`}
                  alt={post.author.name}
                  width={80}
                  height={80}
                  className="size-full object-cover"
                />
              </div>

              <div className="space-y-2 text-center sm:text-left flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h4 className="text-lg font-extrabold text-white">{post.author.name}</h4>
                  <CheckCircle className="size-4 text-[#D4AF37]" />
                  <span className="text-[11px] font-bold text-amber-300 bg-amber-950/60 border border-amber-500/30 px-2 py-0.5 rounded-full">
                    {authorCreds}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {authorBio}
                </p>
                <div className="text-[11px] text-zinc-400 pt-1">
                  <span>📍 {rawAuthorInfo.location}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
              <Link
                href={`/authors/${authorSlug}`}
                className="inline-flex items-center gap-1.5 font-bold text-[#D4AF37] hover:underline"
              >
                <span>{tUI('viewAllByAuthor')}</span>
                <ArrowLeft className={`w-3.5 h-3.5 ${isRtl ? '' : 'rotate-180'}`} />
              </Link>

              <div className="flex items-center gap-3">
                <a
                  href={rawAuthorInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white transition-colors text-xs font-semibold inline-flex items-center gap-1"
                >
                  Instagram <ExternalLink className="size-3" />
                </a>
                <span>•</span>
                <a
                  href={rawAuthorInfo.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white transition-colors text-xs font-semibold inline-flex items-center gap-1"
                >
                  TikTok <ExternalLink className="size-3" />
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Related Articles Section */}
      {relatedPosts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#D4AF37]/20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-6 flex items-center gap-2">
            <Crown className="w-5 h-5 text-[#D4AF37]" />
            <span>{tUI('relatedTitle')}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group flex flex-col rounded-3xl border border-white/10 bg-[#0a0a0c] overflow-hidden hover:border-[#D4AF37]/50 transition-all p-5 space-y-3"
              >
                <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-slate-900">
                  <img
                    src={rel.featuredImage}
                    alt={`${rel.title} — Related Cardzy Guide`}
                    width={1200}
                    height={630}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="text-xs text-[#D4AF37] font-bold uppercase tracking-wider">{rel.category}</div>
                <h4 className="text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug line-clamp-2">
                  {rel.title}
                </h4>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Editorial Guides & Internal Hub Section */}
      <section className="mt-12 pt-10 border-t border-white/10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#0c0d12] via-[#12131a] to-[#0a0a0c] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] mb-1">Celebration Knowledge Hub</div>
              <h3 className="text-lg sm:text-xl font-extrabold text-white">Popular Guides, Wording Templates &amp; Tools</h3>
            </div>
            <Link
              href="/guide"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#D4AF37] hover:underline"
            >
              <span>View All Celebration Guides</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link
              href="/guide/pakistani-wedding-invitations"
              className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#D4AF37]/40 transition-colors group"
            >
              <div className="text-xs font-bold text-emerald-400 mb-1">Wedding &amp; Nikkah</div>
              <div className="text-sm font-semibold text-slate-200 group-hover:text-[#D4AF37] transition-colors">
                Pakistani Wedding Card Wording &amp; Invitation Guide
              </div>
            </Link>

            <Link
              href="/guide/eid-wording-ideas"
              className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#D4AF37]/40 transition-colors group"
            >
              <div className="text-xs font-bold text-amber-400 mb-1">Eid &amp; Islamic Greetings</div>
              <div className="text-sm font-semibold text-slate-200 group-hover:text-[#D4AF37] transition-colors">
                Urdu Eid Wishes, Poetry &amp; Khair Mubarak Replies
              </div>
            </Link>

            <Link
              href="/guide/birthday-wishes-wording"
              className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#D4AF37]/40 transition-colors group"
            >
              <div className="text-xs font-bold text-pink-400 mb-1">Birthdays &amp; Milestones</div>
              <div className="text-sm font-semibold text-slate-200 group-hover:text-[#D4AF37] transition-colors">
                50+ Heartfelt &amp; Formal Birthday Wishes Wording
              </div>
            </Link>

            <Link
              href="/guide/magic-links-guide"
              className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#D4AF37]/40 transition-colors group"
            >
              <div className="text-xs font-bold text-purple-400 mb-1">3D Magic Surprises</div>
              <div className="text-sm font-semibold text-slate-200 group-hover:text-[#D4AF37] transition-colors">
                Interactive 3D Proposal Links &amp; Candle Blowing
              </div>
            </Link>

            <Link
              href="/guide/poetry-for-cards-and-invitations"
              className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#D4AF37]/40 transition-colors group"
            >
              <div className="text-xs font-bold text-indigo-400 mb-1">Poetry Treasury</div>
              <div className="text-sm font-semibold text-slate-200 group-hover:text-[#D4AF37] transition-colors">
                1,000+ Classical Shayari &amp; WhatsApp Story Cards
              </div>
            </Link>

            <Link
              href="/authors"
              className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#D4AF37]/40 transition-colors group"
            >
              <div className="text-xs font-bold text-blue-400 mb-1">Editorial Team</div>
              <div className="text-sm font-semibold text-slate-200 group-hover:text-[#D4AF37] transition-colors">
                Meet Cardzy Cultural Stylists &amp; Content Editors
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
