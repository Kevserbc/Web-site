export const siteConfig = {
    companyName: "Örnek Teknoloji A.Ş.",
    slogan: "Teknolojide Güvenin Adı",
    logo: "/images/logo.png",
    
    contact: {
        title: "İletişim",
        description: "Size en hızlı şekilde dönüş yapabilmemiz için aşağıdaki formu doldurabilir veya bizi doğrudan arayabilirsiniz.",
    },

    menu: [
        { name: "Ana Sayfa", link: "/" },
        { name: "Hakkımızda", link: "/about" },
        { name: "Şubelerimiz", link: "/subeler" },
        { name: "İletişim", link: "/contact" },
    ],
    
    heroSlides: [
        {
            title: "Kurumsal Güven ve İnovasyon",
            description: "Stratejik danışmanlık ile geleceğe hazır olun. Dijital dönüşümde lider ortağınız.",
            buttonText: "Hizmetlerimizi Keşfet",
            buttonLink: "#services",
        },
        {
            title: "Dijital Dönüşümde Lideriniz",
            description: "Sektördeki tecrübemiz ve uzman ekibimizle size özel, ölçeklenebilir çözümler sunuyoruz.",
            buttonText: "Projelerimize Göz At",
            buttonLink: "/about", // Hakkımızda sayfasını gösterelim
        },
        {
            title: "Kurumsal Kimliğinizi Güçlendirin",
            description: "Markanızı dijitalde büyütmek için profesyonel destek ve güçlü teknolojik altyapı alın.",
            buttonText: "İletişime Geçin",
            buttonLink: "/contact",
        },
    ],
    
    branches: [
        {
            name: "İstanbul Şubesi",
            address: "Büyükdere Cad. No:173, Levent, 34394 İstanbul",
            location: "Levent, İstanbul",
            phone: "+90 212 123 4567",
        },
        {
            name: "Ankara Şubesi",
            address: "Kızılay Sok. No:5, Çankaya, 06680 Ankara",
            location: "Kızılay, Ankara",
            phone: "+90 312 765 4321",
        },
        {
            name: "İzmir Şubesi",
            address: "Alsancak Meydanı, Konak, 35220 İzmir",
            location: "Alsancak, İzmir",
            phone: "+90 232 654 3210",
        },
        // Örnek olarak diğer şubeler
        {
            name: "Adana Şubesi",
            address: "Çukurova Bölgesi, Adana",
            location: "Çukurova, Adana",
            phone: "+90 322 111 2233",
        },
    ],
    
    services: [
        {
            title: "Kurumsal Web Yazılımı",
            description: "Ölçeklenebilir, güvenli ve kurum kimliğinize uygun modern web platformları geliştiriyoruz.",
        },
        {
            title: "Bulut Teknolojileri & Altyapı",
            description: "Azure, AWS ve Google Cloud tabanlı güvenli altyapı kurulumu, yönetimi ve optimizasyonu.",
        },
        {
            title: "BT Danışmanlığı",
            description: "Dijital dönüşüm stratejileri, siber güvenlik ve iş süreçleri optimizasyonu danışmanlığı.",
        },
    ],
    
    about: {
        title: "Hakkımızda",
        description: [
            "Örnek Teknoloji A.Ş., 1998 yılından bu yana müşterilerine yenilikçi ve güvenilir BT çözümleri sunan köklü bir teknoloji firmasıdır. Sektördeki 25 yılı aşkın tecrübemizle, büyük ölçekli kurumlara özel çözümler geliştiriyoruz.",
            "Misyonumuz, sektördeki en iyi uygulamaları benimseyerek müşterilerimizin iş sürekliliğini ve rekabet gücünü maksimize etmektir. Her projede mükemmeliyetçi bir yaklaşımla, teknolojiyi iş hedeflerinizle buluşturuyoruz.",
            "Vizyonumuz, Türkiye'nin lider kurumsal teknoloji sağlayıcısı olmak ve geliştirdiğimiz özgün çözümlerle uluslararası pazarda güçlü bir varlık göstermektir. Geleceği birlikte inşa ediyoruz."
        ],
        image: "/images/about-us-modern.jpg", // Varsayımsal resim yolu
        references: [
            {
                name: "Ahmet Yılmaz",
                title: "CEO, Büyük Holding A.Ş.",
                comment: "Örnek Teknoloji, tüm altyapı geçiş sürecimizde profesyonel ve güvenilir bir partner oldu. İşbirliğimizden son derece memnunuz ve teknik yeterliliklerine hayran kaldık."
            },
            {
                name: "Elif Kara",
                title: "Genel Müdür Yardımcısı, Finans Bank",
                comment: "Verdiğimiz projelerde zamanında teslimat ve üstün kalite her zaman öncelikleri oldu. Şirketimiz için stratejik ve vazgeçilmez bir iş ortağı."
            },
            {
                name: "Hasan Bilgin",
                title: "BT Direktörü, Enerji Grubu",
                comment: "Sistem entegrasyonu konusundaki derin uzmanlıkları ile karmaşık süreçlerimizi sorunsuz bir şekilde yönettiler. Güvenilirlikleri ve çözüm odaklı yaklaşımları tartışılmaz."
            },
        ],
    },
};

