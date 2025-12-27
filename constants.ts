
import { Translation, Language } from './types';

export const TRANSLATIONS: Record<Language, Translation> = {
  en: {
    title: "AI-Abbas Image Generation",
    description: "Transform your ideas into images using Abbas AI. Describe what you want, and watch it come to life. Specialized in educational infographics.",
    generate: "Generate",
    history: "History",
    login: "Log in",
    signup: "Sign up",
    logout: "Log out",
    promptPlaceholder: "Describe your infographic or image concept...",
    uploadImage: "Upload Reference Image",
    selectSize: "Image Size",
    logoutConfirm: "Are you sure you want to log out?",
    cancel: "Cancel",
    confirm: "Yes, Log out",
    noHistory: "You haven't generated any images yet.",
    download: "Download",
    generating: "Magically creating your image...",
    errorMessage: "Something went wrong. Please try again.",
    selectKey: "Please select an API Key from a paid project to use high-quality generation.",
    billingLink: "Learn more about billing"
  },
  ar: {
    title: "توليد الصور من عباس AI",
    description: "حول أفكارك إلى صور باستخدام Abbas AI. صف ما تريد وشاهده ينبض بالحياة. متخصصون في الرسوم البيانية التعليمية.",
    generate: "توليد",
    history: "السجل",
    login: "تسجيل الدخول",
    signup: "إنشاء حساب",
    logout: "تسجيل الخروج",
    promptPlaceholder: "صف فكرة الصورة أو الإنفوجرافيك الخاص بك...",
    uploadImage: "رفع صورة مرجعية",
    selectSize: "حجم الصورة",
    logoutConfirm: "هل أنت متأكد أنك تريد تسجيل الخروج؟",
    cancel: "إلغاء",
    confirm: "نعم، سجل الخروج",
    noHistory: "لم تقم بتوليد أي صور بعد.",
    download: "تحميل",
    generating: "جاري إنشاء صورتك بلمسة سحرية...",
    errorMessage: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
    selectKey: "يرجى اختيار مفتاح API من مشروع مدفوع لاستخدام التوليد عالي الجودة.",
    billingLink: "تعرف على المزيد حول الفواتير"
  }
};

export const SIZES = ['1K', '2K', '4K'];
