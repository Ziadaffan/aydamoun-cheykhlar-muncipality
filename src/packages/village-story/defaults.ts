import { VILLAGE_STORY_IMAGE } from '@/packages/home/slides';
import type { VillageStoryDto } from './types';

/** Cloudinary public id of the default "Our village's story" photo (never deleted by the API). */
export const DEFAULT_VILLAGE_STORY_IMAGE = VILLAGE_STORY_IMAGE;

/**
 * The village story before an admin saves one (and the website's fallback when the
 * API cannot be reached): the texts the site and the app showed until now.
 */
export const VILLAGE_STORY_DEFAULTS: VillageStoryDto = {
  title: 'حكاية بلدتنا',
  titleEn: "Our village's story",
  tagline: 'قضاء عكار، شمال لبنان · 700 متر عن سطح البحر',
  taglineEn: 'Akkar District, North Lebanon · 700 m above sea level',
  teaser: 'تعرّف إلى عيدمون: طبيعتها، أهلها، ورسالة بلديتها',
  teaserEn: "Get to know Aydamoun: its nature, its people and its municipality's mission",
  description:
    '١. عيدمون\n\nتقع عيدمون في تجمع الدريب الأوسط، وهي ثالث أكثر بلدة لبنانية عِلماً.\n\nترتفع البلدة حوالي 539 متراً عن سطح البحر، وتبعد عن طرابلس مسافة تتراوح بين 55 و57 كيلومتراً. وتشترك عيدمون في مجلس بلدي واحد مع قرية شيخلار.\n\nتُعد عيدمون من البلدات العكارية الجميلة والمميزة بمنظرها وطقسها، ومن القرى الهادئة والودّاعة في قضاء عكار. كما تُعد، إلى جانب بلدة الكواشرة، إحدى أبرز البلدات العكارية التي تضم عائلات من أصول تركمانية تعود إلى الحقبة العثمانية.\n\nتبدأ علاقة عيدمون بتركيا بعلاقات الأهالي بدولة تركيا، وتوثقت خلال فترة حزب العدالة والتنمية في عهد رئيس الوزراء آنذاك رجب طيب أردوغان. ولاحظ الزائر مشروعات عديدة نفذتها الحكومة التركية في البلدة عبر الوكالة التركية للتعاون والتنمية (TiKA).\n\nتشتهر عيدمون بحرفة صناعة السجاد اليدوي، وبأبنيتها التراثية ومشاريع التجميل التي تستخدم الحجر البازلتي الأسود المعروف في منطقة الدريب.\n\nتوجد عدة أقوال حول أصل اسم عيدمون. اقترح بعضهم أن يكون الاسم ID M MUON، أي «عيد الذهب والمال والثروة». ولم يستبعد آخرون أن تكون الكلمة مرتبطة بـ«DIMYON» العبرية، وربما الفينيقية، التي تعني «الصنم»، بحيث يكون معنى الاسم «عيد الصنم» أو «عين الصنم».\n\n٢. شيخلار\n\nتقع شيخلار في منطقة الدريب الأوسط، وترتفع حوالي 411 متراً عن سطح البحر. وتبعد عن طرابلس مسافة تتراوح بين 55 و58 كيلومتراً.\n\nيعود أصل اسم شيخلار (Şeyhler باللغة التركية) إلى الحقبة العثمانية. وهو جمع كلمة «شيخ» بالتركية بإضافة لاحقة الجمع «-لار»، ومعناه «الشيوخ» أو «مقام الشيوخ». وترجع الروايات المحلية والتاريخية تسمية القرية إلى ضريح شيخ تركي قديم عُرف باسم «الشيخ لار»، الذي استقر ودُفن في هذه البقعة، فسميت القرية تيمناً به وبمقامه.\n\nتُعد شيخلار قرية صغيرة المساحة وقليلة السكان، وتخلو من المواقع الأثرية الكبرى. وتنحصر معالمها التاريخية والتراثية بضريح ومقام الشيخ لار، والبيوت التراثية، والمدافن القديمة.\n\nتشترك بلدتا عيدمون وشيخلار في مجلس بلدي واحد، هو بلدية عيدمون - شيخلار، استناداً إلى قانون البلديات اللبناني بسبب عدم اكتمال النصاب السكاني في شيخلار وصغر مساحتها، إضافة إلى الالتصاق الجغرافي بين البلدتين. تقع شيخلار على الكتف الغربي لعيدمون، دون وجود فواصل طبيعية بينهما.\n\nويربط البلدتين أيضاً تاريخ مشترك وعلاقات اجتماعية وثيقة؛ إذ ينحدر سكان شيخلار وأغلبية سكان عيدمون من أصول تركمانية.',
  descriptionEn:
    'Aydamoun is a Lebanese town in the Akkar district of North Lebanon, 700 meters above sea level, known for its green mountain landscape and peaceful atmosphere. Its people include both residents and members of the diaspora, and the town is known for its long history and natural beauty. Through its municipality, it works to strengthen local development and essential services for its people.',
  mission: 'نلتزم بتقديم خدمات بلدية ذات جودة عالية بشفافية وكفاءة، مع التركيز على المشاركة المجتمعية والتنمية المستدامة',
  missionEn:
    'We are committed to delivering high-quality municipal services with transparency and efficiency, with a focus on community participation and sustainable development.',
  vision: 'بناء مدينة آمنة، نظيفة، متطورة، يشارك مواطنوها في صنع القرار.',
  visionEn: 'Building a safe, clean and thriving town whose citizens take part in decision-making.',
  imageUrl: DEFAULT_VILLAGE_STORY_IMAGE,
  updatedAt: null,
};
