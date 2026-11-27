export type Locale = 'en' | 'ar';

export type EnquiryType = 'shop' | 'order' | 'event' | 'other';

export interface Flavour {
  id: 'chocolate' | 'zaatar';
  name: string;
  nameAlt: string;
  description: string;
  tags: string[];
}

export interface Content {
  nav: { flavours: string; shops: string; order: string; contact: string; cta: string; langSwitch: string };
  hero: { kicker: string; titleTop: string; titleBottom: string; lead: string; primary: string; secondary: string; badges: string[] };
  marquee: string[];
  flavours: { title: string; lead: string; items: Flavour[]; cta: string };
  shops: { title: string; lead: string; points: { title: string; body: string }[]; cta: string };
  steps: { title: string; items: { title: string; body: string }[] };
  contact: {
    title: string;
    lead: string;
    form: {
      name: string;
      phone: string;
      phoneHint: string;
      type: string;
      types: Record<EnquiryType, string>;
      products: string;
      productOptions: { croissants: string; cupcakes: string };
      quantity: string;
      quantityHint: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      required: string;
    };
    errors: { name: string; phone: string; products: string; message: string; network: string };
    success: { title: string; body: string; whatsapp: string; instagram: string; copy: string; copied: string; again: string };
    channels: { instagram: string; whatsapp: string; phone: string; email: string; location: string; locationValue: string };
    messageHeader: string;
  };
  footer: { tagline: string; rights: string };
}

const en: Content = {
  nav: { flavours: 'Flavours', shops: 'For shops', order: 'How to order', contact: 'Contact', cta: 'Order now', langSwitch: 'عربي' },
  hero: {
    kicker: 'Fresh & Tasty',
    titleTop: 'Golden croissants.',
    titleBottom: 'Happy cupcakes.',
    lead: 'Buttery, flaky croissants and soft cupcakes from Mocho Bakery — individually wrapped and ready for your shop, office or next celebration.',
    primary: 'Get in touch',
    secondary: 'See the flavours',
    badges: ['Individually wrapped', 'Shop display boxes', 'Orders for events'],
  },
  marquee: ['Fresh & Tasty', 'كروسان طازج', 'Chocolate croissant', 'Cheese & za’atar', 'Cupcakes', 'مخبوزات موتشو'],
  flavours: {
    title: 'Two flavours, one crunch',
    lead: 'Every pack is sealed fresh, so the layers stay crisp from our oven to your hands.',
    cta: 'Ask about this',
    items: [
      { id: 'chocolate', name: 'Chocolate croissant', nameAlt: 'كرواسان بالشوكولاتة', description: 'Flaky golden layers wrapped around a rich chocolate filling. The one everybody reaches for first.', tags: ['Croissant', 'Sweet'] },
      { id: 'zaatar', name: 'Cheese & za’atar croissant', nameAlt: 'كرواسان جبنة وزعتر', description: 'Creamy white cheese and fragrant za’atar folded into buttery pastry — breakfast, sorted.', tags: ['Croissant', 'Savoury'] },
    ],
  },
  shops: {
    title: 'Stock Mocho in your shop',
    lead: 'Our bright display box sells itself on any counter. Supermarkets, cafés, school canteens and kiosks — let’s talk.',
    points: [
      { title: 'Ready-to-sell display', body: 'Packs arrive in an eye-catching box that goes straight onto the counter.' },
      { title: 'Sealed for freshness', body: 'Every croissant is individually wrapped to keep it soft and tasty.' },
      { title: 'Mix of flavours', body: 'Sweet and savoury packs in one box, so there’s something for every customer.' },
    ],
    cta: 'Become a stockist',
  },
  steps: {
    title: 'Ordering is easy',
    items: [
      { title: 'Tell us what you need', body: 'Fill in the short form with the products and rough quantity.' },
      { title: 'We confirm the details', body: 'Our team gets back to you with prices, availability and timing.' },
      { title: 'Enjoy it fresh', body: 'Collect your order or arrange delivery — then share the good stuff.' },
    ],
  },
  contact: {
    title: 'Let’s bake something together',
    lead: 'Send us your enquiry and we’ll reply as soon as possible.',
    form: {
      name: 'Your name',
      phone: 'Phone number',
      phoneHint: 'So we can call or WhatsApp you back',
      type: 'I’m interested in',
      types: { shop: 'Selling Mocho in my shop', order: 'A personal or office order', event: 'An event or celebration', other: 'Something else' },
      products: 'Products',
      productOptions: { croissants: 'Croissants', cupcakes: 'Cupcakes' },
      quantity: 'Approximate quantity',
      quantityHint: 'Optional',
      message: 'Message',
      messagePlaceholder: 'Date, location, flavours you love…',
      submit: 'Send enquiry',
      sending: 'Sending…',
      required: 'required',
    },
    errors: {
      name: 'Please enter your name.',
      phone: 'Please enter a valid phone number.',
      products: 'Choose at least one product.',
      message: 'Please keep the message under 500 characters.',
      network: 'We couldn’t send that right now. You can still reach us directly below.',
    },
    success: {
      title: 'Your enquiry is ready!',
      body: 'Send it to us on WhatsApp or Instagram and we’ll get right back to you.',
      whatsapp: 'Send on WhatsApp',
      instagram: 'Message on Instagram',
      copy: 'Copy message',
      copied: 'Copied!',
      again: 'Start a new enquiry',
    },
    channels: { instagram: 'Instagram', whatsapp: 'WhatsApp', phone: 'Phone', email: 'E-mail', location: 'Based in', locationValue: 'Jordan' },
    messageHeader: 'New enquiry for Mocho Bakery',
  },
  footer: { tagline: 'Fresh & Tasty — croissants and cupcakes made with love.', rights: 'All rights reserved.' },
};

const ar: Content = {
  nav: { flavours: 'النكهات', shops: 'للمحلات', order: 'طريقة الطلب', contact: 'تواصل معنا', cta: 'اطلب الآن', langSwitch: 'English' },
  hero: {
    kicker: 'طازج ولذيذ',
    titleTop: 'كرواسان ذهبي.',
    titleBottom: 'وكب كيك يفرّح.',
    lead: 'كرواسان هش بالزبدة وكب كيك طري من مخبوزات موتشو — مغلّف بشكل فردي وجاهز لمحلك أو مكتبك أو مناسبتك القادمة.',
    primary: 'تواصل معنا',
    secondary: 'شوف النكهات',
    badges: ['تغليف فردي', 'علب عرض للمحلات', 'طلبات للمناسبات'],
  },
  marquee: ['طازج ولذيذ', 'Fresh & Tasty', 'كرواسان بالشوكولاتة', 'جبنة وزعتر', 'كب كيك', 'Mocho Bakery'],
  flavours: {
    title: 'نكهتين، وطعم ما بينتسى',
    lead: 'كل قطعة مغلّفة وهي طازجة، عشان تضل الطبقات مقرمشة من فرننا لإيدك.',
    cta: 'اسأل عنها',
    items: [
      { id: 'chocolate', name: 'كرواسان بالشوكولاتة', nameAlt: 'Chocolate croissant', description: 'طبقات ذهبية هشّة محشية بشوكولاتة غنية. أول وحدة بتخلص دايماً.', tags: ['كرواسان', 'حلو'] },
      { id: 'zaatar', name: 'كرواسان جبنة وزعتر', nameAlt: 'Cheese & za’atar croissant', description: 'جبنة بيضاء كريمية وزعتر فوّاح بعجينة الزبدة — فطور جاهز.', tags: ['كرواسان', 'مالح'] },
    ],
  },
  shops: {
    title: 'خلّي موتشو بمحلك',
    lead: 'علبة العرض الملوّنة تبيع حالها على أي كاونتر. سوبرماركت، كوفي شوب، مقاصف مدارس وأكشاك — خلينا نحكي.',
    points: [
      { title: 'علبة عرض جاهزة للبيع', body: 'القطع بتوصلك بعلبة لافتة للنظر بتنحط مباشرة على الكاونتر.' },
      { title: 'مغلّف للحفاظ على الطزاجة', body: 'كل كرواسان مغلّف لحاله عشان يضل طري ولذيذ.' },
      { title: 'تشكيلة نكهات', body: 'نكهات حلوة ومالحة بنفس العلبة، فيها اشي لكل زبون.' },
    ],
    cta: 'صير موزّع معنا',
  },
  steps: {
    title: 'الطلب سهل',
    items: [
      { title: 'احكيلنا شو بدك', body: 'عبّي النموذج القصير بالمنتجات والكمية التقريبية.' },
      { title: 'منأكّد معك التفاصيل', body: 'فريقنا برجعلك بالأسعار والتوفر والمواعيد.' },
      { title: 'استمتع فيه طازج', body: 'استلم طلبك أو رتّب التوصيل — وشارك الطيب.' },
    ],
  },
  contact: {
    title: 'خلينا نخبز اشي سوا',
    lead: 'ابعتلنا طلبك ومنرد عليك بأسرع وقت.',
    form: {
      name: 'الاسم',
      phone: 'رقم الهاتف',
      phoneHint: 'عشان نتصل فيك أو نراسلك واتساب',
      type: 'مهتم بـ',
      types: { shop: 'بيع موتشو بمحلي', order: 'طلب شخصي أو للمكتب', event: 'مناسبة أو احتفال', other: 'اشي ثاني' },
      products: 'المنتجات',
      productOptions: { croissants: 'كرواسان', cupcakes: 'كب كيك' },
      quantity: 'الكمية التقريبية',
      quantityHint: 'اختياري',
      message: 'رسالتك',
      messagePlaceholder: 'التاريخ، المكان، النكهات اللي بتحبها…',
      submit: 'ابعت الطلب',
      sending: 'جاري الإرسال…',
      required: 'مطلوب',
    },
    errors: {
      name: 'الرجاء كتابة اسمك.',
      phone: 'الرجاء إدخال رقم هاتف صحيح.',
      products: 'اختار منتج واحد على الأقل.',
      message: 'الرجاء ما تتجاوز الرسالة ٥٠٠ حرف.',
      network: 'ما قدرنا نبعت هلأ. بتقدر تتواصل معنا مباشرة تحت.',
    },
    success: {
      title: 'طلبك جاهز!',
      body: 'ابعته إلنا على واتساب أو إنستغرام ومنرجعلك فوراً.',
      whatsapp: 'ابعت على واتساب',
      instagram: 'راسلنا على إنستغرام',
      copy: 'انسخ الرسالة',
      copied: 'تم النسخ!',
      again: 'طلب جديد',
    },
    channels: { instagram: 'إنستغرام', whatsapp: 'واتساب', phone: 'هاتف', email: 'البريد', location: 'موقعنا', locationValue: 'الأردن' },
    messageHeader: 'طلب جديد لمخبوزات موتشو',
  },
  footer: { tagline: 'طازج ولذيذ — كرواسان وكب كيك معمول بحب.', rights: 'جميع الحقوق محفوظة.' },
};

export const content: Record<Locale, Content> = { en, ar };
