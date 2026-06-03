import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Globe, Bot, Sparkles, Languages, Settings, Check, AlertCircle, Key } from 'lucide-react';

const LANGUAGE_DATA = {
  English: {
    flag: '🇺🇸',
    placeholder: 'Type your message...',
    greeting: 'Hello! I am AetherAI, your multi-language support bot. How can I help you today?',
    quickReplies: ['Track order', 'Pricing plans', 'What are your features?', 'Talk to human'],
    pricing: 'We offer three plans: Starter ($49/mo), Pro ($129/mo), and Enterprise (Custom). All plans include our multi-language AI engine!',
    tracking: "I've checked our global routing node. Package #AX-8902 is currently processed at Zurich. Expected delivery is tomorrow at 2:00 PM.",
    features: 'AetherAI can handle order tracking, subscription modifications, billing updates, sentiment detection, and auto-translate support conversations instantly in over 50 languages!',
    human: 'Connecting you to a human agent... Our support representative will be with you shortly. Thank you for your patience!',
    fallback: 'Thank you for your message! As your dedicated AI agent, I can assist with order tracking, features, pricing, or human handoff. What would you like to explore?'
  },
  Spanish: {
    flag: '🇪🇸',
    placeholder: 'Escribe tu mensaje...',
    greeting: '¡Hola! Soy AetherAI, su bot de soporte multi-idioma. ¿Cómo puedo ayudarle hoy?',
    quickReplies: ['Seguimiento de pedido', 'Planes de precios', '¿Cuáles son sus funciones?', 'Hablar con un agente'],
    pricing: 'Ofrecemos tres planes: Starter ($49/mes), Pro ($129/mes) y Enterprise (Personalizado). ¡Todos los planes incluyen nuestro motor de IA multi-idioma!',
    tracking: 'He verificado nuestro nodo de ruta global. El paquete #AX-8902 se está procesando actualmente en Zúrich. Entrega estimada mañana a las 2:00 PM.',
    features: '¡AetherAI puede gestionar el seguimiento de pedidos, modificaciones de suscripciones, actualizaciones de facturación, detección de sentimientos y traducir automáticamente conversaciones de soporte en más de 50 idiomas!',
    human: 'Conectándolo con un agente humano... Nuestro representante de soporte estará con usted en breve. ¡Gracias por su paciencia!',
    fallback: '¡Gracias por su mensaje! Como su agente de IA dedicado, puedo ayudarle con le seguimiento de pedidos, características, precios o transferirlo a un humano. ¿Qué desea explorar?'
  },
  French: {
    flag: '🇫🇷',
    placeholder: 'Écrivez votre message...',
    greeting: "Bonjour ! Je suis AetherAI, votre bot d'assistance multilingue. Comment puis-je vous aider aujourd'hui ?",
    quickReplies: ['Suivi de commande', 'Tarification', 'Quelles sont vos fonctionnalités ?', 'Parler à un humain'],
    pricing: 'Nous proposons trois abonnements : Starter (49 $/mois), Pro (129 $/mois) et Enterprise (Sur mesure). Tous les plans incluent notre moteur IA multilingue !',
    tracking: "J'ai vérifié notre nœud d'expédition global. Le colis #AX-8902 est en cours de traitement à Zurich. Livraison prévue demain à 14h00.",
    features: "AetherAI peut gérer le suivi des commandes, les modifications d'abonnement, les mises à jour de facturation, la détection des sentiments et traduire instantanément les conversations dans plus de 50 langues !",
    human: "Connexion à un agent humain... Notre conseiller sera disponible dans un instant. Merci pour votre patience !",
    fallback: "Merci pour votre message ! En tant qu'agent IA dédié, je peux vous aider avec le suivi des commandes, les caractéristiques, les tarifs ou un conseiller. Que souhaitez-vous explorer ?"
  },
  German: {
    flag: '🇩🇪',
    placeholder: 'Schreibe eine Nachricht...',
    greeting: 'Hallo! Ich bin AetherAI, Ihr mehrsprachiger Support-Bot. Wie kann ich Ihnen heute helfen?',
    quickReplies: ['Bestellung verfolgen', 'Preise & Tarife', 'Was sind Ihre Funktionen?', 'Mit Mitarbeiter sprechen'],
    pricing: 'Wir bieten drei Tarife an: Starter (49 $/Monat), Pro (129 $/Monat) und Enterprise (Individuell). Alle Tarife enthalten unsere mehrsprachige KI-Engine!',
    tracking: 'Ich habe unseren globalen Routing-Knoten überprüft. Das Paket #AX-8902 wird derzeit in Zürich verarbeitet. Voraussichtliche Lieferung ist morgen um 14:00 Uhr.',
    features: 'AetherAI kann die Paketverfolgung, Abonnementänderungen, Abrechnungsaktualisierungen, Stimmungserkennung und automatische Übersetzung von Support-Gesprächen in über 50 Sprachen sofort übernehmen!',
    human: 'Verbindung mit einem menschlichen Mitarbeiter wird hergestellt... Unser Support-Mitarbeiter ist in Kürze für Sie da. Vielen Dank für Ihre Geduld!',
    fallback: 'Vielen Dank für Ihre Nachricht! Als Ihr persönlicher KI-Assistent kann ich Ihnen bei der Paketverfolgung, Funktionen, Preisen oder der Weiterleitung an einen Mitarbeiter helfen. Was möchten Sie wissen?'
  },
  Urdu: {
    flag: '🇵🇰',
    placeholder: 'اپنا پیغام لکھیں...',
    greeting: 'ہیلو! میں AetherAI ہوں، آپ کا کثیر لسانی سپورٹ بوٹ۔ میں آج آپ کی کیا مدد کر سکتا ہوں؟',
    quickReplies: ['پیکج ٹریک کریں', 'قیمتیں دیکھیں', 'آپ کے فیچرز کیا ہیں؟', 'نمائندے سے بات کریں'],
    pricing: 'ہم تین پلانز پیش کرتے ہیں: اسٹارٹر ($49/ماہ)، پرو ($129/ماہ)، اور انٹرپرائز (حسب ضرورت)۔ تمام پلانز میں ہمارا کثیر لسانی AI انجن شامل ہے!',
    tracking: 'میں نے گلوبل روٹنگ نوڈ چیک کر لیا ہے۔ آپ کا پیکج #AX-8902 فی الحال زیورخ میں پروسیس ہو رہا ہے۔ متوقع ڈیلیوری کل دوپہر 2:00 بجے ہے۔',
    features: 'AetherAI پیکج ٹریکنگ، سبسکرپشن میں تبدیلیاں، بلنگ اپ ڈیٹس، جذبات کا پتہ لگانا (sentiment analysis)، اور 50 سے زیادہ زبانوں میں کثیر لسانی سپورٹ بات چیت سنبھال سکتا ہے!',
    human: 'آپ کو ایک انسانی ایجنٹ سے جوڑا جا رہا ہے... ہمارا نمائندہ جلد ہی آپ سے رابطہ کرے گا۔ صبر کے لیے شکریہ!',
    fallback: 'آپ کے پیغام کا شکریہ! آپ کے مخصوص AI ایجنٹ کے طور پر، میں پیکج ٹریکنگ، فیچرز، قیمتوں یا انسانی نمائندے سے بات کروانے میں مدد کر سکتا ہوں۔ آپ کیا جاننا چاہیں گے؟'
  },
  'Roman Urdu': {
    flag: '🇵🇰',
    placeholder: 'Apna message likhein...',
    greeting: 'Hello! Mein AetherAI hoon, aapka multi-language support bot. Aaj mein aapki kya madad kar sakta hoon?',
    quickReplies: ['Order track karein', 'Pricing plans', 'Aapke features kya hain?', 'Agent se baat karein'],
    pricing: 'Hum teen plans offer karte hain: Starter ($49/mo), Pro ($129/mo), aur Enterprise (Custom). Sab plans mein hamara multi-language AI engine shamil hai!',
    tracking: 'Maine hamara global routing node check kiya hai. Package #AX-8902 is waqt Zurich mein process ho raha hai. Expected delivery kal dopahar 2:00 baje hai.',
    features: 'AetherAI order tracking, subscription modifications, billing updates, sentiment detection, aur 50 se zyada languages mein support conversations instantly translate kar sakta hai!',
    human: 'Aapko ek human agent se connect kar rahe hain... Hamara support representative jald hi aapke sath hoga. Sabar ke liye shukriya!',
    fallback: 'Aapke message ka shukriya! Aapke AI agent ke taur par, mein order tracking, features, pricing ya human handoff mein madad kar sakta hoon. Aap kya explore karna chahenge?'
  },
  Arabic: {
    flag: '🇸🇦',
    placeholder: 'اكتب رسالتك هنا...',
    greeting: 'مرحباً! أنا AetherAI، بوت الدعم متعدد اللغات. كيف يمكنني مساعدتك اليوم؟',
    quickReplies: ['تتبع الطلب', 'خطط الأسعار', 'ما هي الميزات المتاحة؟', 'التحدث مع موظف دعم'],
    pricing: 'نحن نقدم ثلاث خطط: Starter (49 دولاراً شهرياً)، Pro (129 دولاراً شهرياً)، و Enterprise (مخصص). تشمل جميع الخطط محرك الذكاء الاصطناعي متعدد اللغات!',
    tracking: 'لقد تحققت من عقدة التوجيه العالمية الخاصة بنا. تتم معالجة الطرد رقم AX-8902 حالياً في زيورخ. التسليم المتوقع غداً في الساعة 2:00 ظهراً.',
    features: 'يمكن لـ AetherAI التعامل مع تتبع الطلبات، وتعديل الاشتراكات، وتحديث الفواتير， واكتشاف المشاعر، وترجمة محادثات الدعم فورياً بأكثر من 50 لغة!',
    human: 'جاري توصيلك بموظف دعم بشري... سيكون ممثل الدعم لدينا معك بعد قليل. شكراً لصبرك!',
    fallback: 'شكراً لرسالتك! بصفتي وكيل الذكاء الاصطناعي المخصص لك، يمكنني مساعدتك في تتبع الطلبات، أو الميزات، أو الأسعار، أو التحويل لبشري. ماذا تريد أن تستكشف؟'
  },
  Hindi: {
    flag: '🇮🇳',
    placeholder: 'अपना संदेश लिखें...',
    greeting: 'नमस्ते! मैं AetherAI हूँ, आपका बहुभाषी सहायता बॉट। मैं आज आपकी क्या सहायता कर सकता हूँ?',
    quickReplies: ['ऑर्डर ट्रैक करें', 'मूल्य निर्धारण योजनाएं', 'आपके फीचर्स क्या हैं?', 'एजेंट से बात करें'],
    pricing: 'हम तीन प्लान पेश करते हैं: स्टार्टर ($49/माह), प्रो ($129/माह), और एंटरप्राइज (कस्टम)। सभी प्लान में हमारा बहुभाषी AI इंजन शामिल है!',
    tracking: 'मैंने हमारे ग्लोबल राउटिंग नोड की जाँच की है। पैकेज #AX-8902 वर्तमान में ज़्यूरिख में प्रोसेस हो रहा है। अनुमानित डिलीवरी कल दोपहर 2:00 बजे है।',
    features: 'AetherAI ऑर्डर ट्रैकिंग, संशोधन, बिलिंग अपडेट और 50 से अधिक भाषाओं में तुरंत बातचीत का अनुवाद कर सकता है!',
    human: 'आपको एक मानव एजेंट से जोड़ा जा रहा है... हमारे सहायता प्रतिनिधि जल्द ही आपके साथ होंगे। आपके धैर्य के लिए धन्यवाद!',
    fallback: 'आपके संदेश के लिए धन्यवाद! मैं ऑर्डर ट्रैकिंग, फीचर्स, मूल्य निर्धारण या मानव एजेंट से बात करने में मदद कर सकता हूँ।'
  },
  Portuguese: {
    flag: '🇧🇷',
    placeholder: 'Digite sua mensagem...',
    greeting: 'Olá! Eu sou o AetherAI, seu bot de suporte multilíngue. Como posso ajudar você hoje?',
    quickReplies: ['Rastrear pedido', 'Planos de preços', 'Quais são seus recursos?', 'Falar com humano'],
    pricing: 'Oferecemos três planos: Starter ($49/mês), Pro ($129/mês) e Enterprise (Personalizado). Todos os planos incluem nosso motor de IA multilíngue!',
    tracking: 'Verifiquei nosso nó de envio global. O pacote #AX-8902 está sendo processado em Zurique. Entrega estimada para amanhã às 14:00.',
    features: 'O AetherAI pode lidar com rastreamento de pedidos, modificações de assinatura, atualizações de faturamento, detecção de sentimentos e tradução em mais de 50 idiomas!',
    human: 'Conectando você a um agente humano... Nosso representante de suporte estará com você em breve. Obrigado pela sua paciência!',
    fallback: 'Obrigado pela sua mensagem! Como seu agente de IA dedicado, posso ajudar com rastreamento de pedidos, recursos ou preços.'
  },
  Italian: {
    flag: '🇮🇹',
    placeholder: 'Scrivi un messaggio...',
    greeting: 'Ciao! Sono AetherAI, il tuo bot di supporto multilingue. Come posso aiutarti oggi?',
    quickReplies: ['Traccia ordine', 'Piani tariffari', 'Quali sono le funzionalità?', 'Parla con un operatore'],
    pricing: 'Offriamo tre piani: Starter ($49/mese), Pro ($129/mese) e Enterprise (Personalizzato). Tutti i piani includono il nostro motore AI multilingue!',
    tracking: 'Ho controllato il nostro nodo di spedizione globale. Il pacco #AX-8902 è attualmente in elaborazione a Zurigo. Consegna prevista domani alle 14:00.',
    features: 'AetherAI può gestire il tracciamento degli ordini, modifiche dell\'abbonamento, aggiornamenti di fatturazione e tradurre le conversazioni in oltre 50 lingue!',
    human: 'Ti stiamo collegando a un operatore umano... Il nostro rappresentante sarà da te a breve. Grazie per la pazienza!',
    fallback: 'Grazie per il tuo messaggio! Come tuo agente AI dedicato, posso aiutarti con il tracciamento degli ordini, le funzionalità o i prezzi.'
  },
  Chinese: {
    flag: '🇨🇳',
    placeholder: '输入您的消息...',
    greeting: '您好！我是 AetherAI，您的多语言支持机器人。今天我能为您做些什么？',
    quickReplies: ['追踪订单', '价格方案', '有哪些功能？', '联系人工客服'],
    pricing: '我们提供三种方案：入门版（$49/月）、专业版（$129/月）和企业版（定制）。所有方案均包含我们的多语言 AI 引擎！',
    tracking: '包裹 #AX-8902 目前正在苏黎世进行处理。预计送达时间为明天下午 2:00。',
    features: 'AetherAI 可以处理订单追踪、订阅修改、账单更新、情感检测，并能翻译 50 多种语言的支持对话！',
    human: '正在为您连接人工客服... 我们的支持代表很快就会为您服务。感谢您的耐心等待！',
    fallback: '感谢您的来信！作为您的专属 AI 助手，我可以协助处理订单追踪、功能、价格或人工转接。'
  },
  Japanese: {
    flag: '🇯🇵',
    placeholder: 'メッセージを入力してください...',
    greeting: 'こんにちは！私はマルチ言語サポートボットの AetherAI です。本日はどのようなご用件でしょうか？',
    quickReplies: ['注文の追跡', '料金プラン', '機能について', '担当者と話す'],
    pricing: 'スターター（月額49ドル）、プロ（月額129ドル）、エンタープライズの3つのプランをご用意しています。',
    tracking: '荷物 #AX-8902 は現在チューリッヒで処理中です。お届け予定日は明日の午後2時です。',
    features: 'AetherAIは、注文追跡、サブスクリプション変更、請求の更新、および50以上の言語での会話の翻訳を処理できます！',
    human: '担当者におつなぎしています... サポート担当者がまもなく対応いたします。お待ちいただきありがとうございます！',
    fallback: 'メッセージをいただきありがとうございます！専任のAIエージェントとして、注文追跡、機能、料金、または引き継ぎをサポートできます。'
  },
  Russian: {
    flag: '🇷🇺',
    placeholder: 'Введите ваше сообщение...',
    greeting: 'Привет! Я AetherAI, ваш многоязычный бот поддержки. Чем я могу помочь вам сегодня?',
    quickReplies: ['Отследить заказ', 'Тарифные планы', 'Какие есть функции?', 'Связаться с человеком'],
    pricing: 'Мы предлагаем три тарифа: Starter ($49/мес), Pro ($129/мес) и Enterprise (Индивидуальный). Все планы включают наш AI-движок!',
    tracking: 'Посылка #AX-8902 сейчас обрабатывается в Цюрихе. Ожидаемая доставка завтра в 14:00.',
    features: 'AetherAI может осуществлять отслеживание заказов, изменение подписок, обновление счетов и переводить на более чем 50 языков!',
    human: 'Соединяем вас с оператором... Наш представитель скоро будет с вами. Спасибо за терпение!',
    fallback: 'Спасибо за ваше сообщение! Как ваш выделенный AI-агент, я могу помочь с отслеживанием заказов, функциями или ценами.'
  },
  Turkish: {
    flag: '🇹🇷',
    placeholder: 'Mesajınızı yazın...',
    greeting: 'Merhaba! Ben AetherAI, çok dilli destek botunuz. Bugün size nasıl yardımcı olabilirim?',
    quickReplies: ['Sipariş takip', 'Fiyatlandırma', 'Özellikleriniz neler?', 'Müşteri temsilcisi'],
    pricing: 'Üç plan sunuyoruz: Başlangıç ($49/ay), Pro ($129/ay) ve Enterprise (Özel). Tüm planlarımıza çok dilli yapay zeka motorumuz dahildir!',
    tracking: '#AX-8902 numaralı paket şu anda Zürih\'te işlem görüyor. Tahmini teslimat yarın saat 14:00\'tedir.',
    features: 'AetherAI sipariş takibi, abonelik değişiklikleri, fatura güncellemeleri ve destek görüşmelerini 50\'den fazla dilde anında çevirebilir!',
    human: 'Sizi bir müşteri temsilcisine bağlıyorum... Destek temsilcimiz kısa süre içinde sizinle olacaktır. Sabrınız için teşekkürler!',
    fallback: 'Mesajınız için teşekkürler! Özel yapay zeka temsilciniz olarak sipariş takibi, özellikler, fiyatlandırma veya insan temsilciye aktarma konularında yardımcı olabilirim.'
  },
  Bengali: {
    flag: '🇧🇩',
    placeholder: 'আপনার বার্তা লিখুন...',
    greeting: 'হ্যালো! আমি AetherAI, আপনার বহুভাষিক সহায়তা বট। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
    quickReplies: ['অর্ডার ট্র্যাক করুন', 'মূল্য নির্ধারণ', 'আপনাদের ফিচার কি?', 'এজেন্টের সাথে কথা বলুন'],
    pricing: 'আমরা তিনটি প্ল্যান অফার করি: স্টার্টার ($৪৯/মাস), প্রো ($১২৯/মাস) এবং এন্টারপ্রাইজ (কাস্টম)। সমস্ত প্ল্যানে আমাদের বহুভাষিক এআই ইঞ্জিন অন্তর্ভুক্ত রয়েছে!',
    tracking: 'আমি আমাদের গ্লোবাল রাউটিং নোড পরীক্ষা করেছি। প্যাকেজ #AX-8902 বর্তমানে জুরিখ-এ প্রসেস করা হচ্ছে। আগামীকাল দুপুর ২:০০ টায় ডেলিভারি আশা করা হচ্ছে।',
    features: 'AetherAI অর্ডার ট্র্যাকিং, সাবস্ক্রিপশন পরিবর্তন, বিলিং আপডেট এবং ৫০টিরও বেশি ভাষায় তাৎক্ষণিকভাবে কথোপকথন অনুবাদ করতে পারে!',
    human: 'আপনাকে একজন এজেন্টের সাথে সংযুক্ত করা হচ্ছে... আমাদের প্রতিনিধি খুব শীঘ্রই আপনার সাথে থাকবেন। ধৈর্যের জন্য ধন্যবাদ!',
    fallback: 'আপনার বার্তার জন্য ধন্যবাদ! এআই এজেন্ট হিসেবে আমি অর্ডার ট্র্যাকিং, ফিচার, মূল্য নির্ধারণ বা মানুষের কাছে হস্তান্তরে সহায়তা করতে পারি।'
  }
};

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLang, setActiveLang] = useState('English');
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const [showSettings, setShowSettings] = useState(false);
  
  // Load API key from Vite environment, gemini_api_key, or dashboard settings
  const getStoredApiKey = () => {
    if (typeof window !== 'undefined') {
      if (import.meta.env.VITE_GEMINI_API_KEY) {
        return import.meta.env.VITE_GEMINI_API_KEY;
      }
      const geminiKey = localStorage.getItem('gemini_api_key');
      if (geminiKey) return geminiKey;
      
      try {
        const dashboardSettings = localStorage.getItem('aether_settings');
        if (dashboardSettings) {
          const parsed = JSON.parse(dashboardSettings);
          if (parsed && parsed.apiKey && !parsed.apiKey.includes('sk-aether-')) {
            return parsed.apiKey;
          }
        }
      } catch (e) {}
    }
    return "";
  };

  const [apiKey, setApiKey] = useState(getStoredApiKey());
  const [tempKey, setTempKey] = useState(apiKey);

  const messagesEndRef = useRef(null);

  // Sync temp key with api key updates
  useEffect(() => {
    setTempKey(apiKey);
  }, [apiKey]);

  // Initialize with greeting matching selected language
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        sender: 'ai',
        text: LANGUAGE_DATA[activeLang].greeting,
        timestamp: new Date()
      }
    ]);
  }, [activeLang]);

  // Scroll to bottom when messages or typing state changes
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, showSettings]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setUnreadCount(0);
    }
  };

  const handleLanguageChange = (lang) => {
    setActiveLang(lang);
    setShowLanguageDropdown(false);
  };

  const handleSaveApiKey = (key) => {
    const cleanKey = key.trim();
    localStorage.setItem('gemini_api_key', cleanKey);
    setApiKey(cleanKey);
    setShowSettings(false);
  };

  const callGeminiAPI = async (chatMessages, targetLang) => {
    if (!apiKey) {
      throw new Error('API Key is missing');
    }

    const systemPrompt = `You are AetherAI, a helpful, friendly, and professional multi-language customer support agent.
The user's currently selected language is: ${targetLang}.
CRITICAL RULE: You MUST speak and respond entirely in ${targetLang} (or Roman Urdu/Hindi if the user writes in Roman Urdu/Hindi). Make your tone appropriate to the selected language.

Here are the facts and details about AetherAI that you should use to answer questions:
1. Pricing plans: We offer three plans:
   - Starter ($49/mo)
   - Pro ($129/mo)
   - Enterprise (Custom)
   All plans include our multi-language AI engine!
2. Order tracking: If the user asks to track a package or order, you can look up package #AX-8902. State that package #AX-8902 is currently processed at Zurich and expected delivery is tomorrow at 2:00 PM.
3. Features: AetherAI handles order tracking, subscription modifications, billing updates, sentiment detection, and auto-translate support conversations instantly in over 50 languages!
4. Human Agent Handoff: If the user requests to talk to a human, agent, person, support representative, say that you are connecting them to a human agent and that a support representative will be with them shortly.

Keep your responses short, concise, and helpful (maximum 2-3 sentences). Format your response cleanly.`;

    // Prepend the system instructions as the initial conversation turn
    const formattedContents = [
      {
        role: 'user',
        parts: [{ text: `INSTRUCTIONS: ${systemPrompt}` }]
      },
      {
        role: 'model',
        parts: [{ text: `Understood. I am AetherAI. I will strictly follow these instructions and converse in ${targetLang}.` }]
      },
      ...chatMessages.map((msg) => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }))
    ];

    const requestBody = {
      contents: formattedContents,
      generationConfig: {
        maxOutputTokens: 300,
        temperature: 0.7
      }
    };

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      }
    );

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData?.error?.message || `HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!candidateText) {
      throw new Error('No content returned from Gemini API');
    }

    return candidateText.trim();
  };

  const processResponse = async (userInput, updatedMessages) => {
    setIsTyping(true);
    const messagesToUse = updatedMessages || messages;

    // If API Key is not set, fall back to existing keyword-based mock
    if (!apiKey) {
      const inputLower = userInput.toLowerCase();
      const currentLangData = LANGUAGE_DATA[activeLang];
      let replyText = currentLangData.fallback || "Thank you for your message!";

      // Smart keyword matching for diverse languages
      const isPricingQuery = 
        inputLower.includes('price') || 
        inputLower.includes('pricing') || 
        inputLower.includes('cost') || 
        inputLower.includes('plan') || 
        inputLower.includes('paise') || 
        inputLower.includes('precio') || 
        inputLower.includes('prix') || 
        inputLower.includes('preis') || 
        inputLower.includes('قیمت') || 
        inputLower.includes('رسوم') || 
        inputLower.includes('سعر');

      const isTrackingQuery = 
        inputLower.includes('track') || 
        inputLower.includes('order') || 
        inputLower.includes('package') || 
        inputLower.includes('where') || 
        inputLower.includes('status') || 
        inputLower.includes('zurich') || 
        inputLower.includes('deliv') || 
        inputLower.includes('suivi') || 
        inputLower.includes('rastr') || 
        inputLower.includes('paket') || 
        inputLower.includes('کہاں') || 
        inputLower.includes('تتبع') || 
        inputLower.includes('طرد');

      const isFeaturesQuery = 
        inputLower.includes('feature') || 
        inputLower.includes('capab') || 
        inputLower.includes('what can you do') || 
        inputLower.includes('func') || 
        inputLower.includes('karakt') || 
        inputLower.includes('کیا کر') || 
        inputLower.includes('ميزات') || 
        inputLower.includes('وظائف');

      const isHumanQuery = 
        inputLower.includes('human') || 
        inputLower.includes('agent') || 
        inputLower.includes('person') || 
        inputLower.includes('rep') || 
        inputLower.includes('live') || 
        inputLower.includes('mensch') || 
        inputLower.includes('homme') || 
        inputLower.includes('humano') || 
        inputLower.includes('انسان') || 
        inputLower.includes('بشر') || 
        inputLower.includes('عميل');

      const isGreeting = 
        inputLower.includes('hello') || 
        inputLower.includes('hi') || 
        inputLower.includes('hey') || 
        inputLower.includes('hola') || 
        inputLower.includes('bonjour') || 
        inputLower.includes('hallo') || 
        inputLower.includes('سلام') || 
        inputLower.includes('ہیلو') || 
        inputLower.includes('مرحبا');

      if (isPricingQuery) {
        replyText = currentLangData.pricing;
      } else if (isTrackingQuery) {
        replyText = currentLangData.tracking;
      } else if (isFeaturesQuery) {
        replyText = currentLangData.features;
      } else if (isHumanQuery) {
        replyText = currentLangData.human;
      } else if (isGreeting) {
        replyText = currentLangData.greeting;
      }

      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            sender: 'ai',
            text: replyText,
            timestamp: new Date()
          }
        ]);
        setIsTyping(false);
      }, 1500);
      return;
    }

    try {
      const reply = await callGeminiAPI(messagesToUse, activeLang);
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'ai',
          text: reply,
          timestamp: new Date()
        }
      ]);
    } catch (error) {
      console.error('Gemini API Error:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'ai',
          text: `⚠️ Error: ${error.message}. Falling back to standard mode...`,
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSendMessage = (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const newUserMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: text,
      timestamp: new Date()
    };

    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);

    if (!textToSend) {
      setInputValue('');
    }

    processResponse(text, updatedMessages);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="font-sans">
      {/* ── FLOATING CHAT BUBBLE TRIGGER ── */}
      <button
        onClick={handleToggle}
        className={`fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-gradient-to-tr from-blue-500 to-indigo-600 text-white rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 group border border-white/20 cursor-pointer`}
      >
        {isOpen ? (
          <X className="w-6 h-6 transition-transform duration-300 rotate-90" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white border-2 border-[#020B2D]">
                {unreadCount}
              </span>
            )}
          </div>
        )}
      </button>

      {/* ── MAIN CHAT PANEL (Glassmorphism design) ── */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-2rem)] h-[560px] max-h-[calc(100vh-8rem)] z-50 flex flex-col rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-[#0B1120]/95 backdrop-blur-xl animate-fadeIn">
          
          {/* HEADER */}
          <div className="relative flex items-center justify-between p-4 bg-gradient-to-r from-blue-600/90 to-indigo-700/90 text-white border-b border-white/10 shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-lg border border-white/20">
                🤖
                <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border border-[#0B1120] ${
                  apiKey ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                }`}></span>
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight flex items-center gap-1.5">
                  AetherAI Bot
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                </h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className={`inline-block w-1.5 h-1.5 rounded-full ${apiKey ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                  <span className="text-[9px] font-semibold text-blue-200 uppercase tracking-wider">
                    {apiKey ? 'Live AI Mode' : 'Demo Mode'}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions panel */}
            <div className="flex items-center gap-1.5">
              {/* Language Selector Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                  className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-2.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide border border-white/15 transition cursor-pointer"
                >
                  <span>{LANGUAGE_DATA[activeLang].flag}</span>
                  <span>{activeLang}</span>
                  <Languages className="w-3.5 h-3.5 opacity-80" />
                </button>

                {showLanguageDropdown && (
                  <div className="absolute right-0 mt-2 w-36 max-h-60 overflow-y-auto bg-[#0f172a] border border-gray-800 rounded-xl overflow-hidden shadow-2xl z-50 scrollbar-thin scrollbar-thumb-gray-800">
                    {Object.keys(LANGUAGE_DATA).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => handleLanguageChange(lang)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs text-left hover:bg-gray-800/60 transition ${
                          activeLang === lang ? 'bg-blue-600/20 text-blue-400 font-semibold' : 'text-gray-300'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{LANGUAGE_DATA[lang].flag}</span>
                          <span>{lang}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Settings Gear Button */}
              <button
                onClick={() => setShowSettings(!showSettings)}
                className={`p-1.5 rounded-lg border transition cursor-pointer ${
                  showSettings 
                    ? 'bg-white text-indigo-950 border-white' 
                    : 'bg-white/10 hover:bg-white/20 text-white border-white/15'
                }`}
                title="AI Settings"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* CHAT MESSAGES BODY or SETTINGS VIEW */}
          {showSettings ? (
            <div className="flex-1 p-5 flex flex-col justify-between bg-[#020817]/60 text-gray-300 overflow-y-auto">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                  <Key className="w-4 h-4" />
                  <span>Gemini AI Configuration</span>
                </div>
                <p className="text-[11px] leading-relaxed text-gray-400">
                  Enter your Google Gemini API Key below to enable natural conversations in any selected language. The key is stored locally in your browser.
                </p>

                <div className="space-y-2">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-gray-500">
                    Gemini API Key
                  </label>
                  <input
                    type="password"
                    value={tempKey}
                    onChange={(e) => setTempKey(e.target.value)}
                    placeholder="AIzaSy..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500/50 outline-none rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-700 transition"
                  />
                  <div className="text-[10px] text-gray-500 leading-tight">
                    You can get a free API Key from the{' '}
                    <a
                      href="https://aistudio.google.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:underline inline-flex items-center gap-0.5"
                    >
                      Google AI Studio <Sparkles className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex gap-2.5 mt-6">
                <button
                  onClick={() => handleSaveApiKey(tempKey)}
                  className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs py-2.5 rounded-xl transition cursor-pointer active:scale-95 text-center flex items-center justify-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" /> Save Key
                </button>
                <button
                  onClick={() => {
                    setTempKey(apiKey);
                    setShowSettings(false);
                  }}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-gray-300 font-semibold text-xs py-2.5 rounded-xl transition cursor-pointer active:scale-95 text-center"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* MESSAGE STREAM */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3.5 scrollbar-thin scrollbar-thumb-gray-800 bg-[#020817]/40">
                {/* Alert/Banner for Demo Mode */}
                {!apiKey && (
                  <div className="p-3 mb-2 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-200 text-[10px] leading-relaxed flex gap-2 items-start animate-fadeIn">
                    <AlertCircle className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
                    <div>
                      <span className="font-bold">Chatbot in Demo Mode.</span> Click the gear icon <Settings className="w-2.5 h-2.5 inline mx-0.5" /> at the top to add your Gemini API Key for live AI responses.
                    </div>
                  </div>
                )}

                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                  >
                    <div
                      className={`max-w-[85%] px-4 py-3 rounded-2xl text-xs leading-relaxed shadow-md ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-tr-none'
                          : 'bg-slate-800/90 text-gray-200 rounded-tl-none border border-slate-700/60'
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.text}</p>
                      <span className={`block text-[9px] mt-1.5 text-right font-medium opacity-60 ${
                        msg.sender === 'user' ? 'text-blue-100' : 'text-gray-400'
                      }`}>
                        {msg.sender === 'user' ? 'You' : 'AetherAI'}
                      </span>
                    </div>
                  </div>
                ))}

                {/* AI Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start animate-pulse">
                    <div className="bg-slate-800/90 border border-slate-700/60 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* QUICK SUGGESTIONS CARDS */}
              <div className="px-4 py-2 flex flex-wrap gap-1.5 bg-[#020817]/60 border-t border-gray-800/30 shrink-0">
                {LANGUAGE_DATA[activeLang].quickReplies?.map((replyText, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(replyText)}
                    className="text-[10px] font-semibold tracking-wide bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20 active:scale-95 px-2.5 py-1.5 rounded-full transition cursor-pointer"
                  >
                    {replyText}
                  </button>
                ))}
              </div>

              {/* INPUT FOOTER */}
              <div className="p-3 border-t border-slate-900 bg-[#0B1120]/90 flex gap-2 items-center shrink-0">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder={LANGUAGE_DATA[activeLang].placeholder}
                  className="flex-1 bg-slate-950 hover:bg-slate-900/80 focus:bg-slate-900/95 border border-slate-850 focus:border-blue-500/50 outline-none rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-600 transition font-sans"
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={!inputValue.trim()}
                  className={`p-2.5 rounded-xl flex items-center justify-center transition-all ${
                    inputValue.trim()
                      ? 'bg-blue-600 hover:bg-blue-500 text-white cursor-pointer active:scale-95'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </>
          )}

        </div>
      )}
    </div>
  );
};

export default ChatWidget;
