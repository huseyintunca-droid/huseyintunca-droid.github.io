/**
 * Hüseyin Tunca — Merkezi Site İçerik Dosyası (TR / EN)
 * Tam ekran boşluksuz/örtüşmesiz mozaik (20 fotoğraf), ödüllü fotoğraflar, 24 karelik galeri, kitaplar, tezler, makaleler.
 */

window.SITE_DATA = {
  profile: {
    name: "Hüseyin Tunca",
    signature: "Hüseyin Tunca",
    instagramUrl: "https://instagram.com/hsyntnc",
    // E-posta adresinizi eklerseniz BİLGİ sayfasında otomatik görünür:
    email: "",
    socials: [
      {
        id: "instagram",
        label: "Instagram",
        handle: "@hsyntnc",
        url: "https://instagram.com/hsyntnc"
      },
      {
        id: "x",
        label: "X",
        handle: "@hsyntnca",
        url: "https://x.com/hsyntnca"
      },
      {
        id: "academia",
        label: "Academia.edu",
        handle: "HuseyinTunca",
        url: "https://independent.academia.edu/HuseyinTunca"
      }
    ]
  },

  rail: {
    read: [
      {
        id: "book",
        labelTr: "Kitapyurdu — Türk Masallarında Kahramanın Yolculuğu",
        labelEn: "Kitapyurdu — Türk Masallarında Kahramanın Yolculuğu",
        url: "https://www.kitapyurdu.com/kitap/turk-masallarinda-kahramanin-yolculugu/767855.html"
      },
      {
        id: "academia",
        labelTr: "Academia.edu Makaleler",
        labelEn: "Academia.edu Articles",
        url: "https://independent.academia.edu/HuseyinTunca"
      },
      {
        id: "thesis",
        labelTr: "YÖKTEZ Doktora Tezi (PDF)",
        labelEn: "YÖKTEZ PhD Dissertation (PDF)",
        url: "https://tez.yok.gov.tr/UlusalTezMerkezi/TezGoster?key=KMB79M3N7zK1UR2WYeRgQhrJqoZWGYBpElAZCITY0207OC9EVZqVErTETtt1ZUhf"
      }
    ],
    follow: [
      {
        id: "instagram",
        labelTr: "Instagram @hsyntnc",
        labelEn: "Instagram @hsyntnc",
        url: "https://instagram.com/hsyntnc"
      },
      {
        id: "x",
        labelTr: "X @hsyntnca",
        labelEn: "X @hsyntnca",
        url: "https://x.com/hsyntnca"
      }
    ]
  },

  // Ana sayfa mozaiği: TAM 20 özgün fotoğraf (6x4 örtüşmesiz ızgara: merkezde 2x2 Siyah Beyaz + altta 2x1 Göl Kıyısında + 18 küçük kare)
  collageItems: [
    { galleryIndex: 15, tone: "dim", pos: "center 30%" }, // Gecenin Rengi, Karın Sesi
    { galleryIndex: 3,  tone: "dim", pos: "center center" }, // Gün Batımında Süzülüş
    { galleryIndex: 16, tone: "dim", pos: "center 42%" }, // Sis ve… (Poyrazlar)
    { galleryIndex: 19, tone: "dim", pos: "center 72%" }, // Sakin… (tuğla duvar)
    { galleryIndex: 2,  tone: "focal", pos: "center 56%" }, // MERKEZ 2x2: Siyah Beyaz (B9mRLOmAHWs)
    { galleryIndex: 21, tone: "dim", pos: "center 52%" }, // Dingin Su
    { galleryIndex: 10, tone: "dim", pos: "center 46%" }, // Kedi ve Zaman
    { galleryIndex: 8,  tone: "dim", pos: "center center" }, // Sisli… (Sapanca)
    { galleryIndex: 1,  tone: "dim", pos: "22% 66%" }, // Sesi Denizin (ödüllü)
    { galleryIndex: 0,  tone: "dim", pos: "65% 42%" }, // Gülen Yüzü (ödüllü)
    { galleryIndex: 17, tone: "dim", pos: "center 50%" }, // Sonbahar Sanattır (Doğançay)
    { galleryIndex: 4,  tone: "dim", pos: "center 58%" }, // Bir Gün Güneş Çekilir, Hayat Kalır
    { galleryIndex: 14, tone: "dim", pos: "center 50%" }, // Yeşil Patika
    { galleryIndex: 20, tone: "dim", pos: "center 65%" }, // Yavaş
    { galleryIndex: 6,  tone: "dim", pos: "center center" }, // Işıl
    { galleryIndex: 23, tone: "dim", pos: "center 28%" }, // Kanyon ve Taş Kemer
    { galleryIndex: 7,  tone: "dim", pos: "35% center" }, // Işık (Antakya Ulu Cami)
    { galleryIndex: 9,  tone: "wide", pos: "center 58%" }, // ALT MERKEZ 2x1: Göl Kıyısında (İznik)
    { galleryIndex: 5,  tone: "dim", pos: "center 55%" }, // Yaz Sarıdır… (Patara)
    { galleryIndex: 12, tone: "dim", pos: "center center" }  // Yağmur Damlaları ve Silüet
  ],

  screenwritingShowcaseIndexes: [2, 4, 9], // B9mRLOmAHWs, DTGMSxjCGKj, İznik Gölü

  translations: {
    tr: {
      meta: {
        title: "Hüseyin Tunca — Araştırmacı",
        description:
          "Hüseyin Tunca'nın kişisel web sitesi. Ödüllü ve seçilmiş @hsyntnc fotoğrafları, kitaplar, YÖKTEZ tezleri, Academia.edu makaleleri ve senaryo çalışmaları."
      },
      a11y: {
        skipToContent: "İçeriğe geç",
        themeToDark: "Koyu temaya geç",
        themeToLight: "Açık temaya geç",
        openMenu: "Menüyü aç",
        closeMenu: "Menüyü kapat",
        langSwitchLabel: "Dil seçimi",
        primaryNav: "Ana menü",
        closeLightbox: "Görseli kapat",
        prevPhoto: "Önceki fotoğraf",
        nextPhoto: "Sonraki fotoğraf",
        openPhoto: "Fotoğrafı büyüt",
        openBook: "Kitabı görüntüle"
      },
      subtitle: "ARAŞTIRMACI",
      rail: {
        readLabel: "Oku",
        followLabel: "Takip Et"
      },
      nav: {
        home: "ANA SAYFA",
        books: "KİTAPLAR",
        academic: "AKADEMİK",
        photography: "FOTOĞRAF",
        screenwriting: "SENARYO",
        info: "BİLGİ"
      },
      photography: {
        eyebrow: "INSTAGRAM @HSYNTNC",
        heading: "Fotoğraf Seçkisi",
        lead: "Sergileme ödülü alan çalışmalarım ve @hsyntnc arşivimden seçilmiş 24 kare. Tam ekran görüntülemek için fotoğraflara tıklayabilirsiniz.",
        awardBadge: "ÖDÜLLÜ / SERGİLEME",
        filters: [
          { id: "all", label: "TÜMÜ" },
          { id: "award", label: "ÖDÜLLÜ / SERGİLEME" },
          { id: "atmosphere", label: "DOĞA & ATMOSFER" },
          { id: "street", label: "SOKAK & AN" }
        ],
        note: "Fotoğraflar @hsyntnc arşivindendir. Ortak çekimlerde ilgili fotoğrafçı notu açıklama altında belirtilmiştir."
      },
      gallery: {
        items: [
          {
            id: "ig-award-1",
            category: "award",
            award: true,
            awardText: "Avrupa Birliği Günü, Türkiye'nin Yüzleri yarışması / sergileme",
            series: "23 Haziran 2017",
            title: "Gülen Yüzü",
            caption: "Avrupa Birliği Günü, Türkiye'nin Yüzleri yarışması / sergileme.",
            image: "assets/images/ig-award-gulen-yuzu.jpg",
            alt: "Gülen Yüzü — duvar resmi önünde gülümseyen çift; Avrupa Birliği Günü, Türkiye'nin Yüzleri yarışması sergileme fotoğrafı"
          },
          {
            id: "ig-award-2",
            category: "award",
            award: true,
            awardText: "Avrupa Birliği Günü, Türkiye'nin Yüzleri yarışması / sergileme",
            series: "Konak, İzmir · 24 Haziran 2017",
            title: "Sesi Denizin",
            caption: "Avrupa Birliği Günü, Türkiye'nin Yüzleri yarışması / sergileme.",
            image: "assets/images/ig-award-sesi-denizin.jpg",
            alt: "Sesi Denizin — Konak sahilinde keman çalan müzisyen; Avrupa Birliği Günü, Türkiye'nin Yüzleri yarışması sergileme fotoğrafı"
          },
          {
            id: "ig-center",
            category: "atmosphere",
            series: "Marmara Üniversitesi İlahiyat Fakültesi · 2020",
            title: "Siyah Beyaz",
            caption: "Geometrik pencere örgüsü ve zemin gölgeleri arasında tekil silüet.",
            image: "assets/images/ig-center-b9mr.jpg",
            alt: "Geometrik kafes pencere önünde yürüyen silüet ve siyah-beyaz ışık gölge oyunu"
          },
          {
            id: "ig-csy7",
            category: "atmosphere",
            series: "Serdivan, Sakarya · 2021",
            title: "Gün Batımında Süzülüş",
            caption: "Serdivan tepeleri üzerinde kızıl gökyüzü ve yamaç paraşütü silüeti.",
            image: "assets/images/ig-csy7.jpg",
            alt: "Serdivan'da gün batımı bulutları altında yamaç paraşütü silüeti"
          },
          {
            id: "ig-dtgm",
            category: "atmosphere",
            series: "4 Ocak 2026",
            title: "Bir Gün Güneş Çekilir, Hayat Kalır",
            caption: "Bir gün güneş çekilir, hayat kalır. (Fujifilm X-H2)",
            image: "assets/images/ig-dtgm.jpg",
            alt: "Sıcak gün batımı ters ışığında yoldan geçen insanların uzun gölgeleri"
          },
          {
            id: "ig-cbir",
            category: "atmosphere",
            series: "Patara, Kaş · 2020",
            title: "Yaz Sarıdır…",
            caption: "Yaz sarıdır… Gün batımında Patara sahilinde kum ve ışık.",
            image: "assets/images/ig-cbir.jpg",
            alt: "Patara sahilinde sarı gün batımı ışığı ve kumda hareket eden insan silüeti"
          },
          {
            id: "ig-bb7k",
            category: "street",
            series: "Serdivan · 2020",
            title: "Işıl",
            caption: "Işıl — sıcak lamba ışığı ve duvar deseni.",
            image: "assets/images/ig-bb7k.jpg",
            alt: "Sıcak lamba ışığı altında siyah-beyaz duvar çizimi ve kafe köşesi"
          },
          {
            id: "ig-b9tw",
            category: "atmosphere",
            series: "Ulu Cami, Antakya · 2020",
            title: "Işık",
            caption: "Işık — taş sütunlar ve halı üzerinde uzanan pencere aydınlığı. (Fotoğraf: @mernuray)",
            image: "assets/images/ig-b9tw.jpg",
            alt: "Antakya Ulu Cami'de taş kemerler ve pencereden süzülen doğal ışık"
          },
          {
            id: "photo-1",
            category: "atmosphere",
            series: "Sapanca Teleferik · 2026",
            title: "Sisli…",
            caption: "Yoğun sis ve kış tonları içinde kaybolan teleferik kabinleri.",
            image: "assets/images/photo-01.jpg",
            alt: "Sapanca Teleferik'te yoğun sis içinde yükselen kabin ve ağaçlar"
          },
          {
            id: "photo-2",
            category: "atmosphere",
            series: "İznik Gölü · 2026",
            title: "Göl Kıyısında",
            caption: "“Burası dünya, ne çok hüzün var. Bir göl kıyısında olsun ömrümüz.”",
            image: "assets/images/photo-04.jpg",
            alt: "İznik Gölü kıyısında gün batımı ışığında ahşap bank önünden geçen küçük kız"
          },
          {
            id: "photo-3",
            category: "street",
            series: "Assos Antik Liman · 2025",
            title: "Kedi ve Zaman",
            caption: "Roma rakamlı eski duvar saati önünde dingin bir siyah-beyaz an.",
            image: "assets/images/photo-05.jpg",
            alt: "Assos Antik Liman'da Roma rakamlı duvar saatine doğru bakan kedi, siyah-beyaz"
          },
          {
            id: "photo-4",
            category: "street",
            series: "Sakız Adası · Pirgi · 2026",
            title: "Kendine Has Bir Sokak",
            caption: "Geometrik cephe desenleri, begonvil ve öğleden sonra ışığında gündelik yaşam.",
            image: "assets/images/photo-02.jpg",
            alt: "Sakız Adası Pirgi köyünde geometrik desenli balkonlar ve sokakta oturan yerliler"
          },
          {
            id: "photo-5",
            category: "atmosphere",
            series: "Sapanca Teleferik · 2026",
            title: "Yağmur Damlaları ve Silüet",
            caption: "Sisli havada cam üzerindeki yağmur tanelerinin ardından görünen teleferik kabini.",
            image: "assets/images/photo-07.jpg",
            alt: "Yağmur damlalı cam ardından sisler içinde görünen teleferik kabini ve yolcu silüetleri"
          },
          {
            id: "photo-6",
            category: "street",
            series: "Bratislava · 2024",
            title: "Eski Şehir Sokağı",
            caption: "Ön planda çiçeklerle çerçevelenmiş güneşli Bratislava sokak yürüyüşü.",
            image: "assets/images/photo-12.jpg",
            alt: "Bratislava eski şehir sokağında yürüyen insanlar, ön planda koyu çiçekler"
          },
          {
            id: "ig-extra-1",
            category: "atmosphere",
            series: "1 Haziran 2023",
            title: "Yeşil Patika",
            caption: "Kızıl sürgünlü çalılar ve sık ağaçlar arasından taş basamaklara uzanan bahçe yolu.",
            image: "assets/images/ig-extra-01.jpg",
            alt: "Ağaçlar ve kızıl yapraklı bitkiler arasında taş döşeli yeşil bahçe patikası"
          },
          {
            id: "ig-extra-2",
            category: "atmosphere",
            series: "18 Ocak 2026",
            title: "Gecenin Rengi, Karın Sesi",
            caption: "Sokak lambası ışığında kehribar yapraklar ve geceye düşen kar taneleri.",
            image: "assets/images/ig-extra-02.jpg",
            alt: "Gece sokak lambası ışığında turuncu sonbahar yaprakları ve yağan kar taneleri"
          },
          {
            id: "ig-extra-3",
            category: "atmosphere",
            series: "Poyrazlar Gölü, Sakarya · 2025",
            title: "Sis ve…",
            caption: "Poyrazlar Gölü üzerinde yoğun sis perdesinden süzülen solgun sabah güneşi.",
            image: "assets/images/ig-extra-03.jpg",
            alt: "Poyrazlar Gölü üzerinde yoğun sis, ağaç silüeti ve solgun sabah güneşi yansıması"
          },
          {
            id: "ig-extra-4",
            category: "atmosphere",
            series: "Doğançay, Sakarya · 2025",
            title: "Sonbahar Sanattır",
            caption: "“Sonbahar sanattır, diğerleri mevsim…” Doğançay kayalıklarında şelale ve güz renkleri.",
            image: "assets/images/ig-extra-04.jpg",
            alt: "Doğançay kanyonunda sonbahar yaprakları arasından akan şelale ve kayalık gölet"
          },
          {
            id: "ig-extra-5",
            category: "atmosphere",
            series: "Sakarya Köprüsü · 2025",
            title: "Gece ve Kelebekler",
            caption: "Gece ışığında ağaç yaprakları etrafında uçuşan kelebek sürüsü.",
            image: "assets/images/ig-extra-05.jpg",
            alt: "Gece karanlığında ışıkla aydınlanan ağaç yaprakları etrafında uçuşan kelebekler"
          },
          {
            id: "ig-extra-6",
            category: "street",
            series: "27 Kasım 2024",
            title: "Sakin…",
            caption: "Kızıl tuğla duvarı bölen diyagonal gölge altında tek başına bir mola.",
            image: "assets/images/ig-extra-06.jpg",
            alt: "Kızıl tuğla duvar ve çapraz gölge önünde ahşap bankta oturan yalnız kişi"
          },
          {
            id: "ig-extra-7",
            category: "street",
            series: "17 Ekim 2024",
            title: "Yavaş",
            caption: "Yağmur sonrası taş zeminde su halkaları ve siyah-beyaz perspektif.",
            image: "assets/images/ig-extra-07.jpg",
            alt: "Siyah-beyaz yağmurlu taş kaldırım ve su birikintisinde halka dalgaları"
          },
          {
            id: "ig-extra-8",
            category: "atmosphere",
            series: "15 Ekim 2023",
            title: "Dingin Su",
            caption: "Sisli sabah suyunu sessizce yaran kürek ve ince dalga izi.",
            image: "assets/images/ig-extra-08.jpg",
            alt: "Sisli durgun göl suyunu yaran kürek ve oluşturduğu sakin dalga izleri"
          },
          {
            id: "ig-extra-9",
            category: "atmosphere",
            series: "2 Ekim 2023",
            title: "Sonbahar Gibi",
            caption: "Durgun su birikintisinde tersyüz olan sonbahar ağaçları ve dökülen yapraklar.",
            image: "assets/images/ig-extra-09.jpg",
            alt: "Sonbahar ağaçlarının ve yapraklarının durgun su birikintisindeki ayna yansıması"
          },
          {
            id: "ig-extra-10",
            category: "atmosphere",
            series: "11 Ağustos 2023",
            title: "Kanyon ve Taş Kemer",
            caption: "Sarp kayalıklar arasında yükselen tarihi taş kemer köprü ve berrak dere yansıması.",
            image: "assets/images/ig-extra-10.jpg",
            alt: "Kayalık kanyon üzerinde tarihi taş kemer köprü ve berrak dere yansıması"
          }
        ]
      },
      books: {
        eyebrow: "YAYINLAR",
        heading: "Kitaplar",
        lead: "Halk edebiyatı, masal anlatısı ve kültürel miras ekseninde yayımlanan kitap çalışmalarım.",
        featuredBadge: "ÖNE ÇIKAN KİTAP",
        coAuthorBadge: "ORTAK ESER",
        note: "Fotoğraflarını çektiğim kitaplar yakında bu bölüme eklenecektir.",
        photographyBooks: [],
        items: [
          {
            id: "book-kahramanin-yolculugu",
            featured: true,
            title: "Türk Masallarında Kahramanın Yolculuğu",
            authors: "Hüseyin Tunca",
            cover: "assets/images/book-kahramanin-yolculugu.jpg",
            coverAlt: "Türk Masallarında Kahramanın Yolculuğu kitap kapağı — Vadi Yayınları",
            coverRatio: "portrait",
            specs: ["Vadi Yayınları", "2026", "560 Sayfa", "ISBN: 9786059114929"],
            description:
              "Joseph Campbell'in monomit (kahramanın yolculuğu) kuramını Türk masalları ve halk belleği üzerinden detaylı örneklerle inceleyen kapsamlı araştırma eseri.",
            ctaLabel: "Kitapyurdu'nda İncele",
            url: "https://www.kitapyurdu.com/kitap/turk-masallarinda-kahramanin-yolculugu/767855.html"
          },
          {
            id: "book-dede-korkut",
            featured: false,
            title: "Dede Korkut Hikâyeleri",
            authors: "Hüseyin Tunca",
            cover: "assets/images/book-dede-korkut.jpg",
            coverAlt: "Dede Korkut Hikâyeleri kitap kapağı — Hüseyin Tunca",
            coverRatio: "portrait",
            specs: ["Sakarya Valiliği Yayınları", "2006 (2. Basım)", "112 Sayfa"],
            description:
              "Türk sözlü kültürünün ve destan geleneğinin temel metinlerinden Dede Korkut anlatılarını merkeze alan kitap çalışması.",
            ctaLabel: "Kitantik'te Görüntüle",
            url: "https://www.kitantik.com/product/Dede-Korkut-Hikayeleri-Huseyin-Tunca_0z8kgltjtsjypsk1bh1"
          },
          {
            id: "book-sakarya-turbeleri",
            featured: false,
            coAuthored: true,
            title: "Sakarya Türbeleri",
            authors: "Prof. Dr. İsmail Güleç & Hüseyin Tunca",
            cover: "assets/images/book-sakarya-turbeleri.jpg",
            coverAlt: "Sakarya Türbeleri kitap kapağı — İsmail Güleç & Hüseyin Tunca, Sakarya Büyükşehir Belediyesi",
            coverRatio: "portrait",
            specs: ["Sakarya Büyükşehir Belediyesi Kültür Yayınları", "2021"],
            description:
              "Prof. Dr. İsmail Güleç ile birlikte kaleme alınan; Sakarya'nın tüm ilçelerindeki 85 türbeyi ve bu mekânlara bağlı kültürel anlatıları belgeleyen kapsamlı saha araştırması.",
            ctaLabel: "Lansman Haberini Oku",
            url: "https://www.sakaryayenihaber.com/haber/8978811/kultur-etkinliklerinde-kitap-lansmaniyla-sona-erecek"
          }
        ]
      },
      academic: {
        eyebrow: "TEZLER & MAKALELER",
        heading: "Akademik Çalışmalar",
        lead: "YÖKTEZ'de kayıtlı doktora ve yüksek lisans tezlerim ile Academia.edu'da yayımlanan makalelerim.",
        thesesLabel: "TEZLER (YÖKTEZ)",
        theses: [
          {
            degree: "DOKTORA TEZİ",
            title: "Anadolu Türk Masallarında Kahramanın Yolculuğu",
            advisor: "Danışman: Prof. Dr. İsmail Güleç",
            meta: ["İstanbul Medeniyet Üniversitesi", "Türk Dili ve Edebiyatı", "2024", "Tez No: 862758"],
            summary:
              "Joseph Campbell'in monomit (kahramanın yolculuğu) kuramını Anadolu Türk masalları üzerinden inceleyen doktora tezi. Daha sonra “Türk Masallarında Kahramanın Yolculuğu” (Vadi Yayınları, 2026) adıyla kitaplaştırılmıştır.",
            ctaLabel: "YÖKTEZ PDF",
            url: "https://tez.yok.gov.tr/UlusalTezMerkezi/TezGoster?key=KMB79M3N7zK1UR2WYeRgQhrJqoZWGYBpElAZCITY0207OC9EVZqVErTETtt1ZUhf",
            secondaryLabel: "Tez Eki PDF",
            secondaryUrl: "https://tez.yok.gov.tr/UlusalTezMerkezi/EkGoster?key=6ZtRe5rnHrr74rjfYBQv_oeWYgvcrDK0WphUiSHjBUT_iXiGWsZFcANkw8aivGiZ"
          },
          {
            degree: "YÜKSEK LİSANS TEZİ",
            title: "Reşat Nuri Güntekin Romanlarında Halkbilimi Unsurlarının Araştırılması",
            advisor: "Danışman: Prof. Dr. İsmail Güleç",
            meta: ["İstanbul Medeniyet Üniversitesi", "Türk Dili ve Edebiyatı", "2019", "Tez No: 553830"],
            summary:
              "Reşat Nuri Güntekin'in romanlarında yer alan halkbilimi ve sözlü kültür unsurlarını inceleyen yüksek lisans tezi.",
            ctaLabel: "YÖKTEZ PDF",
            url: "https://tez.yok.gov.tr/UlusalTezMerkezi/TezGoster?key=Mir2lXQK1dkmQ9Ige3PZbgfG_BfAcT9PHA4FqUFBgChh3DMF2Zw4Q0DRF4UBog4t"
          }
        ],
        articles: {
          label: "MAKALELER (ACADEMIA.EDU)",
          title: "Makaleler ve Bildiriler",
          description:
            "Türk dili, klasik mesnevi geleneği ve modern edebiyatta halkbilimi unsurları üzerine yayımlanmış makalelerim.",
          ctaLabel: "Academia.edu Profili",
          url: "https://independent.academia.edu/HuseyinTunca",
          items: [
            {
              title: "Hüsn ü Aşk Mesnevisinde Aşk'ın Yolculuğu",
              publication: "Medeniyet Kültürel Araştırmalar Belleteni",
              year: "2024",
              url: "https://www.academia.edu/124083911/H%C3%BCsn_%C3%BC_A%C5%9Fk_Mesnevisinde_A%C5%9Fk%C4%B1n_Yolculu%C4%9Fu"
            },
            {
              title: "Âmâk-ı Hayâl",
              publication: "Tanpınar Zamanı Dergisi",
              year: "2021",
              url: "https://www.academia.edu/108921837/%C3%82m%C3%A2k_%C4%B1_Hay%C3%A2l"
            },
            {
              title: "Modern Türk Edebiyatında Halk Edebiyatı Türlerinin “Damga”sı",
              publication: "Tanpınar Zamanı Dergisi",
              year: "2019",
              url: "https://www.academia.edu/108934043/Modern_T%C3%BCrk_Edebiyat%C4%B1nda_Halk_Edebiyat%C4%B1_T%C3%BCrlerinin_Damga_s%C4%B1"
            }
          ]
        }
      },
      screenwriting: {
        eyebrow: "ANLATI & KURGU",
        heading: "Senaryo Yazımı",
        lead: "Akademik araştırma birikimi, mitolojik/masalsı yapı bilgisi ve fotoğrafik görsel düşünmeyi sinematografik anlatıyla buluşturan senaryo çalışmaları.",
        paragraphs: [
          "Joseph Campbell'in kahramanın yolculuğu (monomit) kuramı üzerine yürüttüğüm kapsamlı araştırmalar, dramatik yapı kurgusuna ve karakter dönüşümüne sağlam bir anlatı omurgası sunuyor.",
          "Fotoğrafçılıktaki ışık, ritim ve sessizlik gözlemi ise sahne tasarımında söze gerek kalmadan çalışan görsel anları kurmamı besliyor."
        ],
        pillars: [
          {
            num: "01",
            title: "Dramatik Yapı & Tretman",
            text: "Anlatı arkı, sahne ritmi ve dönüşüm eşikleri üzerine kurgulanan senaryo taslakları."
          },
          {
            num: "02",
            title: "Karakter & Halk Belleği",
            text: "Sözlü kültür, masal motifleri ve insan deneyiminden beslenen katmanlı karakter dünyaları."
          },
          {
            num: "03",
            title: "Görsel Anlatım",
            text: "Metin ve kadrajı aynı anlam bütünlüğü içinde düşünen sinematografik sahne dili."
          }
        ],
        framesLabel: "ATMOSFERİK KADRAJLARDAN SEÇKİ"
      },
      info: {
        eyebrow: "HAKKIMDA & İLETİŞİM",
        heading: "Hüseyin Tunca",
        lead: "Araştırmacı · Yazar · Senarist · Fotoğrafçı",
        featureImage: "assets/images/ig-center-b9mr.jpg",
        featureAlt: "Geometrik kafes pencere önünde yürüyen silüet ve siyah-beyaz ışık gölge oyunu",
        featureCaption: "SİYAH BEYAZ · @HSYNTNC",
        bio: [
          "Çalışma pratiğim akademik araştırma, edebiyat/halkbilimi yazarlığı, senaryo yazımı ve fotoğrafçılığın birbirini beslediği sakin ama derinlikli bir çizgide ilerliyor.",
          "Türk Masallarında Kahramanın Yolculuğu (Vadi Yayınları, 2026), Dede Korkut Hikâyeleri (Sakarya Valiliği Yayınları, 2006) ve Prof. Dr. İsmail Güleç ile birlikte kaleme alınan Sakarya Türbeleri (2021) gibi yayınların yanı sıra, Avrupa Birliği Günü Türkiye'nin Yüzleri yarışmasında sergileme alan fotoğraflarım dahil @hsyntnc seçkimi paylaşıyorum."
        ],
        disciplinesLabel: "UZMANLIK ALANLARI",
        disciplines: [
          "Senaryo Yazımı",
          "Fotoğrafçılık",
          "Akademik Araştırma",
          "Halk Edebiyatı & Masal",
          "Kitap Yazarlığı",
          "Görsel Hikâye Anlatıcılığı"
        ],
        contactLabel: "BAĞLANTI & İLETİŞİM",
        visitLabel: "Ziyaret Et",
        copyLabel: "Kopyala",
        copiedToast: "Kopyalandı:",
        emailLabel: "E-posta"
      },
      footer: {
        copyright: "© 2026 HÜSEYİN TUNCA"
      }
    },

    en: {
      meta: {
        title: "Hüseyin Tunca — Researcher",
        description:
          "Personal website of Hüseyin Tunca. Award-selected @hsyntnc photographs, books, YÖKTEZ theses, Academia.edu articles, and screenwriting."
      },
      a11y: {
        skipToContent: "Skip to content",
        themeToDark: "Switch to dark theme",
        themeToLight: "Switch to light theme",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        langSwitchLabel: "Language selection",
        primaryNav: "Primary menu",
        closeLightbox: "Close image",
        prevPhoto: "Previous photograph",
        nextPhoto: "Next photograph",
        openPhoto: "Enlarge photograph",
        openBook: "View book"
      },
      subtitle: "RESEARCHER",
      rail: {
        readLabel: "Read",
        followLabel: "Follow"
      },
      nav: {
        home: "HOME",
        books: "BOOKS",
        academic: "ACADEMIC",
        photography: "PHOTOGRAPHY",
        screenwriting: "SCREENWRITING",
        info: "INFO"
      },
      photography: {
        eyebrow: "INSTAGRAM @HSYNTNC",
        heading: "Photography Archive",
        lead: "24 curated frames including exhibition-selected works from @hsyntnc. Click any photograph to view full screen.",
        awardBadge: "EXHIBITED / AWARD",
        filters: [
          { id: "all", label: "ALL" },
          { id: "award", label: "AWARDS / EXHIBITED" },
          { id: "atmosphere", label: "NATURE & MOOD" },
          { id: "street", label: "STREET & MOMENT" }
        ],
        note: "Photographs from the @hsyntnc archive. Guest photographer credits are noted where applicable."
      },
      gallery: {
        items: [
          {
            id: "ig-award-1",
            category: "award",
            award: true,
            awardText: "European Union Day, Faces of Turkey Contest / Exhibition Selection",
            series: "June 23, 2017",
            title: "Gülen Yüzü",
            caption: "European Union Day, Faces of Turkey Contest / Exhibition Selection.",
            image: "assets/images/ig-award-gulen-yuzu.jpg",
            alt: "Gülen Yüzü — couple smiling before a street mural; EU Day Faces of Turkey exhibition selection"
          },
          {
            id: "ig-award-2",
            category: "award",
            award: true,
            awardText: "European Union Day, Faces of Turkey Contest / Exhibition Selection",
            series: "Konak, İzmir · June 24, 2017",
            title: "Sesi Denizin",
            caption: "European Union Day, Faces of Turkey Contest / Exhibition Selection.",
            image: "assets/images/ig-award-sesi-denizin.jpg",
            alt: "Sesi Denizin — violinist by the sea in Konak, İzmir; EU Day Faces of Turkey exhibition selection"
          },
          {
            id: "ig-center",
            category: "atmosphere",
            series: "Marmara Univ. Faculty of Theology · 2020",
            title: "Black & White",
            caption: "A lone silhouette crossing geometric lattice light and shadow.",
            image: "assets/images/ig-center-b9mr.jpg",
            alt: "Monochrome silhouette walking past a geometric lattice window casting floor shadows"
          },
          {
            id: "ig-csy7",
            category: "atmosphere",
            series: "Serdivan, Sakarya · 2021",
            title: "Sunset Glide",
            caption: "A paraglider silhouette drifting above the dusk hills of Serdivan.",
            image: "assets/images/ig-csy7.jpg",
            alt: "Paraglider silhouette soaring over Serdivan hills at sunset"
          },
          {
            id: "ig-dtgm",
            category: "atmosphere",
            series: "January 4, 2026",
            title: "When the Sun Retreats, Life Remains",
            caption: "“Bir gün güneş çekilir, hayat kalır.” (Fujifilm X-H2)",
            image: "assets/images/ig-dtgm.jpg",
            alt: "Long shadows and silhouettes crossing a street against golden backlit sunset"
          },
          {
            id: "ig-cbir",
            category: "atmosphere",
            series: "Patara, Kaş · 2020",
            title: "Summer Is Yellow…",
            caption: "Warm golden sand and sunset light on Patara Beach.",
            image: "assets/images/ig-cbir.jpg",
            alt: "Golden sunset over Patara Beach with a figure kicking sand"
          },
          {
            id: "ig-bb7k",
            category: "street",
            series: "Serdivan · 2020",
            title: "Işıl",
            caption: "Warm pendant light illuminating graphic mural art.",
            image: "assets/images/ig-bb7k.jpg",
            alt: "Warm lamp illuminating a black-and-white mural inside a quiet café corner"
          },
          {
            id: "ig-b9tw",
            category: "atmosphere",
            series: "Ulu Cami, Antakya · 2020",
            title: "Light",
            caption: "Natural window light sweeping across stone pillars and carpets. (Photo: @mernuray)",
            image: "assets/images/ig-b9tw.jpg",
            alt: "Natural daylight entering through tall window inside Antakya Grand Mosque"
          },
          {
            id: "photo-1",
            category: "atmosphere",
            series: "Sapanca Cable Car · 2026",
            title: "Misty…",
            caption: "Cable car cabins ascending into quiet mountain fog.",
            image: "assets/images/photo-01.jpg",
            alt: "Cable car cabin rising through heavy mist and trees at Sapanca Teleferik"
          },
          {
            id: "photo-2",
            category: "atmosphere",
            series: "Lake İznik · 2026",
            title: "By the Lakeshore",
            caption: "“This world holds so much sorrow — may our lives unfold by a quiet lakeshore.”",
            image: "assets/images/photo-04.jpg",
            alt: "Child walking past a wooden picnic bench along Lake İznik at golden hour"
          },
          {
            id: "photo-3",
            category: "street",
            series: "Assos Ancient Harbor · 2025",
            title: "Cat and Time",
            caption: "A monochrome study of a white cat pausing beside an antique Roman-numeral clock.",
            image: "assets/images/photo-05.jpg",
            alt: "Black-and-white photograph of a white cat looking up beside an antique Roman-numeral clock in Assos"
          },
          {
            id: "photo-4",
            category: "street",
            series: "Chios · Pirgi · 2026",
            title: "A Street of Its Own",
            caption: "Geometric facades, afternoon warmth, and everyday life in Pirgi village.",
            image: "assets/images/photo-02.jpg",
            alt: "Sunlit street in Pirgi village, Chios with patterned balconies and locals sitting by bougainvillea"
          },
          {
            id: "photo-5",
            category: "atmosphere",
            series: "Sapanca Cable Car · 2026",
            title: "Raindrops & Silhouette",
            caption: "Passenger silhouettes inside a mist-wrapped cable car framed through a rain-speckled window.",
            image: "assets/images/photo-07.jpg",
            alt: "Cable car cabin with passenger silhouettes visible through raindrops against dense fog"
          },
          {
            id: "photo-6",
            category: "street",
            series: "Bratislava · 2024",
            title: "Old Town Street",
            caption: "Sunlit cobblestone walk framed by deep blossoms in the foreground.",
            image: "assets/images/photo-12.jpg",
            alt: "Pedestrians walking down a sunny Bratislava Old Town street with dark flowers in foreground"
          },
          {
            id: "ig-extra-1",
            category: "atmosphere",
            series: "June 1, 2023",
            title: "Green Pathway",
            caption: "A quiet stone garden path winding between evergreens and red-tipped shrubs.",
            image: "assets/images/ig-extra-01.jpg",
            alt: "Lush green garden pathway lined with red-tipped shrubs leading to stone steps"
          },
          {
            id: "ig-extra-2",
            category: "atmosphere",
            series: "January 18, 2026",
            title: "Color of Night, Sound of Snow",
            caption: "Amber leaves glowing beneath a streetlamp amidst falling winter snowflakes.",
            image: "assets/images/ig-extra-02.jpg",
            alt: "Amber autumn leaves illuminated by a streetlamp at night with falling snow"
          },
          {
            id: "ig-extra-3",
            category: "atmosphere",
            series: "Lake Poyrazlar, Sakarya · 2025",
            title: "Mist and…",
            caption: "A pale morning sun diffusing through dense fog and still reflections over Lake Poyrazlar.",
            image: "assets/images/ig-extra-03.jpg",
            alt: "Foggy morning sun and bare trees reflected across Lake Poyrazlar"
          },
          {
            id: "ig-extra-4",
            category: "atmosphere",
            series: "Doğançay, Sakarya · 2025",
            title: "Autumn Is Art",
            caption: "“Autumn is art, the others are seasons…” A slender waterfall framed by autumn foliage in Doğançay.",
            image: "assets/images/ig-extra-04.jpg",
            alt: "Slender waterfall flowing down rocky gorge surrounded by autumn leaves at Doğançay"
          },
          {
            id: "ig-extra-5",
            category: "atmosphere",
            series: "Sakarya Bridge · 2025",
            title: "Night & Butterflies",
            caption: "A luminous swarm of butterflies fluttering beside illuminated leaves in the night air.",
            image: "assets/images/ig-extra-05.jpg",
            alt: "Illuminated butterflies fluttering beside green foliage against a dark night sky"
          },
          {
            id: "ig-extra-6",
            category: "street",
            series: "November 27, 2024",
            title: "Quiet…",
            caption: "A solitary pause on a wooden bench beneath a diagonal shadow across warm brickwork.",
            image: "assets/images/ig-extra-06.jpg",
            alt: "Solitary person seated on a wooden bench before a red-brick wall split by diagonal shadow"
          },
          {
            id: "ig-extra-7",
            category: "street",
            series: "October 17, 2024",
            title: "Slow",
            caption: "Raindrop ripples and low-angle monochrome perspective across wet stone pavement.",
            image: "assets/images/ig-extra-07.jpg",
            alt: "Black-and-white low-angle view of wet stone pavement and raindrop ripples"
          },
          {
            id: "ig-extra-8",
            category: "atmosphere",
            series: "October 15, 2023",
            title: "Still Water",
            caption: "An oar gently parting mirror-calm misty water with fine wake lines.",
            image: "assets/images/ig-extra-08.jpg",
            alt: "Oar blade parting misty mirror-still lake water with fine wake ripples"
          },
          {
            id: "ig-extra-9",
            category: "atmosphere",
            series: "October 2, 2023",
            title: "Like Autumn",
            caption: "Golden and green autumn branches mirrored across a quiet rain pool.",
            image: "assets/images/ig-extra-09.jpg",
            alt: "Autumn trees and fallen leaves mirrored in a calm shallow pool"
          },
          {
            id: "ig-extra-10",
            category: "atmosphere",
            series: "August 11, 2023",
            title: "Canyon & Stone Arch",
            caption: "A historic stone arch bridge spanning high above a rocky gorge and its river reflection.",
            image: "assets/images/ig-extra-10.jpg",
            alt: "Historic stone arch bridge spanning a wooded canyon reflected in a clear river"
          }
        ]
      },
      books: {
        eyebrow: "PUBLICATIONS",
        heading: "Books",
        lead: "Published books exploring Turkish folktales, oral epic tradition, and cultural heritage.",
        featuredBadge: "FEATURED BOOK",
        coAuthorBadge: "CO-AUTHORED",
        note: "Books featuring my photography will be added to this section soon.",
        photographyBooks: [],
        items: [
          {
            id: "book-kahramanin-yolculugu",
            featured: true,
            title: "Türk Masallarında Kahramanın Yolculuğu",
            authors: "Hüseyin Tunca",
            cover: "assets/images/book-kahramanin-yolculugu.jpg",
            coverAlt: "Cover of Türk Masallarında Kahramanın Yolculuğu — Vadi Yayınları",
            coverRatio: "portrait",
            specs: ["Vadi Yayınları", "2026", "560 Pages", "ISBN: 9786059114929"],
            description:
              "A comprehensive academic study examining Joseph Campbell's Monomyth (Hero's Journey) framework through Turkish folktales and cultural memory.",
            ctaLabel: "View on Kitapyurdu",
            url: "https://www.kitapyurdu.com/kitap/turk-masallarinda-kahramanin-yolculugu/767855.html"
          },
          {
            id: "book-dede-korkut",
            featured: false,
            title: "Dede Korkut Hikâyeleri",
            authors: "Hüseyin Tunca",
            cover: "assets/images/book-dede-korkut.jpg",
            coverAlt: "Cover of Dede Korkut Hikâyeleri — Hüseyin Tunca",
            coverRatio: "portrait",
            specs: ["Sakarya Valiliği Yayınları", "2006 (2nd Ed.)", "112 Pages"],
            description:
              "A book work centered on the Dede Korkut narratives, one of the foundational epics of Turkish oral literature and storytelling tradition.",
            ctaLabel: "View on Kitantik",
            url: "https://www.kitantik.com/product/Dede-Korkut-Hikayeleri-Huseyin-Tunca_0z8kgltjtsjypsk1bh1"
          },
          {
            id: "book-sakarya-turbeleri",
            featured: false,
            coAuthored: true,
            title: "Sakarya Türbeleri",
            authors: "Prof. Dr. İsmail Güleç & Hüseyin Tunca",
            cover: "assets/images/book-sakarya-turbeleri.jpg",
            coverAlt: "Sakarya Türbeleri book cover — İsmail Güleç & Hüseyin Tunca, Sakarya Metropolitan Municipality",
            coverRatio: "portrait",
            specs: ["Sakarya Büyükşehir Belediyesi Kültür Yayınları", "2021"],
            description:
              "Co-authored with Prof. Dr. İsmail Güleç; a comprehensive field and cultural study documenting 85 historic shrines across Sakarya's districts and their stories.",
            ctaLabel: "Read Launch Article",
            url: "https://www.sakaryayenihaber.com/haber/8978811/kultur-etkinliklerinde-kitap-lansmaniyla-sona-erecek"
          }
        ]
      },
      academic: {
        eyebrow: "THESES & ARTICLES",
        heading: "Academic Work",
        lead: "Doctoral and master's theses registered on YÖKTEZ alongside articles published on Academia.edu.",
        thesesLabel: "THESES (YÖKTEZ)",
        theses: [
          {
            degree: "PHD DISSERTATION",
            title: "Anadolu Türk Masallarında Kahramanın Yolculuğu",
            advisor: "Advisor: Prof. Dr. İsmail Güleç",
            meta: ["Istanbul Medeniyet University", "Turkish Language & Literature", "2024", "Thesis No: 862758"],
            summary:
              "Doctoral dissertation analyzing Joseph Campbell's monomyth (Hero's Journey) across Anatolian Turkish folktales. Later published as “Türk Masallarında Kahramanın Yolculuğu” (Vadi Yayınları, 2026).",
            ctaLabel: "YÖKTEZ PDF",
            url: "https://tez.yok.gov.tr/UlusalTezMerkezi/TezGoster?key=KMB79M3N7zK1UR2WYeRgQhrJqoZWGYBpElAZCITY0207OC9EVZqVErTETtt1ZUhf",
            secondaryLabel: "Appendix PDF",
            secondaryUrl: "https://tez.yok.gov.tr/UlusalTezMerkezi/EkGoster?key=6ZtRe5rnHrr74rjfYBQv_oeWYgvcrDK0WphUiSHjBUT_iXiGWsZFcANkw8aivGiZ"
          },
          {
            degree: "MASTER'S THESIS",
            title: "Reşat Nuri Güntekin Romanlarında Halkbilimi Unsurlarının Araştırılması",
            advisor: "Advisor: Prof. Dr. İsmail Güleç",
            meta: ["Istanbul Medeniyet University", "Turkish Language & Literature", "2019", "Thesis No: 553830"],
            summary:
              "Master's thesis investigating folklore and oral-culture elements within the novels of Reşat Nuri Güntekin.",
            ctaLabel: "YÖKTEZ PDF",
            url: "https://tez.yok.gov.tr/UlusalTezMerkezi/TezGoster?key=Mir2lXQK1dkmQ9Ige3PZbgfG_BfAcT9PHA4FqUFBgChh3DMF2Zw4Q0DRF4UBog4t"
          }
        ],
        articles: {
          label: "ARTICLES (ACADEMIA.EDU)",
          title: "Articles & Papers",
          description:
            "Published articles spanning Turkish literature, classical mesnevi narratives, and folklore motifs in modern fiction.",
          ctaLabel: "Academia.edu Profile",
          url: "https://independent.academia.edu/HuseyinTunca",
          items: [
            {
              title: "Hüsn ü Aşk Mesnevisinde Aşk'ın Yolculuğu",
              publication: "Medeniyet Kültürel Araştırmalar Belleteni",
              year: "2024",
              url: "https://www.academia.edu/124083911/H%C3%BCsn_%C3%BC_A%C5%9Fk_Mesnevisinde_A%C5%9Fk%C4%B1n_Yolculu%C4%9Fu"
            },
            {
              title: "Âmâk-ı Hayâl",
              publication: "Tanpınar Zamanı Dergisi",
              year: "2021",
              url: "https://www.academia.edu/108921837/%C3%82m%C3%A2k_%C4%B1_Hay%C3%A2l"
            },
            {
              title: "Modern Türk Edebiyatında Halk Edebiyatı Türlerinin “Damga”sı",
              publication: "Tanpınar Zamanı Dergisi",
              year: "2019",
              url: "https://www.academia.edu/108934043/Modern_T%C3%BCrk_Edebiyat%C4%B1nda_Halk_Edebiyat%C4%B1_T%C3%BCrlerinin_Damga_s%C4%B1"
            }
          ]
        }
      },
      screenwriting: {
        eyebrow: "NARRATIVE & CRAFT",
        heading: "Screenwriting",
        lead: "Cinematic storytelling uniting scholarly narrative research, mythic structure, and photographic visual thinking.",
        paragraphs: [
          "Extensive research into Joseph Campbell's monomyth (Hero's Journey) across Anatolian folktales grounds my approach to dramatic structure and character transformation.",
          "Observational photography informs how I write quiet, light-driven scenes that communicate emotion visually without over-explaining."
        ],
        pillars: [
          {
            num: "01",
            title: "Dramatic Structure & Treatments",
            text: "Story arcs, pacing, and narrative thresholds shaped into cohesive script blueprints."
          },
          {
            num: "02",
            title: "Character & Cultural Memory",
            text: "Layered characters rooted in oral storytelling traditions, folklore motifs, and lived emotion."
          },
          {
            num: "03",
            title: "Visual Storytelling",
            text: "A cinema-first sensibility bringing text and frame into a single expressive language."
          }
        ],
        framesLabel: "SELECTED ATMOSPHERIC FRAMES"
      },
      info: {
        eyebrow: "ABOUT & CONTACT",
        heading: "Hüseyin Tunca",
        lead: "Researcher · Author · Screenwriter · Photographer",
        featureImage: "assets/images/ig-center-b9mr.jpg",
        featureAlt: "Monochrome silhouette walking past a geometric lattice window casting floor shadows",
        featureCaption: "BLACK & WHITE · @HSYNTNC",
        bio: [
          "My practice moves along a quiet, cohesive path where academic research, folklore and literary writing, screenwriting, and photography continually inform one another.",
          "Alongside published books including Türk Masallarında Kahramanın Yolculuğu (Vadi Yayınları, 2026), Dede Korkut Hikâyeleri (Sakarya Valiliği Yayınları, 2006), and Sakarya Türbeleri (2021, co-authored with Prof. Dr. İsmail Güleç), I share ongoing visual studies and exhibition-selected works from @hsyntnc."
        ],
        disciplinesLabel: "DISCIPLINES",
        disciplines: [
          "Screenwriting",
          "Photography",
          "Academic Research",
          "Folklore & Folktales",
          "Book Authoring",
          "Visual Storytelling"
        ],
        contactLabel: "CONNECT",
        visitLabel: "Visit",
        copyLabel: "Copy",
        copiedToast: "Copied:",
        emailLabel: "Email"
      },
      footer: {
        copyright: "© 2026 HÜSEYİN TUNCA"
      }
    }
  }
};
