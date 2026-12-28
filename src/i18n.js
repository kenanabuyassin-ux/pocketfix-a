const L = (en, ar, he) => ({ en, ar, he });
export const S = {
  device: L('Device check', 'فحص الجهاز', 'בדיקת מכשיר'),
  files: L('Duplicate files', 'الملفات المكررة', 'קבצים כפולים'),
  pdf: L('Images to PDF', 'صور إلى PDF', 'תמונות ל-PDF'),
  zip: L('Compress photo', 'ضغط صورة', 'דחיסת תמונה'),
  scam: L('Scam check', 'فحص الاحتيال', 'בדיקת הונאה'),
  ai: L('AI assistant', 'المساعد الذكي', 'עוזר חכם'),
  guides: L('Troubleshooting', 'حل المشكلات', 'פתרון תקלות'),
  back: L('Back', 'رجوع', 'חזרה'),
  pick: L('Choose', 'اختيار', 'בחירה'),
  shot: L('Add image', 'إضافة صورة', 'הוספת תמונה'),
  check: L('Analyze', 'تحليل', 'ניתוח'),
  ocr: L('Extract text', 'استخراج النص', 'חילוץ טקסט'),
  tr: L('Translate', 'ترجمة', 'תרגום'),
  hint: L('Describe the problem or paste text (use keyboard mic for voice)', 'صف المشكلة أو الصق النص (للصوت استخدم ميكروفون لوحة المفاتيح)', 'תארו את הבעיה או הדביקו טקסט (לקול: מיקרופון המקלדת)'),
  consent: L('Your text and chosen image will be sent to the AI service.', 'سيُرسل النص والصورة المختارة إلى خدمة الذكاء الاصطناعي.', 'הטקסט והתמונה יישלחו לשירות ה-AI.'),
  send: L('Send', 'إرسال', 'שליחה'),
  free: L('Free storage', 'المساحة الحرة', 'אחסון פנוי'),
  battery: L('Battery', 'البطارية', 'סוללה'),
  saver: L('Power saver', 'توفير الطاقة', 'חיסכון בסוללה'),
  net: L('Network', 'الشبكة', 'רשת'),
  limit: L('Apps cannot read other apps’ storage or data usage here. Check system Settings.', 'لا يمكن للتطبيق قراءة تخزين أو بيانات التطبيقات الأخرى. راجع الإعدادات.', 'האפליקציה אינה קוראת אחסון או נתונים של אפליקציות אחרות. בדקו בהגדרות.'),
  noDup: L('No identical files among those selected', 'لا توجد ملفات متطابقة ضمن المحدد', 'אין קבצים זהים בבחירה'),
  safe: L('No warning signs found. This does not prove it is safe.', 'لم تظهر علامات تحذير، وهذا لا يثبت أنه آمن.', 'לא נמצאו סימני אזהרה. זה לא מוכיח שזה בטוח.'),
  risk: L('Warning signs', 'علامات تحذير', 'סימני אזהרה'),
  settings: L('Open settings', 'فتح الإعدادات', 'פתיחת הגדרות'),
  done: L('Solved', 'تم الحل', 'נפתר'),
  next: L('Still not working', 'ما زالت المشكلة', 'עדיין לא עובד'),
};
export const G = [
  [L('Wi-Fi / Bluetooth', 'واي فاي / بلوتوث', 'Wi-Fi / בלוטות׳'), [
    L('Turn it off and on, then restart the phone.', 'أوقفه وشغله ثم أعد تشغيل الهاتف.', 'כבו והפעילו, ואז אתחלו את הטלפון.'),
    L('Forget the network or device and connect again.', 'احذف الشبكة أو الجهاز ثم اتصل من جديد.', 'שכחו את הרשת או המכשיר והתחברו מחדש.'),
    L('Install system updates.', 'ثبّت تحديثات النظام.', 'התקינו עדכוני מערכת.')]],
  [L('Notifications', 'الإشعارات', 'התראות'), [
    L('Allow notifications for the app in Settings.', 'فعّل إشعارات التطبيق من الإعدادات.', 'אפשרו התראות לאפליקציה בהגדרות.'),
    L('Turn off Focus / Do Not Disturb.', 'أوقف التركيز أو عدم الإزعاج.', 'כבו מצב ריכוז / נא לא להפריע.'),
    L('Remove battery and background limits for the app.', 'أزل قيود البطارية والخلفية عن التطبيق.', 'הסירו הגבלות סוללה ורקע מהאפליקציה.')]],
  [L('Slow phone / battery drain', 'بطء أو نفاد البطارية', 'איטיות / סוללה'), [
    L('Restart and update the phone and apps.', 'أعد التشغيل وحدّث النظام والتطبيقات.', 'אתחלו ועדכנו מערכת ואפליקציות.'),
    L('Check battery usage in Settings; limit heavy apps.', 'راجع استهلاك البطارية وقيّد التطبيقات الثقيلة.', 'בדקו צריכת סוללה והגבילו אפליקציות כבדות.'),
    L('Free storage space. If the battery swells or overheats, stop charging and get service.', 'وفّر مساحة. إذا انتفخت البطارية أو سخنت بشدة أوقف الشحن وتوجه للصيانة.', 'פנו מקום. אם הסוללה נפוחה או מתחממת מאוד, הפסיקו לטעון ופנו לתיקון.')]],
  [L('Mobile data / file transfer', 'بيانات الهاتف / نقل الملفات', 'נתונים / העברת קבצים'), [
    L('Check data usage in Settings and enable data saver.', 'راجع استهلاك البيانات وفعّل توفير البيانات.', 'בדקו שימוש בנתונים והפעילו חיסכון.'),
    L('To transfer: AirDrop (Apple), Quick Share (Android), or a cloud drive.', 'للنقل: AirDrop لأبل أو Quick Share لأندرويد أو التخزين السحابي.', 'להעברה: AirDrop באפל, Quick Share באנדרואיד, או ענן.')]],
];
