/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProductCategory } from './types';

export type Language = 'fr' | 'ar' | 'en' | 'zgh';

export interface LocalizedProduct {
  id: string;
  title: string;
  category: ProductCategory;
  woodEssence: string;
  price?: string;
  finish: string;
  description: string;
  craftNote: string;
  imageUrl: string;
}

export interface LocalizedEssence {
  id: string;
  name: string;
  origin: string;
  tone: string;
  swatchColor: string;
  characteristics: string;
  idealUses: string;
}

export interface SiteTranslation {
  dir: 'ltr' | 'rtl';
  nav: {
    introduction: string;
    creations: string;
    savoirFaire: string;
    contact: string;
    order: string;
    languageButton: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    backToTopLabel: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    description: string;
    discover: string;
  };
  intro: {
    kicker: string;
    title: string;
    dropCap: string;
    p1AfterDropCapBeforeBrand: string;
    brandName: string;
    p1AfterBrand: string;
    p2: string;
  };
  showcase: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAriaLabel: string;
    allCategories: string;
    categoryLabels: Record<ProductCategory, string>;
    priceLabel: string;
    finishLabel: string;
    orderQuoteCta: string;
    customOrderNote: string;
    products: LocalizedProduct[];
  };
  craft: {
    kicker: string;
    title: string;
    p1: string;
    p2: string;
    essencesHeading: string;
    idealUsesLabel: string;
    essences: LocalizedEssence[];
  };
  engagement: {
    sceneCaption: string;
    kicker: string;
    title: string;
    p1: string;
    p2: string;
    quote: string;
    quoteAuthor: string;
  };
  footer: {
    brandTitle: string;
    description: string;
    facebookLabel: string;
    instagramLabel: string;
    gsmLabel: string;
    directContactNote: string;
    managerLabel: string;
    copyright: string;
  };
  modal: {
    title: string;
    selectedPiece: string;
    closeLabel: string;
    sentTitle: string;
    sentDescBeforeGsm: string;
    sentDescMiddle: string;
    callCta: string;
    closeBtn: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    messageLabel: string;
    defaultMessage: string;
    productMessagePrefix: string;
    productMessageSuffix: string;
    directLabel: string;
    cancelBtn: string;
    submitBtn: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteTranslation> = {
  fr: {
    dir: 'ltr',
    nav: {
      introduction: 'Introduction',
      creations: 'Créations',
      savoirFaire: 'Savoir-faire',
      contact: 'Contact',
      order: 'Commander',
      languageButton: 'Langue',
      menuOpenLabel: 'Ouvrir le menu',
      menuCloseLabel: 'Fermer le menu',
      backToTopLabel: 'Coopérative TOOG — Retour en haut',
    },
    hero: {
      kicker: 'Coopérative Artisanale · Travail du Bois',
      title: 'Coopérative TOOG',
      subtitle: 'L’art du bois noble façonné à la main',
      description:
        'Ébénisterie, tournage et sculpture sur bois d’oranger, bois d’olivier et bois de noyer — des pièces durables nées du geste patient de nos maîtres artisans.',
      discover: 'Découvrir',
    },
    intro: {
      kicker: 'Introduction',
      title: 'L’Âme du Bois',
      dropCap: 'C',
      p1AfterDropCapBeforeBrand:
        'réée en 2021 pour préserver et faire rayonner les métiers d’art du bois, la ',
      brandName: 'Coopérative TOOG',
      p1AfterBrand:
        ' rassemble des ébénistes, tourneurs et sculpteurs passionnés autour d’une même exigence : sublimer chaque essence sans jamais trahir sa nature.',
      p2: 'Dès la sélection des grumes, chaque pièce — mobilier d’intérieur ou objet de table — unit l’héritage des assemblages traditionnels marocains à la justesse des lignes contemporaines.',
    },
    showcase: {
      kicker: 'Catalogue d’Atelier',
      title: 'Nos Créations en Bois',
      subtitle:
        'Découvrez nos pièces réalisées en bois d’oranger, bois d’olivier et bois de noyer, présentées avec leur description détaillée.',
      filterAriaLabel: 'Filtrer les créations par catégorie',
      allCategories: 'Toutes',
      categoryLabels: {
        Mobilier: 'Mobilier',
        'Arts de la table': 'Arts de la table',
        'Sculpture & Décor': 'Sculpture & Décor',
      },
      priceLabel: 'Prix',
      finishLabel: 'Finition',
      orderQuoteCta: 'Commander / Devis',
      customOrderNote: 'Les produits sur mesure et par commande sont aussi intégrés.',
      products: [
        {
          id: 'chaises-tressees',
          title: 'Chaises Artisanales en Bois & Fibre Tressée',
          category: 'Mobilier',
          woodEssence: 'Bois d’Oranger & Tressage naturel',
          price: '70 DH',
          finish: 'Bois écorcé et poncé à la main',
          description:
            'Assemblées à partir de rondins de bois d’oranger soigneusement écorcés et lissés, ces chaises traditionnelles associent une structure robuste à une assise et un dossier tressés à la main en corde végétale.',
          craftNote:
            'Confort naturel et silhouette authentique, idéales pour un salon, une terrasse couverte ou un espace d’accueil.',
          imageUrl: '/assets/aistudio/chairs_3c05d491.jpeg',
        },
        {
          id: 'table-rondelles',
          title: 'Table d’Appoint Mosaïque en Rondelles de Bois',
          category: 'Mobilier',
          woodEssence: 'Bois d’Oranger & Bois d’Olivier',
          price: '200 DH',
          finish: 'Ponçage fin mat',
          description:
            'Une table d’appoint ronde au plateau composé de rondelles de bois tranchées perpendiculairement au fil, révélant les cernes de croissance naturels de chaque branche sur un piètement tripode stable.',
          craftNote:
            'Pièce polyvalente pouvant servir de guéridon, table basse d’appoint ou tabouret sculptural.',
          imageUrl: '/assets/aistudio/table_6c9b09a8.jpeg',
        },
        {
          id: 'porte-manteau',
          title: 'Porte-Manteau Arbre sur Pied',
          category: 'Mobilier',
          woodEssence: 'Bois d’Oranger naturel',
          price: '175 DH',
          finish: 'Bois brut lissé à la main',
          description:
            'Taillé dans une tige droite de bois d’oranger conservant son galbe organique, ce porte-manteau sur pied est doté de patères chevillées en biais pour suspendre manteaux, chapeaux et sacs.',
          craftNote:
            'Chaque branche conserve une courbure singulière faisant de chaque exemplaire une pièce unique.',
          imageUrl: '/assets/aistudio/hanger_4fb7d0ea.jpeg',
        },
        {
          id: 'miroir-rondelles',
          title: 'Miroir Rond en Rondelles de Bois',
          category: 'Sculpture & Décor',
          woodEssence: 'Bois d’Olivier & Bois d’Oranger',
          price: '250 DH',
          finish: 'Bois naturel brut',
          description:
            'Un miroir circulaire ceinturé d’une couronne de coupes de bois juxtaposées à la main. La variété des diamètres et des cernes concentriques crée un relief chaleureux et organique autour du verre.',
          craftNote:
            'Accroche murale discrète intégrée au dos pour une pose immédiate dans une entrée ou un séjour.',
          imageUrl: '/assets/aistudio/mirror_6781c6c9.jpeg',
        },
        {
          id: 'plateaux-bol',
          title: 'Plateaux & Coupelle en Noyer et Olivier',
          category: 'Arts de la table',
          woodEssence: 'Bois de Noyer & Bois d’Olivier',
          price: 'Plats : 40 à 75 DH · Plateaux : 140 à 175 DH',
          finish: 'Finition mate au toucher naturel',
          description:
            'Ensemble de service composé de plateaux rectangulaires creusés dans le bois de noyer, d’un plateau allongé en bois d’olivier veiné et d’une coupelle ronde tournée aux parois fines.',
          craftNote:
            'Parfait pour la présentation à table, le service du thé ou l’aménagement décoratif.',
          imageUrl: '/assets/aistudio/plates_90f17a51.jpeg',
        },
        {
          id: 'ustensiles-cuisine',
          title: 'Ustensiles & Cuillères de Cuisine Sculptés',
          category: 'Arts de la table',
          woodEssence: 'Bois d’Oranger, Olivier & Noyer',
          price: 'De 6 à 30 DH',
          finish: 'Bois poli sans vernis chimique',
          description:
            'Assortiment complet d’ustensiles façonnés à la main : cuillères de service, louche creusée, spatules plates, fourchette à salade et cuillère à miel tournée dans les trois essences de la coopérative.',
          craftNote:
            'Doux pour les revêtements de cuisson et agréables en main pour la cuisine quotidienne.',
          imageUrl: '/assets/aistudio/spoons_5913b9b5.jpeg',
        },
        {
          id: 'rouleau-patisserie',
          title: 'Rouleau à Pâtisserie Tourné en Bois d’Oranger',
          category: 'Arts de la table',
          woodEssence: 'Bois d’Oranger massif',
          finish: 'Ponçage soyeux apte au contact alimentaire',
          description:
            'Tourné d’une seule pièce dans du bois d’oranger blond au grain particulièrement serré, ce rouleau traditionnel offre un équilibre idéal et des poignées arrondies ergonomiques.',
          craftNote:
            'Le bois d’oranger, dense et non poreux, convient parfaitement à la pâtisserie et au travail de la pâte.',
          imageUrl: '/assets/aistudio/doughroller_26e148d6.jpeg',
        },
      ],
    },
    craft: {
      kicker: 'Matières & Geste',
      title: 'Des Essences d’Exception',
      p1: 'Chaque bois réagit différemment à l’outil, à la lumière et au temps. Notre coopérative travaille exclusivement des essences nobles séchées naturellement, choisies pour leur densité, leur parfum et la singularité de leur veinage.',
      p2: 'Sélectionnez une essence ci-contre pour découvrir son origine, sa teinte naturelle et les créations auxquelles elle est destinée.',
      essencesHeading: 'Essences Travaillées',
      idealUsesLabel: 'Usages privilégiés :',
      essences: [
        {
          id: 'oranger',
          name: "Bois d'Oranger",
          origin: 'Vergers & terroirs du Maroc',
          tone: 'Blond doré & grain très fin',
          swatchColor: '#C99A5B',
          characteristics:
            'Bois clair, dense et remarquablement homogène au grain serré, prisé pour sa netteté au ciseau, sa finesse en marqueterie et la douceur de son poli.',
          idealUses: 'Chaises tournées, porte-manteaux, rouleaux à pâtisserie et objets d’art.',
        },
        {
          id: 'olivier',
          name: 'Bois d’Olivier',
          origin: 'Plateaux du Sud & Saïss',
          tone: 'Ocre chaleureux & marbrures sombres',
          swatchColor: '#B88954',
          characteristics:
            'Bois extrêmement dur à croissance lente, naturellement hygiénique et doté de dessins organiques uniques sur chaque coupe.',
          idealUses: 'Plateaux de présentation, miroirs en rondelles, cuillères sculptées et ustensiles.',
        },
        {
          id: 'noyer',
          name: 'Bois de Noyer',
          origin: 'Vallées de l’Atlas',
          tone: 'Brun profond & grain satiné',
          swatchColor: '#5C3D2E',
          characteristics:
            'Bois noble au veinage expressif qui révèle une patine soyeuse sous l’huile naturelle et le ponçage fin.',
          idealUses: 'Plateaux creusés, coupelles tournées, ustensiles et pièces de mobilier.',
        },
      ],
    },
    engagement: {
      sceneCaption: 'Étude volumétrique — Pièces artisanales en bois tourné et sculpté',
      kicker: 'Engagement Coopératif',
      title: 'Un Artisanat Durable et Solidaire',
      p1: 'En choisissant la Coopérative TOOG, ancrée dans la région d’Ait Ourir, vous soutenez directement le travail d’artisans locaux, la transmission d’un savoir-faire manuel authentique et une gestion responsable des ressources forestières.',
      p2: 'Nous réalisons également des pièces sur mesure pour les particuliers, les hôtels, les riads et les architectes d’intérieur.',
      quote:
        '« Le bois garde la mémoire de l’arbre et de la main qui l’a poli ; notre rôle est de révéler cette beauté avec patience et respect. »',
      quoteAuthor: '— Les Artisans de la Coopérative TOOG',
    },
    footer: {
      brandTitle: 'Coopérative TOOG',
      description:
        'Artisanat du bois noble — ébénisterie fine, sculpture et créations sur mesure en bois d’oranger, bois d’olivier et bois de noyer.',
      facebookLabel: 'Facebook',
      instagramLabel: 'Instagram',
      gsmLabel: 'GSM',
      directContactNote:
        'Pour toute communication ou volonté d’achat directe avec le responsable de la coopérative appelez le numéro au dessus.',
      managerLabel: 'Responsable de la coopérative :',
      copyright: '© 2026 Coopérative TOOG · Artisanat du Bois',
    },
    modal: {
      title: 'Contacter la Coopérative TOOG',
      selectedPiece: 'Pièce sélectionnée',
      closeLabel: 'Fermer la fenêtre',
      sentTitle: 'Demande préparée',
      sentDescBeforeGsm:
        'Pour un échange immédiat avec nos artisans, appelez ou écrivez directement sur le GSM ',
      sentDescMiddle: ' ou sur Instagram ',
      callCta: 'Appeler +212 655662102',
      closeBtn: 'Fermer',
      nameLabel: 'Nom complet',
      namePlaceholder: 'Votre nom',
      phoneLabel: 'Téléphone / GSM',
      phonePlaceholder: '+212 6...',
      messageLabel: 'Message',
      defaultMessage:
        'Bonjour Coopérative TOOG, je souhaite échanger au sujet d’une commande sur mesure.',
      productMessagePrefix:
        'Bonjour Coopérative TOOG, je souhaite obtenir un devis et les délais de fabrication pour la pièce « ',
      productMessageSuffix: ' ».',
      directLabel: 'Direct : +212 655662102',
      cancelBtn: 'Annuler',
      submitBtn: 'Envoyer',
    },
  },

  ar: {
    dir: 'rtl',
    nav: {
      introduction: 'مقدمة',
      creations: 'إبداعاتنا',
      savoirFaire: 'الحرفية',
      contact: 'تواصل معنا',
      order: 'اطلب الآن',
      languageButton: 'Langue',
      menuOpenLabel: 'فتح القائمة',
      menuCloseLabel: 'إغلاق القائمة',
      backToTopLabel: 'تعاونية TOOG — العودة للأعلى',
    },
    hero: {
      kicker: 'تعاونية حرفية · صناعة الخشب التقليدية',
      title: 'تعاونية TOOG',
      subtitle: 'فن الخشب النبيل المصنوع يدوياً',
      description:
        'النجارة الفنية والخراطة والنحت على خشب الليمون (البرتقال) وخشب الزيتون وخشب الجوز — قطع متينة وُلدت من صبر وإتقان حرفيينا.',
      discover: 'اكتشف',
    },
    intro: {
      kicker: 'مقدمة',
      title: 'روح الخشب',
      dropCap: 'ت',
      p1AfterDropCapBeforeBrand: 'أسست ',
      brandName: 'تعاونية TOOG',
      p1AfterBrand:
        ' سنة 2021 للحفاظ على حرف فنون الخشب وإشعاعها، وتجمع نخبة من النجارين والخراطين والنحاتين الشغوفين حول هدف واحد: إبراز جمال كل نوع من الخشب دون المساس بطبيعته الأصيلة.',
      p2: 'منذ اختيار الجذوع، تجمع كل قطعة — سواء كانت أثاثاً داخلياً أو أواني مائدة أو تحفاً فنية — بين إرث التجميع المغربي التقليدي ودقة الخطوط المعاصرة.',
    },
    showcase: {
      kicker: 'كتالوج الورشة',
      title: 'إبداعاتنا الخشبية',
      subtitle:
        'اكتشفوا قطعنا المصنوعة من خشب البرتقال وخشب الزيتون وخشب الجوز مع وصف تفصيلي لكل منتج.',
      filterAriaLabel: 'تصفية الإبداعات حسب الفئة',
      allCategories: 'الكل',
      categoryLabels: {
        Mobilier: 'الأثاث',
        'Arts de la table': 'فنون المائدة',
        'Sculpture & Décor': 'النحت والديكور',
      },
      priceLabel: 'السعر',
      finishLabel: 'التشطيب',
      orderQuoteCta: 'طلب / عرض سعر',
      customOrderNote: 'المنتجات المصنوعة حسب المقاس والطلب متوفرة لدينا أيضاً.',
      products: [
        {
          id: 'chaises-tressees',
          title: 'كراسي حرفية من الخشب والألياف المضفرة',
          category: 'Mobilier',
          woodEssence: 'خشب البرتقال وضفائر طبيعية',
          price: '70 درهم',
          finish: 'خشب مقشور ومصقول يدوياً',
          description:
            'مجمعة من جذوع خشب البرتقال المقشورة والمصقولة بعناية، تجمع هذه الكراسي التقليدية بين بنية متينة ومقعد وظهر مضفرين يدوياً بالحبال النباتية.',
          craftNote:
            'راحة طبيعية ومظهر أصيل، مثالية لغرفة الجلوس أو الشرفة المغطاة أو فضاءات الاستقبال.',
          imageUrl: '/assets/aistudio/chairs_3c05d491.jpeg',
        },
        {
          id: 'table-rondelles',
          title: 'طاولة جانبية بفسيفساء شرائح الخشب',
          category: 'Mobilier',
          woodEssence: 'خشب البرتقال وخشب الزيتون',
          price: '200 درهم',
          finish: 'صقل ناعم غير لامع',
          description:
            'طاولة جانبية دائرية بسطح مكون من شرائح خشبية مقطوعة عرضياً لإبراز حلقات النمو الطبيعية لكل غصن، محمولة على ثلاثة أرجل متينة.',
          craftNote:
            'قطعة متعددة الاستخدامات تصلح كطاولة قهوة صغيرة أو طاولة جانبية أو مقعد فني.',
          imageUrl: '/assets/aistudio/table_6c9b09a8.jpeg',
        },
        {
          id: 'porte-manteau',
          title: 'علاقة معاطف عمودية من جذع الشجر',
          category: 'Mobilier',
          woodEssence: 'خشب البرتقال الطبيعي',
          price: '175 درهم',
          finish: 'خشب طبيعي منعم يدوياً',
          description:
            'منحوتة من ساق مستقيمة من خشب البرتقال تحافظ على انسيابها الطبيعي، ومزودة بأوتاد خشبية مائلة لتعليق المعاطف والقبعات والحقائب.',
          craftNote:
            'كل غصن يحتفظ بانحنائه الفريد مما يجعل كل قطعة عملاً استثنائياً لا يتكرر.',
          imageUrl: '/assets/aistudio/hanger_4fb7d0ea.jpeg',
        },
        {
          id: 'miroir-rondelles',
          title: 'مرآة دائرية بإطار شرائح الخشب',
          category: 'Sculpture & Décor',
          woodEssence: 'خشب الزيتون وخشب البرتقال',
          price: '250 درهم',
          finish: 'خشب طبيعي خام',
          description:
            'مرآة دائرية محاطة بإكليل من شرائح الخشب المصفوفة يدوياً. يخلق تنوع الأحجام والحلقات الدائرية بارزاً دافئاً وطبيعياً حول الزجاج.',
          craftNote:
            'مزودة بمثبت خلفي خفي للتعليق الفوري في المدخل أو غرفة المعيشة.',
          imageUrl: '/assets/aistudio/mirror_6781c6c9.jpeg',
        },
        {
          id: 'plateaux-bol',
          title: 'صوانٍ وزبدية من خشب الجوز والزيتون',
          category: 'Arts de la table',
          woodEssence: 'خشب الجوز وخشب الزيتون',
          price: 'الأطباق: 40 إلى 75 درهم · الصواني: 140 إلى 175 درهم',
          finish: 'تشطيب مطفي بملمس طبيعي',
          description:
            'مجموعة تقديم تتكون من صوانٍ مستطيلة منحوتة في خشب الجوز، وصينية طولية من خشب الزيتون المعرق، وزبدية دائرية مخروطة بجدران دقيقة.',
          craftNote:
            'مثالية لتقديم الضيافة والشاي أو كقطع ديكور راقية على المائدة.',
          imageUrl: '/assets/aistudio/plates_90f17a51.jpeg',
        },
        {
          id: 'ustensiles-cuisine',
          title: 'أدوات وملاعق مطبخ منحوتة يدوياً',
          category: 'Arts de la table',
          woodEssence: 'خشب البرتقال والزيتون والجوز',
          price: 'من 6 إلى 30 درهم',
          finish: 'خشب مصقول دون طلاء كيميائي',
          description:
            'تشكيلة متكاملة من الأدوات المصنوعة يدوياً: ملاعق تقديم، مغرفة منحوتة، ملاعق مسطحة، شوكة سلطة وأداة عسل مخروطة من أنواع الخشب الثلاثة للتعاونية.',
          craftNote:
            'لطيفة على أواني الطهي ومريحة في اليد للاستعمال اليومي في المطبخ.',
          imageUrl: '/assets/aistudio/spoons_5913b9b5.jpeg',
        },
        {
          id: 'rouleau-patisserie',
          title: 'مدلاك عجين مخروط من خشب البرتقال',
          category: 'Arts de la table',
          woodEssence: 'خشب البرتقال الصلب',
          finish: 'صقل حريري آمن للغذاء',
          description:
            'مخروط من قطعة واحدة من خشب البرتقال الأشقر ذي الحبيبات المتراصة، يوفر توازناً مثالياً ومقابض دائرية مريحة أثناء العمل.',
          craftNote:
            'خشب البرتقال الكثيف غير المسامي مثالي لتحضير الحلويات وفرد العجين.',
          imageUrl: '/assets/aistudio/doughroller_26e148d6.jpeg',
        },
      ],
    },
    craft: {
      kicker: 'المواد والإتقان',
      title: 'أخشاب استثنائية',
      p1: 'يتفاعل كل نوع من الخشب بشكل فريد مع الأداة والضوء والزمن. تعمل تعاونيتنا حصرياً على أخشاب نبيلة مجففة طبيعياً، مختارة لكثافتها وجمال عروقها.',
      p2: 'اختر نوعاً من الخشب لاكتشاف مصدره ولونه الطبيعي والإبداعات المخصصة له.',
      essencesHeading: 'الأخشاب المعتمدة',
      idealUsesLabel: 'الاستعمالات المفضلة:',
      essences: [
        {
          id: 'oranger',
          name: 'خشب البرتقال',
          origin: 'بساتين ومناطق المغرب',
          tone: 'أشقر ذهبي وعروق دقيقة جداً',
          swatchColor: '#C99A5B',
          characteristics:
            'خشب فاتح وكثيف ومتجانس بحبيبات متراصة، يشتهر بدقته تحت الإزميل ونعومة صقله.',
          idealUses: 'الكراسي المخروطة، علاقات الملابس، مدالك العجين والتحف الفنية.',
        },
        {
          id: 'olivier',
          name: 'خشب الزيتون',
          origin: 'هضاب الجنوب والسايس',
          tone: 'مغري دافئ وعروق داكنة',
          swatchColor: '#B88954',
          characteristics:
            'خشب شديد الصلابة بطيء النمو، صحي بطبيعته ويتميز برسومات عضوية فريدة في كل قطعة.',
          idealUses: 'صواني التقديم، المرايا الخشبية، الملاعق المنحوتة وأدوات المائدة.',
        },
        {
          id: 'noyer',
          name: 'خشب الجوز',
          origin: 'وديان الأطلس',
          tone: 'بني عميق وملمس حريري',
          swatchColor: '#5C3D2E',
          characteristics:
            'خشب نبيل ذو عروق معبرة يكشف عن بريق حريري طبيعي بعد الصقل الدقيق.',
          idealUses: 'الصواني المنحوتة، الأواني المخروطة، أدوات المطبخ وقطع الأثاث.',
        },
      ],
    },
    engagement: {
      sceneCaption: 'دراسة حجمية — قطع حرفية من الخشب المخروط والمنحوت',
      kicker: 'الالتزام التعاوني',
      title: 'حرفية مستدامة وتضامنية',
      p1: 'باختياركم تعاونية TOOG المتجذرة في منطقة أيت أورير، فإنكم تدعمون بشكل مباشر عمل الحرفيين المحليين، ونقل المهارات اليدوية الأصيلة، والتدبير المسؤول للثروات الغابوية.',
      p2: 'كما ننجز قطعاً مخصصة حسب الطلب للأفراد والفنادق والرياضات ومهندسي الديكور الداخلي.',
      quote:
        '« يحتفظ الخشب بذاكرة الشجرة واليد التي صقلته؛ ودورنا هو إظهار هذا الجمال بالصبر والاحترام. »',
      quoteAuthor: '— حرفيو تعاونية TOOG',
    },
    footer: {
      brandTitle: 'تعاونية TOOG',
      description:
        'صناعة الخشب النبيل — نجارة فنية، نحت وإبداعات حسب الطلب من خشب البرتقال وخشب الزيتون وخشب الجوز.',
      facebookLabel: 'فيسبوك',
      instagramLabel: 'إنستغرام',
      gsmLabel: 'الهاتف',
      directContactNote:
        'لأي تواصل أو رغبة في الشراء المباشر مع مسؤول التعاونية، يرجى الاتصال بالرقم أعلاه.',
      managerLabel: 'مسؤول التعاونية:',
      copyright: '© 2026 تعاونية TOOG · صناعة الخشب التقليدية',
    },
    modal: {
      title: 'التواصل مع تعاونية TOOG',
      selectedPiece: 'القطعة المختارة',
      closeLabel: 'إغلاق النافذة',
      sentTitle: 'تم تجهيز الطلب',
      sentDescBeforeGsm: 'للتواصل الفوري مع حرفيينا، يمكنكم الاتصال أو المراسلة عبر الهاتف ',
      sentDescMiddle: ' أو عبر إنستغرام ',
      callCta: 'اتصل على +212 655662102',
      closeBtn: 'إغلاق',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'الاسم الخاص بكم',
      phoneLabel: 'رقم الهاتف / GSM',
      phonePlaceholder: '+212 6...',
      messageLabel: 'الرسالة',
      defaultMessage: 'مرحباً تعاونية TOOG، أرغب في الاستفسار حول طلب قطعة حسب الطلب.',
      productMessagePrefix: 'مرحباً تعاونية TOOG، أود الحصول على عرض سعر ومدة التصنيع لقطعة « ',
      productMessageSuffix: ' ».',
      directLabel: 'اتصال مباشر: +212 655662102',
      cancelBtn: 'إلغاء',
      submitBtn: 'إرسال',
    },
  },

  en: {
    dir: 'ltr',
    nav: {
      introduction: 'Introduction',
      creations: 'Creations',
      savoirFaire: 'Craftsmanship',
      contact: 'Contact',
      order: 'Order',
      languageButton: 'Langue',
      menuOpenLabel: 'Open menu',
      menuCloseLabel: 'Close menu',
      backToTopLabel: 'Cooperative TOOG — Back to top',
    },
    hero: {
      kicker: 'Artisanal Cooperative · Wood Craftsmanship',
      title: 'Cooperative TOOG',
      subtitle: 'The art of noble wood shaped by hand',
      description:
        'Fine joinery, woodturning, and carving in orangewood, olive wood, and walnut — enduring pieces born from the patient gesture of our master artisans.',
      discover: 'Discover',
    },
    intro: {
      kicker: 'Introduction',
      title: 'The Soul of Wood',
      dropCap: 'F',
      p1AfterDropCapBeforeBrand:
        'ounded in 2021 to preserve and celebrate traditional woodcrafts, ',
      brandName: 'Cooperative TOOG',
      p1AfterBrand:
        ' brings together passionate cabinetmakers, woodturners, and carvers around a single standard: elevating every wood essence without ever betraying its natural character.',
      p2: 'From log selection onward, each piece — heirloom furniture, interior accents, or tableware — unites Moroccan traditional joinery heritage with clean contemporary lines.',
    },
    showcase: {
      kicker: 'Workshop Catalog',
      title: 'Our Wood Creations',
      subtitle:
        'Explore our handcrafted pieces in orangewood, olive wood, and walnut, each presented with its detailed artisanal description.',
      filterAriaLabel: 'Filter creations by category',
      allCategories: 'All',
      categoryLabels: {
        Mobilier: 'Furniture',
        'Arts de la table': 'Tableware',
        'Sculpture & Décor': 'Sculpture & Decor',
      },
      priceLabel: 'Price',
      finishLabel: 'Finish',
      orderQuoteCta: 'Order / Quote',
      customOrderNote: 'Custom-made and made-to-order products are also available.',
      products: [
        {
          id: 'chaises-tressees',
          title: 'Handcrafted Wood & Woven Fiber Chairs',
          category: 'Mobilier',
          woodEssence: 'Orangewood & Natural weaving',
          price: '70 DH',
          finish: 'Debarked and hand-sanded wood',
          description:
            'Assembled from carefully debarked and smoothed orangewood rounds, these traditional chairs pair a sturdy frame with a hand-woven natural plant-fiber seat and backrest.',
          craftNote:
            'Natural comfort and authentic silhouette, ideal for a living room, covered terrace, or hospitality space.',
          imageUrl: '/assets/aistudio/chairs_3c05d491.jpeg',
        },
        {
          id: 'table-rondelles',
          title: 'Wood-Slice Mosaic Side Table',
          category: 'Mobilier',
          woodEssence: 'Orangewood & Olive Wood',
          price: '200 DH',
          finish: 'Fine matte sanding',
          description:
            'A round side table featuring a tabletop composed of cross-cut wood slices that reveal each branch’s natural growth rings, supported by three sturdy wooden legs.',
          craftNote:
            'A versatile accent piece suited as a side table, low coffee stand, or sculptural stool.',
          imageUrl: '/assets/aistudio/table_6c9b09a8.jpeg',
        },
        {
          id: 'porte-manteau',
          title: 'Standing Tree Coat Rack',
          category: 'Mobilier',
          woodEssence: 'Natural Orangewood',
          price: '175 DH',
          finish: 'Raw wood hand-smoothed',
          description:
            'Carved from a straight orangewood stem that preserves its organic taper, this freestanding coat rack features angled pegged branches for hanging coats, hats, and bags.',
          craftNote:
            'Each trunk keeps its own natural curve, making every rack a one-of-a-kind piece.',
          imageUrl: '/assets/aistudio/hanger_4fb7d0ea.jpeg',
        },
        {
          id: 'miroir-rondelles',
          title: 'Round Wood-Slice Framed Mirror',
          category: 'Sculpture & Décor',
          woodEssence: 'Olive Wood & Orangewood',
          price: '250 DH',
          finish: 'Natural raw wood',
          description:
            'A circular mirror framed by a hand-arranged crown of cross-cut wood rounds. Varying diameters and concentric growth rings create a warm, organic sculptural border.',
          craftNote:
            'Fitted with a discreet rear wall mount for effortless hanging in an entryway or living space.',
          imageUrl: '/assets/aistudio/mirror_6781c6c9.jpeg',
        },
        {
          id: 'plateaux-bol',
          title: 'Walnut & Olive Serving Trays and Bowl',
          category: 'Arts de la table',
          woodEssence: 'Walnut & Olive Wood',
          price: 'Dishes: 40 to 75 DH · Trays: 140 to 175 DH',
          finish: 'Natural matte tactile finish',
          description:
            'Serving set comprising rectangular trays carved from solid walnut, an elongated veined olive wood tray, and a thin-walled turned round bowl.',
          craftNote:
            'Ideal for table presentation, tea service, or warm decorative styling.',
          imageUrl: '/assets/aistudio/plates_90f17a51.jpeg',
        },
        {
          id: 'ustensiles-cuisine',
          title: 'Hand-Carved Kitchen Utensils & Spoons',
          category: 'Arts de la table',
          woodEssence: 'Orangewood, Olive & Walnut',
          price: 'From 6 to 30 DH',
          finish: 'Polished wood, chemical-free',
          description:
            'Complete assortment of hand-shaped utensils: serving spoons, carved ladle, flat spatulas, salad fork, and turned honey dipper crafted across all three cooperative woods.',
          craftNote:
            'Gentle on cookware surfaces and balanced in the hand for everyday cooking.',
          imageUrl: '/assets/aistudio/spoons_5913b9b5.jpeg',
        },
        {
          id: 'rouleau-patisserie',
          title: 'Turned Orangewood Rolling Pin',
          category: 'Arts de la table',
          woodEssence: 'Solid Orangewood',
          finish: 'Silky food-safe sanding',
          description:
            'Turned from a single piece of fine-grained pale orangewood, this traditional rolling pin delivers balanced weight and ergonomically rounded handles.',
          craftNote:
            'Dense and naturally non-porous orangewood is ideal for pastry making and dough work.',
          imageUrl: '/assets/aistudio/doughroller_26e148d6.jpeg',
        },
      ],
    },
    craft: {
      kicker: 'Materials & Craft',
      title: 'Exceptional Woods',
      p1: 'Every wood responds differently to the chisel, light, and time. Our cooperative works exclusively with naturally seasoned noble woods chosen for their density, warmth, and distinctive grain.',
      p2: 'Select a wood essence opposite to discover its origin, natural tone, and ideal artisanal uses.',
      essencesHeading: 'Woods We Work',
      idealUsesLabel: 'Signature uses:',
      essences: [
        {
          id: 'oranger',
          name: 'Orangewood',
          origin: 'Moroccan orchards & valleys',
          tone: 'Golden blond & ultra-fine grain',
          swatchColor: '#C99A5B',
          characteristics:
            'Light, dense, and remarkably uniform wood with a tight grain, prized for crisp chisel work and a silky smooth finish.',
          idealUses: 'Turned chairs, coat racks, rolling pins, and fine craft objects.',
        },
        {
          id: 'olivier',
          name: 'Olive Wood',
          origin: 'Southern plateaus & Saïss',
          tone: 'Warm ochre & dark marbling',
          swatchColor: '#B88954',
          characteristics:
            'Extremely hard, slow-growing wood that is naturally hygienic and showcases one-of-a-kind swirling patterns in every cut.',
          idealUses: 'Serving trays, wood-slice mirrors, carved spoons, and tableware.',
        },
        {
          id: 'noyer',
          name: 'Walnut Wood',
          origin: 'Atlas Valleys',
          tone: 'Deep brown & satin grain',
          swatchColor: '#5C3D2E',
          characteristics:
            'Noble hardwood with expressive veining that reveals a rich velvety sheen after fine sanding.',
          idealUses: 'Carved trays, turned bowls, kitchen utensils, and furniture pieces.',
        },
      ],
    },
    engagement: {
      sceneCaption: 'Volumetric study — Turned and carved woodcraft pieces',
      kicker: 'Cooperative Commitment',
      title: 'Sustainable & Community Craft',
      p1: 'By choosing Cooperative TOOG, rooted in the Ait Ourir region, you directly support local artisans, the transmission of authentic handcraft heritage, and responsible forest stewardship.',
      p2: 'We also create bespoke pieces for private homes, hotels, riads, and interior architects.',
      quote:
        '“Wood keeps the memory of the tree and the hand that shaped it; our role is to reveal that beauty with patience and respect.”',
      quoteAuthor: '— The Artisans of Cooperative TOOG',
    },
    footer: {
      brandTitle: 'Cooperative TOOG',
      description:
        'Noble wood craftsmanship — fine joinery, carving, and bespoke creations in orangewood, olive wood, and walnut.',
      facebookLabel: 'Facebook',
      instagramLabel: 'Instagram',
      gsmLabel: 'GSM',
      directContactNote:
        'For any communication or direct purchase with the cooperative manager, please call the number above.',
      managerLabel: 'Cooperative Manager:',
      copyright: '© 2026 Cooperative TOOG · Wood Craftsmanship',
    },
    modal: {
      title: 'Contact Cooperative TOOG',
      selectedPiece: 'Selected piece',
      closeLabel: 'Close window',
      sentTitle: 'Inquiry Prepared',
      sentDescBeforeGsm:
        'To speak directly with our artisans, call or message us on GSM ',
      sentDescMiddle: ' or on Instagram ',
      callCta: 'Call +212 655662102',
      closeBtn: 'Close',
      nameLabel: 'Full name',
      namePlaceholder: 'Your name',
      phoneLabel: 'Phone / GSM',
      phonePlaceholder: '+212 6...',
      messageLabel: 'Message',
      defaultMessage:
        'Hello Cooperative TOOG, I would like to discuss a custom woodcraft order.',
      productMessagePrefix:
        'Hello Cooperative TOOG, I would like a quote and lead time for the piece “',
      productMessageSuffix: '”.',
      directLabel: 'Direct: +212 655662102',
      cancelBtn: 'Cancel',
      submitBtn: 'Send',
    },
  },

  zgh: {
    dir: 'ltr',
    nav: {
      introduction: 'ⵜⴰⵣⵡⴰⵔⵜ',
      creations: 'ⵜⵉⵡⵓⵔⵉⵡⵉⵏ',
      savoirFaire: 'ⵜⵓⵙⵙⵏⴰ ⵏ ⵓⴼⵓⵙ',
      contact: 'ⴰⵎⵢⴰⵡⴰⴹ',
      order: 'ⵙⵙⵓⵜⵔ',
      languageButton: 'Langue',
      menuOpenLabel: 'ⵕⵥⵎ ⵜⴰⵍⴳⴰⵎⵜ',
      menuCloseLabel: 'ⵔⴳⵍ ⵜⴰⵍⴳⴰⵎⵜ',
      backToTopLabel: 'ⵜⴰⵎⵙⵎⵓⵏⵜ TOOG — ⵓⵖⵓⵍ ⵙ ⵓⴼⵍⵍⴰ',
    },
    hero: {
      kicker: 'ⵜⴰⵎⵙⵎⵓⵏⵜ ⵏ ⵜⵏⵉⴹⵉ · ⵜⴰⵡⵓⵔⵉ ⵏ ⵓⴽⵛⵛⵓⴹ',
      title: 'ⵜⴰⵎⵙⵎⵓⵏⵜ TOOG',
      subtitle: 'ⵜⴰⵥⵓⵕⵉ ⵏ ⵓⴽⵛⵛⵓⴹ ⴰⵏⴱⵉⵍ ⵉⵜⵜⵓⵙⴽⴰⵔⵏ ⵙ ⵓⴼⵓⵙ',
      description:
        'ⵜⴰⵏⴳⴳⴰⵔⵓⵜ, ⴰⵙⵓⵜⵍ ⴷ ⵓⵏⴳⴰⵔ ⴼ ⵓⴽⵛⵛⵓⴹ ⵏ ⵜⵍⵉⵜⵛⵉⵏⵜ, ⴰⵣⵎⵎⵓⵔ ⴷ ⵜⵙⵡⵉⴽⵜ — ⵜⵉⵖⴰⵡⵙⵉⵡⵉⵏ ⵉⴷⵓⵙⵏ ⵣⵉ ⵜⵡⵓⵔⵉ ⵏ ⵉⵎⵙⵏⵉⴹⵏ ⵏⵏⵖ.',
      discover: 'ⵥⵕ',
    },
    intro: {
      kicker: 'ⵜⴰⵣⵡⴰⵔⵜ',
      title: 'ⵉⵎⴰⵏ ⵏ ⵓⴽⵛⵛⵓⴹ',
      dropCap: 'ⵜ',
      p1AfterDropCapBeforeBrand: 'ⵜⵜⵓⵙⴽⴰⵔ ',
      brandName: 'ⵜⴰⵎⵙⵎⵓⵏⵜ TOOG',
      p1AfterBrand:
        ' ⴳ 2021 ⴰⴼⴰⴷ ⴰⴷ ⵜⵃⴹⵓ ⵜⵉⵏⵉⴹⵉⵡⵉⵏ ⵏ ⵓⴽⵛⵛⵓⴹ, ⵜⵙⵎⵓⵏ ⵉⵎⵙⵏⵉⴹⵏ, ⵉⵎⵙⵙⵓⵜⴰⵍ ⴷ ⵉⵏⴳⴳⴰⵔⵏ ⵉⵙⵎⵓⵔⵙⵏ ⵖⴼ ⵢⴰⵜ ⵜⵓⵜⵜⵔⴰ : ⴰⵙⴼⴰⵍⴽⵉ ⵏ ⴽⵓ ⴰⴽⵛⵛⵓⴹ ⵙ ⵡⴰⵜⵉⴳ ⵏⵏⵙ.',
      p2: 'ⵣⵉ ⵓⵙⵜⴰⵢ ⵏ ⵓⴽⵛⵛⵓⴹ, ⴽⵓ ⵜⴰⵖⴰⵡⵙⴰ — ⵉⵎⴰⵙⵙⵏ ⵏ ⵜⴳⵎⵎⵉ ⵏⵖ ⵉⵎⴰⵙⵙⵏ ⵏ ⵜⴷⴰⴱⵓⵜ — ⵜⵙⵎⵓⵏ ⵜⴰⵎⵢⵓⵔⵜ ⵜⴰⵎⵖⵔⴰⴱⵉⵜ ⵜⴰⵣⴰⵢⴽⵓⵜ ⴷ ⵉⵣⵔⵉⵔⵉⴳⵏ ⵉⵜⵔⴰⵔⵏ.',
    },
    showcase: {
      kicker: 'ⴰⴷⵍⵉⵙ ⵏ ⵜⵙⴰⵡⵔⵜ',
      title: 'ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵏⵏⵖ ⵏ ⵓⴽⵛⵛⵓⴹ',
      subtitle:
        'ⵥⵕⴰⵜ ⵜⵉⵖⴰⵡⵙⵉⵡⵉⵏ ⵏⵏⵖ ⵉⵜⵜⵓⵙⴽⴰⵔⵏ ⵙ ⵓⴽⵛⵛⵓⴹ ⵏ ⵜⵍⵉⵜⵛⵉⵏⵜ, ⴰⵣⵎⵎⵓⵔ ⴷ ⵜⵙⵡⵉⴽⵜ, ⵙ ⵓⴳⵍⴰⵎ ⵏⵏⵙⵏⵜ.',
      filterAriaLabel: 'ⵙⵜⵉ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵙ ⵜⴳⴳⴰⵢⵜ',
      allCategories: 'ⴽⵓⵍⵍⵓ',
      categoryLabels: {
        Mobilier: 'ⵉⵎⴰⵙⵙⵏ ⵏ ⵜⴳⵎⵎⵉ',
        'Arts de la table': 'ⵉⵎⴰⵙⵙⵏ ⵏ ⵜⴷⴰⴱⵓⵜ',
        'Sculpture & Décor': 'ⴰⵏⴳⴰⵔ ⴷ ⵓⵙⴼⴰⵍⴽⵉ',
      },
      priceLabel: 'ⴰⵜⵉⴳ',
      finishLabel: 'ⴰⵙⵎⵓⵜⵜⴳ',
      orderQuoteCta: 'ⵙⵙⵓⵜⵔ / ⴰⵜⵉⴳ',
      customOrderNote: 'ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵙ ⵓⵙⵖⴰⵍ ⴷ ⵜⵓⵜⵜⵔⴰ ⵍⵍⴰⵏⵜ ⴰⵡⴷ ⵏⵜⵜⵏⵜⵉ.',
      products: [
        {
          id: 'chaises-tressees',
          title: 'ⵉⴽⵓⵔⵙⵉⵢⵏ ⵏ ⵓⴽⵛⵛⵓⴹ ⴷ ⵉⵣⴰⴽⴰⵔⵏ ⵉⵥⴹⴰⵏ',
          category: 'Mobilier',
          woodEssence: 'ⴰⴽⵛⵛⵓⴹ ⵏ ⵜⵍⵉⵜⵛⵉⵏⵜ ⴷ ⵓⵥⵟⵟⴰ',
          price: '70 DH',
          finish: 'ⴰⴽⵛⵛⵓⴹ ⵉⵜⵜⵓⵙⵍⵉⵖⵏ ⵙ ⵓⴼⵓⵙ',
          description:
            'ⵜⵜⵓⵙⵎⵓⵏⵏ ⵙ ⵉⴼⵓⵜⴰⵙ ⵏ ⵓⴽⵛⵛⵓⴹ ⵏ ⵜⵍⵉⵜⵛⵉⵏⵜ ⵉⵜⵜⵓⵙⵍⵉⵖⵏ ⵙ ⵓⴼⵓⵙ, ⵙⵎⵓⵏⵏ ⵉⴽⵓⵔⵙⵉⵢⵏ ⴰⴷ ⵜⵓⵙⴽⵉⵡⵜ ⵉⴷⵓⵙⵏ ⴷ ⵓⵙⵖⵉⵎ ⵉⵥⴹⴰⵏ ⵙ ⵉⵣⴰⴽⴰⵔⵏ ⵏ ⵉⵎⵖⴰⵏ.',
          craftNote:
            'ⴰⵙⵓⵏⴼⵓ ⴰⴳⴰⵎⴰⵏ ⴷ ⵓⵙⵏⵓⴱⴳ ⴰⵣⴰⵢⴽⵓ, ⵉⵃⵍⴰ ⵉ ⵜⴳⵎⵎⵉ ⵏⵖ ⵉ ⵓⵙⴰⵢⵙ.',
          imageUrl: '/assets/aistudio/chairs_3c05d491.jpeg',
        },
        {
          id: 'table-rondelles',
          title: 'ⵜⴰⴷⴰⴱⵓⵜ ⵜⴰⵎⵥⵢⴰⵏⵜ ⵙ ⵜⵎⵓⵖⵍⵉ ⵏ ⵜⵔⴰⴳⵉⵏ ⵏ ⵓⴽⵛⵛⵓⴹ',
          category: 'Mobilier',
          woodEssence: 'ⴰⴽⵛⵛⵓⴹ ⵏ ⵜⵍⵉⵜⵛⵉⵏⵜ ⴷ ⵓⵣⵎⵎⵓⵔ',
          price: '200 DH',
          finish: 'ⴰⵙⵍⵉⵖ ⵓⵙⴷⵉⴷ',
          description:
            'ⵜⴰⴷⴰⴱⵓⵜ ⵜⴰⵎⵥⵢⴰⵏⵜ ⵉⴱⴹⴰⵏ ⵖⴼ ⵜⵔⴰⴳⵉⵏ ⵏ ⵓⴽⵛⵛⵓⴹ ⵉⵎⵎⴰⵍⵏ ⵉⵣⵔⵉⵔⵉⴳⵏ ⵉⴳⴰⵎⴰⵏⵏ ⵏ ⵜⴰⴷⴷⴰⴳⵜ, ⵖⴼ ⴽⵕⴰⴹ ⵉⴹⴰⵕⵏ ⵉⴷⵓⵙⵏ.',
          craftNote:
            'ⵜⴰⵖⴰⵡⵙⴰ ⵉⵚⵍⵃⵏ ⴰⴷ ⵜⴳ ⵜⴰⴷⴰⴱⵓⵜ ⵏ ⵍⵇⵀⵡⴰ ⵏⵖ ⴰⵙⵖⵉⵎ ⵏ ⵓⵙⴼⴰⵍⴽⵉ.',
          imageUrl: '/assets/aistudio/table_6c9b09a8.jpeg',
        },
        {
          id: 'porte-manteau',
          title: 'ⴰⵎⵙⵙⵓⴳⵍ ⵏ ⵉⵃⵔⵓⵢⵏ ⵣⵉ ⵜⴰⴷⴷⴰⴳⵜ',
          category: 'Mobilier',
          woodEssence: 'ⴰⴽⵛⵛⵓⴹ ⵏ ⵜⵍⵉⵜⵛⵉⵏⵜ ⴰⴳⴰⵎⴰⵏ',
          price: '175 DH',
          finish: 'ⴰⴽⵛⵛⵓⴹ ⵉⵜⵜⵓⵙⵍⵉⵖⵏ ⵙ ⵓⴼⵓⵙ',
          description:
            'ⵉⵜⵜⵓⵏⴳⴰⵔ ⵣⵉ ⵜⴳⵯⵣⵉⵜ ⵏ ⵓⴽⵛⵛⵓⴹ ⵏ ⵜⵍⵉⵜⵛⵉⵏⵜ ⵉⵃⴹⴰⵏ ⵜⴰⵍⵖⴰ ⵏⵏⵙ ⵜⴰⴳⴰⵎⴰⵏⵜ, ⵙ ⵉⴼⵓⵜⴰⵙ ⵉⵜⵜⵓⵙⵔⵙⵏ ⵉ ⵓⵙⵓⴳⵍ ⵏ ⵉⵃⵔⵓⵢⵏ ⴷ ⵉⵇⴱⴱⴰⵛ.',
          craftNote:
            'ⴽⵓ ⵜⴰⴼⵔⴽⵜ ⵜⵃⴹⴰ ⵜⴰⵍⵖⴰ ⵏⵏⵙ ⵜⴰⵙⵓⵙⴰⵎⵜ ⵉⵙⴽⴰⵔⵏ ⵢⴰⵜ ⵜⵖⴰⵡⵙⴰ ⵓⵔ ⵉⵜⵜⵏⴼⴰⵍⵏ.',
          imageUrl: '/assets/aistudio/hanger_4fb7d0ea.jpeg',
        },
        {
          id: 'miroir-rondelles',
          title: 'ⵜⵉⵙⵉⵜ ⵜⴰⵎⵥⵍⵉⵜ ⵙ ⵜⵔⴰⴳⵉⵏ ⵏ ⵓⴽⵛⵛⵓⴹ',
          category: 'Sculpture & Décor',
          woodEssence: 'ⴰⴽⵛⵛⵓⴹ ⵏ ⵓⵣⵎⵎⵓⵔ ⴷ ⵜⵍⵉⵜⵛⵉⵏⵜ',
          price: '250 DH',
          finish: 'ⴰⴽⵛⵛⵓⴹ ⴰⴳⴰⵎⴰⵏ',
          description:
            'ⵜⵉⵙⵉⵜ ⵜⴰⵎⵥⵍⵉⵜ ⵉⵜⵜⵓⵙⵓⵜⵍⵏ ⵙ ⵜⵔⴰⴳⵉⵏ ⵏ ⵓⴽⵛⵛⵓⴹ ⵉⵜⵜⵓⵙⵔⵙⵏ ⵙ ⵓⴼⵓⵙ. ⴰⵎⵢⴰⵏⴰⵡ ⵏ ⵜⵔⴰⴳⵉⵏ ⵉⴼⴽⴰ ⵢⴰⵏ ⵓⵎⵓⵖ ⵉⵔⵖⴰⵏ ⵉ ⵜⵉⵙⵉⵜ.',
          craftNote:
            'ⵉⵍⵍⴰ ⴳ ⵜⴰⴼⴼⴰ ⵏⵏⵙ ⵓⵎⵙⵙⵓⴳⵍ ⵉ ⵓⵙⵔⵙ ⵖⴼ ⵓⵖⵔⴰⴱ ⵏ ⵜⴳⵎⵎⵉ.',
          imageUrl: '/assets/aistudio/mirror_6781c6c9.jpeg',
        },
        {
          id: 'plateaux-bol',
          title: 'ⵜⵉⵚⵏⵉⵡⵉⵏ ⴷ ⵜⵣⵍⴰⴼⵜ ⵏ ⵜⵙⵡⵉⴽⵜ ⴷ ⵓⵣⵎⵎⵓⵔ',
          category: 'Arts de la table',
          woodEssence: 'ⴰⴽⵛⵛⵓⴹ ⵏ ⵜⵙⵡⵉⴽⵜ ⴷ ⵓⵣⵎⵎⵓⵔ',
          price: 'ⵜⵉⵣⵍⴰⴼⵉⵏ : 40 ⴰⵔ 75 DH · ⵜⵉⵚⵏⵉⵡⵉⵏ : 140 ⴰⵔ 175 DH',
          finish: 'ⴰⵙⵍⵉⵖ ⴰⴳⴰⵎⴰⵏ',
          description:
            'ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵜⵓⵜⵛⵉⵜ ⵉⵍⴰⵏ ⵜⵉⵚⵏⵉⵡⵉⵏ ⵏ ⵓⴽⵛⵛⵓⴹ ⵏ ⵜⵙⵡⵉⴽⵜ, ⵜⴰⵚⵏⵉⵜ ⵏ ⵓⵣⵎⵎⵓⵔ ⴷ ⵜⵣⵍⴰⴼⵜ ⵉⵜⵜⵓⵙⵓⵜⵍⵏ ⵙ ⵜⵥⵓⵕⵉ.',
          craftNote:
            'ⵉⵃⵍⴰ ⵉ ⵓⵙⵏⵓⴱⴳ ⵏ ⵡⴰⵜⴰⵢ ⵏⵖ ⵉ ⵓⵙⴼⴰⵍⴽⵉ ⵏ ⵜⴷⴰⴱⵓⵜ.',
          imageUrl: '/assets/aistudio/plates_90f17a51.jpeg',
        },
        {
          id: 'ustensiles-cuisine',
          title: 'ⵜⵉⵖⵏⵊⴰⵡⵉⵏ ⴷ ⵉⵎⴰⵙⵙⵏ ⵏ ⵓⵏⵡⴰⵍ ⵉⵜⵜⵓⵏⴳⴰⵔⵏ',
          category: 'Arts de la table',
          woodEssence: 'ⵜⴰⵍⵉⵜⵛⵉⵏⵜ, ⴰⵣⵎⵎⵓⵔ ⴷ ⵜⵙⵡⵉⴽⵜ',
          price: 'ⵣⵉ 6 ⴰⵔ 30 DH',
          finish: 'ⴰⴽⵛⵛⵓⴹ ⵉⵜⵜⵓⵙⵍⵉⵖⵏ ⴱⵍⴰ ⵉⵙⴰⴼⴰⵔⵏ',
          description:
            'ⵜⵉⵖⵏⵊⴰⵡⵉⵏ ⵏ ⵓⵙⵎⵓⵜⵜⴳ ⵏ ⵜⵓⵜⵛⵉⵜ ⵉⵜⵜⵓⵏⴳⴰⵔⵏ ⵙ ⵓⴼⵓⵙ ⵣⵉ ⴽⵕⴰⴹ ⵉⴽⵛⵛⵓⴹⵏ ⵏ ⵜⵎⵙⵎⵓⵏⵜ : ⵜⵉⵖⵏⵊⴰⵡⵉⵏ, ⵜⴰⴳⵏⵊⴰⵢⵜ ⵜⴰⵎⵇⵇⵔⴰⵏⵜ ⴷ ⵜⵖⵏⵊⴰⵢⵜ ⵏ ⵜⴰⵎⵎⵏⵜ.',
          craftNote:
            'ⵔⵅⴰⵏ ⵖⴼ ⵉⵎⴰⵙⵙⵏ ⵏ ⵓⵏⵡⴰⵍ ⴷ ⵉⵃⵍⴰⵏ ⵉ ⵜⵡⵓⵔⵉ ⵏ ⴽⵓ ⴰⵙⵙ.',
          imageUrl: '/assets/aistudio/spoons_5913b9b5.jpeg',
        },
        {
          id: 'rouleau-patisserie',
          title: 'ⴰⵎⵣⵍⵓⴳ ⵏ ⵓⵔⴽⵜⵓ ⵙ ⵓⴽⵛⵛⵓⴹ ⵏ ⵜⵍⵉⵜⵛⵉⵏⵜ',
          category: 'Arts de la table',
          woodEssence: 'ⴰⴽⵛⵛⵓⴹ ⵏ ⵜⵍⵉⵜⵛⵉⵏⵜ ⵉⴷⵓⵙⵏ',
          finish: 'ⴰⵙⵍⵉⵖ ⵓⵙⴷⵉⴷ ⵉⵚⵍⵃⵏ ⵉ ⵜⵓⵜⵛⵉⵜ',
          description:
            'ⵉⵜⵜⵓⵙⵓⵜⵍ ⵣⵉ ⵢⴰⵜ ⵜⴳⵣⵣⵓⵎⵜ ⵏ ⵓⴽⵛⵛⵓⴹ ⵏ ⵜⵍⵉⵜⵛⵉⵏⵜ ⵉⵎⵓⵏⵏ, ⵉⴼⴽⴰ ⵜⴰⵣⵎⵔⵜ ⵉⵎⵙⴰⵙⴰⵏ ⴷ ⵉⴼⴰⵙⵙⵏ ⵉⵎⵥⵍⵉⵜⵏ.',
          craftNote:
            'ⴰⴽⵛⵛⵓⴹ ⵏ ⵜⵍⵉⵜⵛⵉⵏⵜ ⵉⴷⵓⵙ ⴷ ⵉⵚⵍⵃ ⵉ ⵓⵙⵎⵓⵜⵜⴳ ⵏ ⵓⵔⴽⵜⵓ ⴷ ⵜⵃⵍⴰⵡⵉⵏ.',
          imageUrl: '/assets/aistudio/doughroller_26e148d6.jpeg',
        },
      ],
    },
    craft: {
      kicker: 'ⵜⵉⵎⵜⵜⵉⵡⵉⵏ ⴷ ⵓⴼⵓⵙ',
      title: 'ⵉⴽⵛⵛⵓⴹⵏ ⵉⵙⵓⵙⴰⵎⵏ',
      p1: 'ⴽⵓ ⴰⴽⵛⵛⵓⴹ ⵉⵜⵜⵎⵢⴰⵡⴰⴹ ⵙ ⵓⴱⵔⵉⴷ ⵏⵏⵙ ⴷ ⵉⵎⴰⵙⵙⵏ ⴷ ⵜⵉⴼⴰⵡⵜ. ⵜⴰⵎⵙⵎⵓⵏⵜ ⵏⵏⵖ ⵜⵙⵡⵓⵔⵉ ⵖⴼ ⵉⴽⵛⵛⵓⴹⵏ ⵉⵏⴱⵉⵍⵏ ⵉⵣⵡⴰⵏ ⵙ ⵜⵖⴰⵔⴰⵙⵜ ⵜⴰⴳⴰⵎⴰⵏⵜ.',
      p2: 'ⵙⵜⵉ ⵢⴰⵏ ⵓⴽⵛⵛⵓⴹ ⴰⴼⴰⴷ ⴰⴷ ⵜⵉⵙⵉⵏⴷ ⴰⵖⴱⴰⵍⵓ ⵏⵏⵙ, ⴰⴽⵍⵓ ⵏⵏⵙ ⴷ ⵜⵡⵓⵔⵉⵡⵉⵏ ⵏⵏⵙ.',
      essencesHeading: 'ⵉⴽⵛⵛⵓⴹⵏ ⵉⵜⵜⵓⵙⵡⵓⵔⵉⵏ',
      idealUsesLabel: 'ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵉⵃⵍⴰⵏ :',
      essences: [
        {
          id: 'oranger',
          name: 'ⴰⴽⵛⵛⵓⴹ ⵏ ⵜⵍⵉⵜⵛⵉⵏⵜ',
          origin: 'ⵉⴼⵔⴳⴰⵏ ⵏ ⵍⵎⵖⵔⵉⴱ',
          tone: 'ⴰⵡⵔⴰⵖ ⵉⵙⴼⵓⵍⴽⵉⵏ ⴷ ⵓⵥⵟⵟⴰ ⵓⵙⴷⵉⴷ',
          swatchColor: '#C99A5B',
          characteristics:
            'ⴰⴽⵛⵛⵓⴹ ⵉⴼⵙⵓⵙⵏ, ⵉⴷⵓⵙⵏ ⴷ ⵉⵎⵓⵏⵏ, ⵉⵜⵜⵓⵙⵙⵏ ⵙ ⵜⴷⵓⵙⵉ ⵏⵏⵙ ⵖⴼ ⵓⵎⵣⵍⵓⴳ ⴷ ⵓⵏⴳⴰⵔ ⵓⵙⴷⵉⴷ.',
          idealUses: 'ⵉⴽⵓⵔⵙⵉⵢⵏ, ⵉⵎⵙⵙⵓⴳⵍⵏ ⵏ ⵉⵃⵔⵓⵢⵏ, ⴰⵎⵣⵍⵓⴳ ⵏ ⵓⵔⴽⵜⵓ ⴷ ⵜⵉⵥⵓⵕⵉⵡⵉⵏ.',
        },
        {
          id: 'olivier',
          name: 'ⴰⴽⵛⵛⵓⴹ ⵏ ⵓⵣⵎⵎⵓⵔ',
          origin: 'ⵉⵣⴰⵖⴰⵔⵏ ⵏ ⵓⵏⵥⵓⵍ ⴷ ⵙⴰⵢⵙ',
          tone: 'ⴰⵎⵖⵔⵉ ⵉⵔⵖⴰⵏ ⴷ ⵉⵣⵔⵉⵔⵉⴳⵏ ⵉⴱⵔⴽⴰⵏⵏ',
          swatchColor: '#B88954',
          characteristics:
            'ⴰⴽⵛⵛⵓⴹ ⵉⵇⵇⵓⵔⵏ ⵉⵜⵜⵉⵎⵖⵓⵔⵏ ⵙ ⵜⵎⵍⵍⴰ, ⵉⵚⵃⴰ ⵉ ⵜⵓⵜⵛⵉⵜ ⴷ ⵉⵍⴰ ⵉⵣⵔⵉⵔⵉⴳⵏ ⵓⵔ ⵉⵜⵜⵏⴼⴰⵍⵏ.',
          idealUses: 'ⵜⵉⵚⵏⵉⵡⵉⵏ ⵏ ⵜⵓⵜⵛⵉⵜ, ⵜⵉⵙⵉⵜⵉⵏ, ⵜⵉⵖⵏⵊⴰⵡⵉⵏ ⴷ ⵉⵎⴰⵙⵙⵏ.',
        },
        {
          id: 'noyer',
          name: 'ⴰⴽⵛⵛⵓⴹ ⵏ ⵜⵙⵡⵉⴽⵜ',
          origin: 'ⵉⵙⴰⴼⴼⵏ ⵏ ⵡⴰⵟⵍⴰⵚ',
          tone: 'ⴰⴱⵔⴽⴰⵏ ⵉⵔⵖⴰⵏ ⴷ ⵓⵙⵍⵉⵖ ⴰⵙⵎⵓⵜⵜⴳ',
          swatchColor: '#5C3D2E',
          characteristics:
            'ⴰⴽⵛⵛⵓⴹ ⴰⵏⴱⵉⵍ ⵉⵍⴰⵏ ⵉⵣⵔⵉⵔⵉⴳⵏ ⵉⴼⵓⵍⴽⵉⵏ ⵉⵎⵎⴰⵍⵏ ⴰⴼⴰ ⵏⵏⵙ ⴷⴼⴼⵉⵔ ⵓⵙⵍⵉⵖ ⵓⵙⴷⵉⴷ.',
          idealUses: 'ⵜⵉⵚⵏⵉⵡⵉⵏ ⵉⵜⵜⵓⵏⴳⴰⵔⵏ, ⵜⵉⵣⵍⴰⴼⵉⵏ, ⵉⵎⴰⵙⵙⵏ ⴷ ⵜⴳⵎⵎⵉ.',
        },
      ],
    },
    engagement: {
      sceneCaption: 'ⵜⵉⵖⵔⵉ ⵏ ⵓⴱⵍⵖ — ⵜⵉⵖⴰⵡⵙⵉⵡⵉⵏ ⵏ ⵓⴽⵛⵛⵓⴹ ⵉⵜⵜⵓⵙⵓⵜⵍⵏ',
      kicker: 'ⵜⴰⵡⵓⵔⵉ ⵜⴰⵎⵙⵎⵓⵏⵜ',
      title: 'ⵜⴰⵏⵉⴹⵉ ⵜⴰⵎⵙⵓⵍⵜ ⴷ ⵜⵎⵢⴰⵡⴰⵙⵜ',
      p1: 'ⵙ ⵓⵙⵜⴰⵢ ⵏ ⵜⵎⵙⵎⵓⵏⵜ TOOG ⵉⵍⵍⴰⵏ ⴳ ⵜⵎⵏⴰⴹⵜ ⵏ ⴰⵢⵜ ⵓⵔⵉⵔ, ⵜⵜⴰⵡⵙⵎ ⵙ ⵜⵎⵓⵖⵍⵉ ⵜⵓⵙⵔⵉⴷⵜ ⵉ ⵉⵎⵙⵏⵉⴹⵏ ⵏ ⵜⵎⵏⴰⴹⵜ, ⴰⵣⵣⵔⴰⵢ ⵏ ⵜⵓⵙⵙⵏⴰ ⵏ ⵓⴼⵓⵙ ⴷ ⵓⵃⵟⵟⵓ ⵏ ⵜⴰⴳⴰⵏⵉⵏ.',
      p2: 'ⵏⵙⴽⴰⵔ ⴰⵡⴷ ⵜⵉⵖⴰⵡⵙⵉⵡⵉⵏ ⵙ ⵜⵓⵜⵜⵔⴰ ⵉ ⵎⵉⴷⴷⵏ, ⵉⵙⵏⵙⵓⵜⵏ, ⵉⵔⵉⵢⴰⴹⵏ ⴷ ⵉⵎⵙⴽⴰⵔⵏ ⵏ ⵓⴳⵏⵙⵓ.',
      quote:
        '« ⴰⴽⵛⵛⵓⴹ ⵉⵃⵟⵟⴰ ⵜⴰⵎⴽⵜⵉⵜ ⵏ ⵜⴰⴷⴷⴰⴳⵜ ⴷ ⵓⴼⵓⵙ ⵉ ⵜ ⵉⵙⵍⵉⵖⵏ ; ⵜⴰⵡⵓⵔⵉ ⵏⵏⵖ ⵜⴳⴰ ⴰⵙⴼⴰⵍⴽⵉ ⵏⵏⵙ ⵙ ⵓⵙⵉⴳⴳⵍ ⴷ ⵓⵣⵔⴰⴽ. »',
      quoteAuthor: '— ⵉⵎⵙⵏⵉⴹⵏ ⵏ ⵜⵎⵙⵎⵓⵏⵜ TOOG',
    },
    footer: {
      brandTitle: 'ⵜⴰⵎⵙⵎⵓⵏⵜ TOOG',
      description:
        'ⵜⴰⵏⵉⴹⵉ ⵏ ⵓⴽⵛⵛⵓⴹ ⴰⵏⴱⵉⵍ — ⵜⴰⵏⴳⴳⴰⵔⵓⵜ ⵜⵓⵙⴷⵉⴷⵜ, ⴰⵏⴳⴰⵔ ⴷ ⵜⵡⵓⵔⵉⵡⵉⵏ ⵙ ⵜⵓⵜⵜⵔⴰ ⴼ ⵜⵍⵉⵜⵛⵉⵏⵜ, ⴰⵣⵎⵎⵓⵔ ⴷ ⵜⵙⵡⵉⴽⵜ.',
      facebookLabel: 'ⴼⵉⵙⴱⵓⴽ',
      instagramLabel: 'ⵉⵏⵙⵜⴰⴳⵔⴰⵎ',
      gsmLabel: 'GSM',
      directContactNote:
        'ⵉ ⵓⵎⵢⴰⵡⴰⴹ ⵏⵖ ⵜⵓⵜⵜⵔⴰ ⵏ ⵜⵎⵙⵖⵉⵡⵜ ⵜⵓⵙⵔⵉⴷⵜ ⴷ ⵓⵎⵙⵜⴳⴳⴰⵔ ⵏ ⵜⵎⵙⵎⵓⵏⵜ, ⵖⵔⴰⵜ ⵉ ⵓⵟⵟⵓⵏ ⵉⵍⵍⴰⵏ ⴰⴼⵍⵍⴰ.',
      managerLabel: 'ⴰⵎⵙⵜⴳⴳⴰⵔ ⵏ ⵜⵎⵙⵎⵓⵏⵜ :',
      copyright: '© 2026 ⵜⴰⵎⵙⵎⵓⵏⵜ TOOG · ⵜⴰⵏⵉⴹⵉ ⵏ ⵓⴽⵛⵛⵓⴹ',
    },
    modal: {
      title: 'ⴰⵎⵢⴰⵡⴰⴹ ⴷ ⵜⵎⵙⵎⵓⵏⵜ TOOG',
      selectedPiece: 'ⵜⴰⵖⴰⵡⵙⴰ ⵉⵜⵜⵓⵙⵜⴰⵢⵏ',
      closeLabel: 'ⵔⴳⵍ',
      sentTitle: 'ⵜⵓⵜⵜⵔⴰ ⵜⵎⵓⵜⵜⴳ',
      sentDescBeforeGsm: 'ⵉ ⵓⵎⵢⴰⵡⴰⴹ ⵓⵙⵔⵉⴷ ⴷ ⵉⵎⵙⵏⵉⴹⵏ ⵏⵏⵖ, ⵖⵔⴰⵜ ⵏⵖ ⴰⵔⴰⵜ ⵖⴼ GSM ',
      sentDescMiddle: ' ⵏⵖ ⵖⴼ Instagram ',
      callCta: 'ⵖⵔ +212 655662102',
      closeBtn: 'ⵔⴳⵍ',
      nameLabel: 'ⵉⵙⵎ ⵓⵎⵎⵉⴷ',
      namePlaceholder: 'ⵉⵙⵎ ⵏⵏⵓⵏ',
      phoneLabel: 'ⵓⵟⵟⵓⵏ / GSM',
      phonePlaceholder: '+212 6...',
      messageLabel: 'ⵜⴰⴱⵔⴰⵜ',
      defaultMessage: 'ⴰⵣⵓⵍ ⵜⴰⵎⵙⵎⵓⵏⵜ TOOG, ⵔⵉⵖ ⴰⴷ ⵙⴰⵡⵍⵖ ⵖⴼ ⵢⴰⵜ ⵜⵓⵜⵜⵔⴰ ⵏ ⵓⴽⵛⵛⵓⴹ.',
      productMessagePrefix: 'ⴰⵣⵓⵍ ⵜⴰⵎⵙⵎⵓⵏⵜ TOOG, ⵔⵉⵖ ⴰⵜⵉⴳ ⴷ ⵜⵎⵉⵣⴰⵔⵜ ⵏ ⵜⵡⵓⵔⵉ ⵉ « ',
      productMessageSuffix: ' ».',
      directLabel: 'ⵓⵙⵔⵉⴷ : +212 655662102',
      cancelBtn: 'ⵙⵔ',
      submitBtn: 'ⴰⵣⵏ',
    },
  },
};
