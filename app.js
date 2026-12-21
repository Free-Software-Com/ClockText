(() => {
  'use strict';

  // ========================
  // 1. I18N DICTIONARY (VI / EN / ZH)
  // ========================
  const I18N = {
    vi: {
      pageTitle: 'ClockText — Tóm tắt PDF, PPTX, DOC, Ảnh, Video & Link',
      navTool: 'Công cụ',
      navFeatures: 'Tính năng',
      navFormats: 'Định dạng hỗ trợ',
      btnHistory: 'Lịch sử',
      btnAiSettings: 'Cài đặt AI',
      heroEyebrow: 'Giữ đủ ý chính • Lọc 1–2 ý nhỏ (+) quan trọng, ngắn gọn & dễ thuộc',
      heroTitle: 'Tóm tắt nhanh <span class="gradient-text">mọi tài liệu, ảnh &amp; video</span> trong vài giây',
      heroSubtitle: 'Trích xuất nội dung và rút gọn từng ý rõ ràng từ file <strong>.pdf (chọn trang A–B), .pptx, .doc/.docx, hình ảnh (OCR), video tải lên</strong> hoặc <strong>đường link video</strong>. Hỗ trợ tiếng Việt, Anh và Trung.',
      pillImage: 'Hình ảnh (OCR)',
      pillVideo: 'Video tải lên',
      pillLink: 'Link video',
      step1Title: 'Chọn nguồn nội dung',
      btnReset: 'Làm mới',
      tabFile: 'Tải file lên',
      tabLink: 'Link video',
      tabText: 'Dán nội dung',
      dropTitle: 'Kéo thả file vào đây hoặc bấm để chọn',
      dropSub: 'Tự động nhận diện định dạng & trích xuất nội dung ngay trên máy bạn',
      videoTranscriptLabel: 'Phụ đề / Transcript video (tùy chọn)',
      videoTranscriptPlaceholder: 'Dán lời thoại, phụ đề hoặc ghi chú từ video vào đây...',
      videoUrlLabel: 'Đường link video (YouTube, Vimeo, TikTok hoặc .mp4 trực tiếp)',
      btnAnalyze: 'Phân tích',
      btnTryDemoLink: 'Thử link mẫu YouTube',
      btnPasteClipboard: 'Dán từ clipboard',
      linkTranscriptLabel: 'Dán Transcript / Phụ đề video',
      btnLoadSubtitle: 'Nạp file .SRT/.VTT',
      linkTranscriptPlaceholder: "Mẹo YouTube: Mở video → '...xem thêm' → 'Hiện bản chép lời' → Sao chép và dán vào đây.",
      textTitleLabel: 'Tiêu đề tài liệu (tùy chọn)',
      textTitlePlaceholder: 'Ví dụ: Ghi chú bài học Địa lí, biên bản họp quý 4...',
      directTextLabel: 'Nội dung văn bản cần tóm tắt',
      btnTryOutlineSample: 'Thử mẫu dàn ý (I / - / +)',
      directTextPlaceholder: '',
      wordUnit: 'từ',
      optLength: 'Mức độ rút gọn mỗi ý',
      lenShort: 'Siêu gọn',
      lenMedium: 'Vừa đủ',
      lenDetailed: 'Giữ sát',
      optStyle: 'Kiểu trình bày',
      styleBullets: 'Giữ cấu trúc dàn ý / ý chính',
      styleParagraph: 'Đoạn văn súc tích',
      styleOutline: 'Dàn ý & Câu hỏi ôn tập',
      styleTimeline: 'Theo phần / mốc thời gian',
      engineLocalLabel: 'Chế độ nhanh cục bộ (Offline)',
      engineLocalDesc: 'Không cần API Key • Giữ đủ ý chính, lọc 1–2 ý nhỏ (+) tại trình duyệt',
      engineAiLabel: (p) => `Chế độ AI nâng cao (${p})`,
      engineAiDesc: (m) => `Model: ${m} • Gọi trực tiếp từ trình duyệt`,
      engineAiNoKeyLabel: 'Chế độ AI (Chưa nhập API Key)',
      engineAiNoKeyDesc: 'Bấm "Cài đặt AI" ở góc trên để thêm khóa',
      btnSummarize: 'Tóm tắt ngay',
      step2Title: 'Kết quả tóm tắt',
      emptyTitle: 'ClockText sẵn sàng rút gọn tài liệu',
      emptySub: 'Tải lên file <strong>.pdf, .pptx, .doc, ảnh, video</strong> hoặc dán <strong>dàn ý / văn bản</strong> ở bên trái — hoặc thử nhanh 1 mẫu bên dưới:',
      demoPdfTitle: 'Báo cáo chuyển đổi số',
      demoPdfSub: 'PDF 4 trang (thử chọn A→B)',
      demoPptxTitle: 'Slide bài giảng AI',
      demoPptxSub: '6 slide có tiêu đề & ý chính',
      demoImgTitle: 'Ghi chú ảnh bảng trắng',
      demoImgSub: 'Biên bản họp sau OCR',
      demoLinkTitle: 'Transcript video học sâu',
      demoLinkSub: 'Có mốc thời gian cụ thể',
      badgeImgShort: 'ẢNH',
      metricRatio: 'Tỉ lệ rút gọn',
      metricOrig: 'Từ / Ký tự gốc',
      metricSum: 'Từ / Ký tự tóm tắt',
      metricTime: 'Tiết kiệm đọc',
      timeUnit: 'p',
      rtabSummary: 'Bản tóm tắt',
      rtabInsights: 'Từ khóa & Ý chính',
      rtabRaw: 'Nội dung trích xuất',
      rawSearchPlaceholder: 'Tìm kiếm nhanh trong nội dung đã trích xuất...',
      btnCopy: 'Sao chép',
      btnTxt: 'Tải .TXT',
      btnMd: 'Tải .MD',
      btnPrint: 'In / Lưu PDF',
      featHeading: 'Hoạt động gọn nhẹ, đa ngôn ngữ & riêng tư',
      featSub: 'Tách riêng HTML, CSS và JS thuần — mở trực tiếp, hỗ trợ tiếng Việt, tiếng Anh và tiếng Trung.',
      f1Title: 'Bảo mật ngay trên máy bạn',
      f1Desc: 'File PDF, PPTX, DOC, ảnh và video được xử lý trực tiếp bằng JavaScript trên trình duyệt. Ở chế độ cục bộ, dữ liệu không rời khỏi thiết bị.',
      f2Title: 'Giữ đủ ý chính, lọc ý nhỏ',
      f2Desc: 'Tự nhận diện cấu trúc I:, -, + để giữ toàn bộ các ý chính (-); ở mỗi nhóm ý nhỏ (+) chỉ giữ 1–2 ý cốt lõi và cô đọng ngắn gọn.',
      f3Title: 'Chọn phạm vi trang PDF linh hoạt',
      f3Desc: 'Với file PDF dài, bạn có thể chỉ định chính xác từ trang A đến trang B để tóm tắt đúng chương hoặc phần cần đọc.',
      compatHeading: 'Chi tiết định dạng & cách xử lý',
      compatSub: 'Minh bạch những gì ClockText xử lý trực tiếp trên trình duyệt và khi nào nên dùng AI API Key.',
      thSource: 'Loại nguồn',
      thFormat: 'Định dạng',
      thBrowser: 'Xử lý trực tiếp trên trình duyệt',
      thAi: 'Nâng cao với AI API Key',
      rowPdfBrowser: 'Đọc văn bản theo phạm vi trang A–B qua pdf.js, đếm trang & rút gọn từng ý',
      rowPdfAi: 'Hiểu bảng biểu, diễn giải tự nhiên hơn',
      rowPptxBrowser: 'Giải nén XML qua JSZip, lấy từng slide & ghi chú diễn giả',
      rowPptxAi: 'Tổng hợp thuyết trình & tạo Q&A',
      rowDocBrowser: 'Đọc đầy đủ .docx qua mammoth.js; quét chuỗi cơ bản từ .doc cũ',
      rowDocAi: 'Biên tập lại văn bản hành chính / báo cáo',
      rowImgBrowser: 'Xem trước, phân tích màu sắc & OCR (Việt / Anh / Trung)',
      rowImgAi: 'Mô tả ảnh chụp, biểu đồ, sơ đồ (Gemini Vision)',
      rowVidBrowser: 'Trình phát, thời lượng, độ phân giải & chụp khung hình chính',
      rowVidAi: 'Phân tích khung hình + kết hợp phụ đề .srt/.vtt',
      rowLinkBrowser: 'Nhận diện ID, nhúng video & tóm tắt transcript/phụ đề dán vào',
      rowLinkAi: 'Tóm tắt sâu & chia mốc thời gian thông minh',
      footerLeft: '<strong>ClockText</strong> — Website thuần HTML/CSS/JS tách file rõ ràng, không cần server.',
      footerRight: 'Khóa API, ngôn ngữ & lịch sử được lưu cục bộ tại <code>localStorage</code> trình duyệt.',
      settingsTitle: 'Cài đặt AI nâng cao (Tùy chọn)',
      settingsPrivacy: 'API Key chỉ được lưu trong trình duyệt của riêng bạn (<code>localStorage</code>) và gọi thẳng tới nhà cung cấp AI. Bạn vẫn dùng được chế độ cục bộ mà không cần điền mục này.',
      lblProvider: 'Nhà cung cấp AI',
      optGemini: 'Google Gemini (Hỗ trợ cả mô tả ảnh & khung hình video)',
      optOpenai: 'OpenAI / Tương thích Chat Completions',
      lblModel: 'Tên model',
      lblEndpoint: 'Base URL (tùy chọn cho endpoint tương thích OpenAI)',
      btnClearKey: 'Xóa khóa',
      btnCancel: 'Hủy',
      btnSave: 'Lưu cài đặt',
      historyTitle: 'Lịch sử tóm tắt gần đây',
      historyEmpty: 'Chưa có lịch sử tóm tắt nào được lưu trên trình duyệt này.',
      btnClearHistory: 'Xóa tất cả lịch sử',
      btnClose: 'Đóng',
      btnDelete: 'Xóa',
      btnOpenSource: 'Mở gốc ↗',
      btnRunOcr: 'Chạy OCR',
      colorLabel: 'Màu chủ đạo:',
      pdfRangeTitle: 'Phạm vi trang',
      pdfFrom: 'Từ',
      pdfTo: 'đến',
      pdfApply: 'Áp dụng',
      pdfAll: 'Tất cả',
      pdfPagePrefix: 'Trang',
      pdfMetaRange: (a, b, total) => `Trang ${a}–${b}/${total}`,
      pdfInvalidRange: 'Trang bắt đầu phải nhỏ hơn hoặc bằng trang kết thúc.',
      pdfRangeUpdated: (a, b, w) => `Đã đọc trang ${a}–${b} (${w} từ/ký tự)`,
      pdfScanNote: 'Không tìm thấy lớp văn bản trong các trang đã chọn (có thể là PDF scan dạng ảnh). Hãy thử chọn phạm vi trang khác hoặc chụp ảnh để chạy OCR.',
      outlineHeading: 'Dàn ý ngắn gọn dễ thuộc',
      qaHeading: 'Câu hỏi ôn tập gợi ý',
      qaQ: (kw) => `Điểm chính về "${kw}" là gì?`,
      qaAPrefix: 'Đáp:',
      qaQPrefix: 'Hỏi:',
      kwHeading: 'Từ khóa & cụm từ nổi bật',
      top3Heading: '3 ý nổi bật nhất',
      noKw: 'Chưa đủ dữ liệu từ khóa.',
      tagLocal: '⚡ Rút gọn cục bộ',
      tagPreserved: (kept, total) => `📌 Ý chính: ${kept}/${total}`,
      tagAi: (p) => `✨ AI (${p})`,
      toastReset: 'Đã làm mới vùng nhập dữ liệu',
      toastLoaded: (n) => `Đã nạp thành công: ${n}`,
      toastDone: 'Đã rút gọn đủ ý thành công!',
      toastCopied: 'Đã sao chép bản tóm tắt!',
      toastCopyFail: 'Không thể sao chép tự động, vui lòng bôi đen văn bản.',
      toastNeedInput: 'Hãy tải lên file, dán văn bản hoặc chọn một mẫu thử trước.',
      toastNeedOcr: 'Hãy bấm "Chạy OCR" trên ảnh trước, hoặc bật Gemini AI để mô tả trực tiếp ảnh.',
      toastNeedTranscript: 'Hãy dán phụ đề/transcript video vào ô bên dưới (hoặc bật Gemini AI cho video tải lên).',
      toastNoText: 'Không có văn bản để tóm tắt.',
      toastSavedSettings: 'Đã lưu cài đặt AI vào trình duyệt!',
      toastClearedKey: 'Đã xóa API Key',
      toastClearedHistory: 'Đã xóa toàn bộ lịch sử',
      toastHistoryLoaded: 'Đã mở lại bản tóm tắt từ lịch sử',
      toastAiKeyHint: 'Gợi ý: Bấm "Cài đặt AI" để nhập Gemini hoặc OpenAI API Key.',
      toastInvalidUrl: 'Đường link không hợp lệ (cần bắt đầu bằng https://)',
      toastEnterUrl: 'Vui lòng nhập đường link video trước',
      toastLinkOk: (p) => `Đã nhận diện link ${p}`,
      toastClipboardFail: 'Trình duyệt không cho đọc clipboard tự động — hãy bấm Ctrl+V.',
      toastPasted: 'Đã dán link từ clipboard',
      toastSubLoaded: (n) => `Đã nạp phụ đề từ ${n}`,
      toastOcrDone: 'Nhận diện chữ OCR thành công!',
      toastOcrEmpty: 'Không phát hiện chữ rõ ràng trong ảnh.',
      corsWarning: (p) => `Do website thuần HTML không có máy chủ trung gian để vượt CORS lấy phụ đề tự động từ ${p}, vui lòng dán transcript/phụ đề hoặc nạp file .srt/.vtt ở ô bên dưới.`,
      demoNote: 'Đang hiển thị dữ liệu mẫu để bạn trải nghiệm ngay quy trình tóm tắt.',
      imgNote: 'Chọn ngôn ngữ OCR rồi bấm "Chạy OCR" để đọc chữ trong ảnh (cục bộ), hoặc bật Gemini AI (Vision) để mô tả cả ảnh chụp & biểu đồ.',
      videoNote: 'Đã chụp 4 khung hình chính (storyboard). Bạn có thể dán phụ đề/transcript bên dưới hoặc bật Gemini AI để phân tích khung hình.',
      pptLegacyNote: 'Định dạng .ppt cũ (nhị phân) không giải nén trực tiếp trên trình duyệt. Hãy lưu lại thành .pptx hoặc PDF.',
      docLegacyNote: 'File .doc cũ có thể lỗi dấu tiếng Việt trên trình duyệt. Khuyến nghị lưu sang .docx hoặc .pdf.',
      aiLangName: 'tiếng Việt',
      progReadingPdf: (a, b) => `Đang trích xuất trang PDF ${a}/${b}...`,
      progSummarizing: (ai) => ai ? 'Đang gửi yêu cầu tới AI...' : 'Đang tách cấu trúc & rút gọn từng ý...',
      progDone: 'Hoàn tất!',
      exportSummaryTitle: 'TÓM TẮT',
      exportSource: 'Nguồn',
      exportReduced: 'Rút gọn',
      exportKeyPoints: 'CÁC Ý ĐÃ RÚT GỌN',
      exportKeywords: 'TỪ KHÓA NỔI BẬT',
      typeLabels: { pdf: 'PDF', pptx: 'PPTX', doc: 'DOC/DOCX', image: 'HÌNH ẢNH', video: 'VIDEO', link: 'LINK VIDEO', text: 'VĂN BẢN' }
    },
    en: {
      pageTitle: 'ClockText — Summarize PDF, PPTX, DOC, Images, Video & Links',
      navTool: 'Tool',
      navFeatures: 'Features',
      navFormats: 'Formats',
      btnHistory: 'History',
      btnAiSettings: 'AI Settings',
      heroEyebrow: 'All main points • Keep 1–2 key (+) sub-points, concise & memorable',
      heroTitle: 'Summarize <span class="gradient-text">documents, images &amp; videos</span> in seconds',
      heroSubtitle: 'Extract text and condense every point clearly from <strong>.pdf (page range A–B), .pptx, .doc/.docx, images (OCR), uploaded videos</strong> or <strong>video links</strong>. Supports English, Vietnamese &amp; Chinese.',
      pillImage: 'Images (OCR)',
      pillVideo: 'Uploaded Video',
      pillLink: 'Video Link',
      step1Title: 'Choose source',
      btnReset: 'Reset',
      tabFile: 'Upload file',
      tabLink: 'Video link',
      tabText: 'Paste text',
      dropTitle: 'Drag & drop a file here, or click to browse',
      dropSub: 'Auto-detects format & extracts content locally on your device',
      videoTranscriptLabel: 'Video transcript / subtitles (optional)',
      videoTranscriptPlaceholder: 'Paste spoken text, subtitles, or notes from the video here...',
      videoUrlLabel: 'Video URL (YouTube, Vimeo, TikTok or direct .mp4)',
      btnAnalyze: 'Analyze',
      btnTryDemoLink: 'Try sample YouTube link',
      btnPasteClipboard: 'Paste from clipboard',
      linkTranscriptLabel: 'Paste video transcript / subtitles',
      btnLoadSubtitle: 'Load .SRT/.VTT',
      linkTranscriptPlaceholder: "YouTube tip: Open video → '...more' → 'Show transcript' → Copy and paste here.",
      textTitleLabel: 'Document title (optional)',
      textTitlePlaceholder: 'e.g., Study outline, Q4 Meeting Notes...',
      directTextLabel: 'Text to summarize',
      btnTryOutlineSample: 'Try outline sample (I / - / +)',
      directTextPlaceholder: '',
      wordUnit: 'words',
      optLength: 'Tightness per point',
      lenShort: 'Ultra-short',
      lenMedium: 'Balanced',
      lenDetailed: 'Light trim',
      optStyle: 'Output style',
      styleBullets: 'Keep outline / key points',
      styleParagraph: 'Concise paragraph',
      styleOutline: 'Outline & Study Q&A',
      styleTimeline: 'By section / timestamp',
      engineLocalLabel: 'Fast local mode (Offline)',
      engineLocalDesc: 'No API Key needed • Keeps all main points & 1–2 key (+) sub-points locally',
      engineAiLabel: (p) => `Enhanced AI mode (${p})`,
      engineAiDesc: (m) => `Model: ${m} • Direct browser request`,
      engineAiNoKeyLabel: 'AI mode (No API Key set)',
      engineAiNoKeyDesc: 'Click "AI Settings" above to add your key',
      btnSummarize: 'Summarize now',
      step2Title: 'Summary result',
      emptyTitle: 'ClockText is ready to condense',
      emptySub: 'Upload a <strong>.pdf, .pptx, .doc, image, video</strong> or paste an <strong>outline / text</strong> on the left — or try a sample below:',
      demoPdfTitle: 'Digital Transformation Report',
      demoPdfSub: '4-page PDF (try range A→B)',
      demoPptxTitle: 'Applied AI Lecture Slides',
      demoPptxSub: '6 slides with headings & notes',
      demoImgTitle: 'Whiteboard Meeting Notes',
      demoImgSub: 'OCR text from meeting photo',
      demoLinkTitle: 'Deep Work Video Transcript',
      demoLinkSub: 'With video timestamps',
      badgeImgShort: 'IMG',
      metricRatio: 'Compression',
      metricOrig: 'Source words',
      metricSum: 'Summary words',
      metricTime: 'Time saved',
      timeUnit: 'm',
      rtabSummary: 'Summary',
      rtabInsights: 'Keywords & Highlights',
      rtabRaw: 'Extracted text',
      rawSearchPlaceholder: 'Search inside extracted content...',
      btnCopy: 'Copy',
      btnTxt: 'Save .TXT',
      btnMd: 'Save .MD',
      btnPrint: 'Print / PDF',
      featHeading: 'Lightweight, multilingual & private',
      featSub: 'Cleanly split into HTML, CSS, and JS — supporting English, Vietnamese, and Chinese.',
      f1Title: 'Stays private on your device',
      f1Desc: 'PDF, PPTX, DOC, image, and video parsing runs right inside your browser with JavaScript. Local mode never uploads your files.',
      f2Title: 'All main points, fewer sub-bullets',
      f2Desc: 'Detects I:, -, + hierarchies, keeps every main point (-), and trims each (+) sub-point group to 1–2 key points—condensed for fast recall.',
      f3Title: 'Flexible PDF page range',
      f3Desc: 'For long PDFs, specify exact pages from A to B so you only summarize the chapter or section you need.',
      compatHeading: 'Supported formats & processing details',
      compatSub: 'Transparent breakdown of browser-only processing versus optional AI API Key enhancements.',
      thSource: 'Source',
      thFormat: 'Formats',
      thBrowser: 'Direct browser processing',
      thAi: 'Enhanced with AI API Key',
      rowPdfBrowser: 'Extracts text across page range A–B via pdf.js & condenses each point',
      rowPdfAi: 'Understands tables & writes natural summaries',
      rowPptxBrowser: 'Unzips XML via JSZip, reads slides & speaker notes',
      rowPptxAi: 'Synthesizes presentations & creates Q&A',
      rowDocBrowser: 'Full .docx parsing via mammoth.js; basic text scan for .doc',
      rowDocAi: 'Polishes formal reports & documents',
      rowImgBrowser: 'Preview, dominant colors & OCR (EN / VI / ZH)',
      rowImgAi: 'Describes photos, charts & diagrams (Gemini Vision)',
      rowVidBrowser: 'Player, duration, resolution & keyframe storyboard',
      rowVidAi: 'Visual frame analysis + .srt/.vtt transcript',
      rowLinkBrowser: 'Embeds video, detects ID & summarizes pasted transcript',
      rowLinkAi: 'Deep summarization & smart timestamp chapters',
      footerLeft: '<strong>ClockText</strong> — Pure HTML/CSS/JS split into clean files, no server required.',
      footerRight: 'API key, language & history are stored locally in browser <code>localStorage</code>.',
      settingsTitle: 'Enhanced AI Settings (Optional)',
      settingsPrivacy: 'Your API key is stored only in your browser (<code>localStorage</code>) and sent directly to your chosen provider. Local mode works without any key.',
      lblProvider: 'AI Provider',
      optGemini: 'Google Gemini (Supports image & video frames)',
      optOpenai: 'OpenAI / Chat Completions compatible',
      lblModel: 'Model name',
      lblEndpoint: 'Base URL (optional OpenAI-compatible endpoint)',
      btnClearKey: 'Clear key',
      btnCancel: 'Cancel',
      btnSave: 'Save settings',
      historyTitle: 'Recent summary history',
      historyEmpty: 'No summaries saved in this browser yet.',
      btnClearHistory: 'Clear all history',
      btnClose: 'Close',
      btnDelete: 'Delete',
      btnOpenSource: 'Open ↗',
      btnRunOcr: 'Run OCR',
      colorLabel: 'Palette:',
      pdfRangeTitle: 'Page range',
      pdfFrom: 'From',
      pdfTo: 'to',
      pdfApply: 'Apply',
      pdfAll: 'All',
      pdfPagePrefix: 'Page',
      pdfMetaRange: (a, b, total) => `Pages ${a}–${b}/${total}`,
      pdfInvalidRange: 'Start page must be less than or equal to end page.',
      pdfRangeUpdated: (a, b, w) => `Loaded pages ${a}–${b} (${w} words/chars)`,
      pdfScanNote: 'No selectable text found in these pages (possibly a scanned PDF). Try another page range or run OCR on page screenshots.',
      outlineHeading: 'Concise memorizable outline',
      qaHeading: 'Study Q&A suggestions',
      qaQ: (kw) => `What is the key point about "${kw}"?`,
      qaAPrefix: 'A:',
      qaQPrefix: 'Q:',
      kwHeading: 'Top keywords & phrases',
      top3Heading: 'Top 3 key takeaways',
      noKw: 'Not enough keyword data yet.',
      tagLocal: '⚡ Local condensation',
      tagPreserved: (kept, total) => `📌 Key points: ${kept}/${total}`,
      tagAi: (p) => `✨ AI (${p})`,
      toastReset: 'Input area cleared',
      toastLoaded: (n) => `Loaded: ${n}`,
      toastDone: 'Summary generated (all points kept)!',
      toastCopied: 'Summary copied to clipboard!',
      toastCopyFail: 'Could not copy automatically — please select and copy manually.',
      toastNeedInput: 'Please upload a file, paste text, or pick a sample first.',
      toastNeedOcr: 'Please click "Run OCR" on the image first, or enable Gemini AI for direct visual description.',
      toastNeedTranscript: 'Please paste the video transcript below (or enable Gemini AI for uploaded videos).',
      toastNoText: 'No text available to summarize.',
      toastSavedSettings: 'AI settings saved locally!',
      toastClearedKey: 'API key cleared',
      toastClearedHistory: 'History cleared',
      toastHistoryLoaded: 'Restored summary from history',
      toastAiKeyHint: 'Tip: Open "AI Settings" to add a Gemini or OpenAI API key.',
      toastInvalidUrl: 'Invalid URL (must start with https://)',
      toastEnterUrl: 'Please enter a video URL first',
      toastLinkOk: (p) => `Detected ${p} link`,
      toastClipboardFail: 'Clipboard access blocked — please press Ctrl+V.',
      toastPasted: 'Pasted URL from clipboard',
      toastSubLoaded: (n) => `Loaded subtitles from ${n}`,
      toastOcrDone: 'OCR completed successfully!',
      toastOcrEmpty: 'No clear text detected in image.',
      corsWarning: (p) => `Pure HTML websites cannot bypass browser CORS to auto-fetch captions from ${p}. Please paste the transcript or load an .srt/.vtt file below.`,
      demoNote: 'Showing sample data so you can explore the summarization workflow immediately.',
      imgNote: 'Pick an OCR language and click "Run OCR" locally, or enable Gemini AI (Vision) to describe photos & charts.',
      videoNote: 'Captured 4 keyframe thumbnails (storyboard). Paste subtitles below or enable Gemini AI to analyze the frames.',
      pptLegacyNote: 'Legacy binary .ppt cannot be unzipped in the browser. Please save as .pptx or PDF.',
      docLegacyNote: 'Legacy .doc may show garbled characters in browser mode. Saving as .docx or .pdf is recommended.',
      aiLangName: 'English',
      progReadingPdf: (a, b) => `Extracting PDF page ${a}/${b}...`,
      progSummarizing: (ai) => ai ? 'Calling AI provider...' : 'Parsing outline & tightening each point...',
      progDone: 'Done!',
      exportSummaryTitle: 'SUMMARY',
      exportSource: 'Source',
      exportReduced: 'Reduced',
      exportKeyPoints: 'CONDENSED POINTS',
      exportKeywords: 'KEYWORDS',
      typeLabels: { pdf: 'PDF', pptx: 'PPTX', doc: 'DOC/DOCX', image: 'IMAGE', video: 'VIDEO', link: 'VIDEO LINK', text: 'TEXT' }
    },
    zh: {
      pageTitle: 'ClockText — 智能摘要 PDF、PPTX、DOC、图片、视频与视频链接',
      navTool: '工具',
      navFeatures: '功能',
      navFormats: '支持格式',
      btnHistory: '历史',
      btnAiSettings: 'AI 设置',
      heroEyebrow: '保留全部主干 • 仅留 1–2 条核心子项 (+)',
      heroTitle: '几秒内快速摘要 <span class="gradient-text">文档、图片与视频</span>',
      heroSubtitle: '支持提取并逐条精简 <strong>.pdf（可选页码 A–B）、.pptx、.doc/.docx、图片（OCR）、上传视频</strong> 及 <strong>视频链接</strong>。支持中文、英文和越南语。',
      pillImage: '图片 (OCR)',
      pillVideo: '上传视频',
      pillLink: '视频链接',
      step1Title: '选择内容来源',
      btnReset: '重置',
      tabFile: '上传文件',
      tabLink: '视频链接',
      tabText: '粘贴文本',
      dropTitle: '拖拽文件到此处，或点击选择文件',
      dropSub: '自动识别格式并在本地浏览器提取内容',
      videoTranscriptLabel: '视频字幕 / 文稿（可选）',
      videoTranscriptPlaceholder: '在此粘贴视频旁白、字幕或笔记...',
      videoUrlLabel: '视频链接（YouTube、Vimeo、TikTok 或直链 .mp4）',
      btnAnalyze: '解析',
      btnTryDemoLink: '试用 YouTube 示例',
      btnPasteClipboard: '从剪贴板粘贴',
      linkTranscriptLabel: '粘贴视频字幕 / 文稿',
      btnLoadSubtitle: '加载 .SRT/.VTT',
      linkTranscriptPlaceholder: 'YouTube 小技巧：打开视频 → “...更多” → “显示转写稿” → 复制并粘贴到此处。',
      textTitleLabel: '文档标题（可选）',
      textTitlePlaceholder: '例如：课程大纲、第四季度会议纪要...',
      directTextLabel: '需要摘要的文本内容',
      btnTryOutlineSample: '试用大纲示例 (I / - / +)',
      directTextPlaceholder: '',
      wordUnit: '字/词',
      optLength: '每条精简程度',
      lenShort: '超精简',
      lenMedium: '适中',
      lenDetailed: '保留细节',
      optStyle: '呈现方式',
      styleBullets: '保留大纲 / 要点列表',
      styleParagraph: '精炼段落',
      styleOutline: '大纲与复习问答',
      styleTimeline: '按章节 / 时间戳',
      engineLocalLabel: '本地快速模式（离线）',
      engineLocalDesc: '无需 API Key • 本地保留全部主干要点与 1–2 条核心子项 (+)',
      engineAiLabel: (p) => `AI 增强模式 (${p})`,
      engineAiDesc: (m) => `模型：${m} • 浏览器直连`,
      engineAiNoKeyLabel: 'AI 模式（未填写 API Key）',
      engineAiNoKeyDesc: '点击右上角“AI 设置”添加密钥',
      btnSummarize: '立即摘要',
      step2Title: '摘要结果',
      emptyTitle: 'ClockText 已就绪',
      emptySub: '在左侧上传 <strong>.pdf、.pptx、.doc、图片、视频</strong> 或粘贴 <strong>大纲 / 文本</strong> — 也可点击下方示例体验：',
      demoPdfTitle: '数字化转型报告',
      demoPdfSub: '4 页 PDF（可测试 A→B 选页）',
      demoPptxTitle: '应用 AI 课程幻灯片',
      demoPptxSub: '6 页含标题与要点',
      demoImgTitle: '白板会议笔记',
      demoImgSub: 'OCR 提取的会议纪要',
      demoLinkTitle: '深度工作视频文稿',
      demoLinkSub: '含具体时间戳',
      badgeImgShort: '图片',
      metricRatio: '精简比例',
      metricOrig: '原文字/词数',
      metricSum: '摘要字/词数',
      metricTime: '节省阅读',
      timeUnit: '分钟',
      rtabSummary: '摘要内容',
      rtabInsights: '关键词与要点',
      rtabRaw: '提取原文',
      rawSearchPlaceholder: '在提取的内容中快速搜索...',
      btnCopy: '复制',
      btnTxt: '下载 .TXT',
      btnMd: '下载 .MD',
      btnPrint: '打印 / 存为 PDF',
      featHeading: '轻量、多语言、注重隐私',
      featSub: '独立拆分为 HTML、CSS、JS 文件，支持中文、英文与越南语。',
      f1Title: '数据留在本地设备',
      f1Desc: 'PDF、PPTX、DOC、图片和视频均通过浏览器 JavaScript 本地解析。离线模式下不会上传任何文件。',
      f2Title: '保留主干，精简子项',
      f2Desc: '自动识别 I:、-、+ 层级，完整保留所有主干要点 (-)，每组子项 (+) 仅保留 1–2 条核心内容并高度精简。',
      f3Title: 'PDF 自定义页码范围',
      f3Desc: '面对较长的 PDF 文档，可直接指定从第 A 页到第 B 页，仅摘要需要的章节。',
      compatHeading: '支持格式与处理说明',
      compatSub: '清晰说明纯浏览器端处理能力以及搭配 AI API Key 后的增强效果。',
      thSource: '内容类型',
      thFormat: '文件格式',
      thBrowser: '浏览器本地处理',
      thAi: '搭配 AI API Key 增强',
      rowPdfBrowser: '通过 pdf.js 按页码 A–B 提取文字并逐条精简',
      rowPdfAi: '理解表格并生成更自然的摘要',
      rowPptxBrowser: '通过 JSZip 解压 XML，读取每页幻灯片及演讲备注',
      rowPptxAi: '整合演示文稿并生成复习问答',
      rowDocBrowser: '使用 mammoth.js 读取完整 .docx；旧版 .doc 基础扫描',
      rowDocAi: '润色正式报告与公文',
      rowImgBrowser: '预览、提取主色并执行 OCR（中/英/越）',
      rowImgAi: '直接描述照片、图表与流程图（Gemini Vision）',
      rowVidBrowser: '播放预览、时长分辨率及抓取 4 张关键帧',
      rowVidAi: '结合关键帧图像与 .srt/.vtt 字幕深度分析',
      rowLinkBrowser: '识别视频 ID、嵌入播放并摘要粘贴的字幕文稿',
      rowLinkAi: '深度内容总结与智能时间轴分段',
      footerLeft: '<strong>ClockText</strong> — 纯 HTML/CSS/JS 分离文件架构，无需服务器直接打开。',
      footerRight: 'API 密钥、语言偏好与历史记录均保存在本地 <code>localStorage</code>。',
      settingsTitle: 'AI 增强设置（可选）',
      settingsPrivacy: 'API Key 仅保存在您的浏览器 (<code>localStorage</code>) 中，并直接请求对应服务商。不填写仍可使用本地离线摘要。',
      lblProvider: 'AI 服务商',
      optGemini: 'Google Gemini（支持图片与视频关键帧识别）',
      optOpenai: 'OpenAI / 兼容 Chat Completions 接口',
      lblModel: '模型名称',
      lblEndpoint: 'Base URL（可选，用于兼容 OpenAI 接口）',
      btnClearKey: '清除密钥',
      btnCancel: '取消',
      btnSave: '保存设置',
      historyTitle: '最近摘要历史',
      historyEmpty: '当前浏览器尚未保存任何摘要记录。',
      btnClearHistory: '清空全部历史',
      btnClose: '关闭',
      btnDelete: '删除',
      btnOpenSource: '打开原文 ↗',
      btnRunOcr: '运行 OCR',
      colorLabel: '主色调：',
      pdfRangeTitle: '页码范围',
      pdfFrom: '第',
      pdfTo: '至',
      pdfApply: '应用',
      pdfAll: '全部',
      pdfPagePrefix: '第',
      pdfMetaRange: (a, b, total) => `第 ${a}–${b} 页 / 共 ${total} 页`,
      pdfInvalidRange: '起始页码不能大于结束页码。',
      pdfRangeUpdated: (a, b, w) => `已加载第 ${a}–${b} 页（${w} 字/词）`,
      pdfScanNote: '所选页码未检测到可选文字（可能是扫描版图片 PDF）。请尝试其他页码或截图运行 OCR。',
      outlineHeading: '精简易记大纲',
      qaHeading: '复习问答建议',
      qaQ: (kw) => `关于“${kw}”的核心要点是什么？`,
      qaAPrefix: '答：',
      qaQPrefix: '问：',
      kwHeading: '高频关键词与短语',
      top3Heading: '3 大核心要点',
      noKw: '关键词数据不足。',
      tagLocal: '⚡ 本地精简',
      tagPreserved: (kept, total) => `📌 核心要点 ${kept}/${total}`,
      tagAi: (p) => `✨ AI (${p})`,
      toastReset: '已重置输入区域',
      toastLoaded: (n) => `已成功加载：${n}`,
      toastDone: '已完整保留要点并完成精简！',
      toastCopied: '已复制摘要到剪贴板！',
      toastCopyFail: '无法自动复制，请手动选中复制。',
      toastNeedInput: '请先上传文件、粘贴文本或选择示例。',
      toastNeedOcr: '请先点击图片上的“运行 OCR”，或开启 Gemini AI 直接识别图片。',
      toastNeedTranscript: '请在下方粘贴视频字幕/文稿（或为本地视频开启 Gemini AI）。',
      toastNoText: '没有可供摘要的文本内容。',
      toastSavedSettings: 'AI 设置已保存至本地！',
      toastClearedKey: '已清除 API Key',
      toastClearedHistory: '已清空历史记录',
      toastHistoryLoaded: '已从历史记录恢复摘要',
      toastAiKeyHint: '提示：点击右上角“AI 设置”添加 Gemini 或 OpenAI 密钥。',
      toastInvalidUrl: '链接无效（请以 https:// 开头）',
      toastEnterUrl: '请先输入视频链接',
      toastLinkOk: (p) => `已识别 ${p} 链接`,
      toastClipboardFail: '浏览器限制自动读取剪贴板，请按 Ctrl+V 粘贴。',
      toastPasted: '已从剪贴板粘贴链接',
      toastSubLoaded: (n) => `已加载字幕文件：${n}`,
      toastOcrDone: 'OCR 文字识别完成！',
      toastOcrEmpty: '未在图片中检测到清晰文字。',
      corsWarning: (p) => `由于纯 HTML 网页受浏览器 CORS 限制，无法自动抓取 ${p} 的字幕。请在下方粘贴转写稿或上传 .srt/.vtt 字幕文件。`,
      demoNote: '当前展示示例数据，方便立即体验完整摘要流程。',
      imgNote: '选择 OCR 语言后点击“运行 OCR”本地识别文字，或开启 Gemini AI 直接描述照片和图表。',
      videoNote: '已截取 4 张关键帧缩略图。您可以在下方粘贴字幕文稿，或开启 Gemini AI 分析画面内容。',
      pptLegacyNote: '旧版二进制 .ppt 无法在浏览器直接解压，请另存为 .pptx 或 PDF。',
      docLegacyNote: '旧版 .doc 可能出现乱码，建议另存为 .docx 或 PDF。',
      aiLangName: '简体中文',
      progReadingPdf: (a, b) => `正在提取 PDF 第 ${a}/${b} 页...`,
      progSummarizing: (ai) => ai ? '正在请求 AI 服务...' : '正在识别层级并精简每条要点...',
      progDone: '完成！',
      exportSummaryTitle: '摘要',
      exportSource: '来源',
      exportReduced: '精简',
      exportKeyPoints: '精简后要点',
      exportKeywords: '关键词',
      typeLabels: { pdf: 'PDF', pptx: 'PPTX', doc: 'DOC/DOCX', image: '图片', video: '视频', link: '视频链接', text: '文本' }
    }
  };

  const OUTLINE_SAMPLES = {
    vi: {
      title: 'Điều kiện tự nhiên (Mẫu dàn ý)',
      text: `I: Điều kiện tự nhiên
- Vị trí địa lí: nằm ở trung tâm của khu vực Đông Nam Á, đóng vai trò quan trọng trong việc kết nối giao thương giữa đất liền và trên biển.
+ Phía Bắc tiếp giáp với vùng núi cao hiểm trở, có nhiều loại khoáng sản quý hiếm như than đá, sắt và bô-xít.
+ Phía Nam hướng ra biển lớn với đường bờ biển dài hơn 3.200 km, rất thuận lợi để phát triển kinh tế biển và du lịch.
- Khí hậu: mang tính chất nhiệt đới ẩm gió mùa, có sự phân hóa rõ rệt theo mùa và theo độ cao địa hình.
+ Mùa mưa kéo dài từ tháng 5 đến tháng 10, lượng mưa trung bình đạt khoảng 1.800 mm/năm.
+ Mùa khô từ tháng 11 đến tháng 4 năm sau, thời tiết khô ráo nhưng dễ xảy ra hạn hán ở một số khu vực.
II: Thuận lợi và khó khăn
- Thuận lợi: nguồn tài nguyên đa dạng giúp cho việc phát triển nông nghiệp nhiệt đới và công nghiệp khai khoáng được thực hiện thuận lợi hơn.
- Khó khăn: thường xuyên chịu ảnh hưởng trực tiếp từ thiên tai như bão, lũ lụt và sạt lở đất vào mùa mưa.`
    },
    en: {
      title: 'Natural Conditions (Outline sample)',
      text: `I: Natural Conditions
- Geographic location: located in the center of Southeast Asia, playing an important role in connecting overland and maritime trade routes.
+ The north borders rugged mountain ranges that contain valuable mineral resources such as coal, iron, and bauxite.
+ The south opens toward the sea with more than 3,200 km of coastline, which is very favorable for developing marine economy and tourism.
- Climate: characterized by a humid tropical monsoon climate with clear seasonal and elevation variations.
+ The rainy season lasts from May to October, with average rainfall reaching approximately 1,800 mm per year.
+ The dry season runs from November to April, with dry weather that can lead to droughts in some regions.
II: Opportunities and Challenges
- Opportunities: diverse natural resources make it easier to develop tropical agriculture and mining industries.
- Challenges: the region frequently faces direct impacts from natural disasters such as storms, floods, and landslides during the rainy season.`
    },
    zh: {
      title: '自然条件（大纲示例）',
      text: `I: 自然条件
- 地理位置：位于东南亚中心地带，在连接陆路与海上贸易通道方面发挥着非常重要的作用。
+ 北部与险峻的高山地区接壤，蕴藏着丰富的矿产资源，例如煤炭、铁矿和铝土矿。
+ 南部面向大海，拥有超过 3200 公里的海岸线，非常有利于发展海洋经济和旅游业。
- 气候特征：属于热带季风湿润气候，随着季节和海拔高度变化而呈现明显的差异。
+ 雨季从 5 月持续到 10 月，年平均降水量大约达到 1800 毫米。
+ 旱季从 11 月到次年 4 月，天气干燥，但在部分地区容易发生干旱。
II: 优势与挑战
- 优势：多元化的自然资源能够帮助发展热带农业以及矿产开采产业。
- 挑战：雨季期间经常受到台风、洪水和山体滑坡等自然灾害的直接影响。`
    }
  };

  const DEMOS_BY_LANG = {
    vi: {
      pdf: {
        type: 'pdf',
        title: 'Bao_cao_Chuyen_doi_so_2026.pdf',
        pages: [
          'Báo cáo tổng quan Chuyển đổi số Doanh nghiệp Việt Nam năm 2026. Trong năm 2026, hơn 68% doanh nghiệp vừa và nhỏ tại Việt Nam đã triển khai ít nhất một giải pháp số hóa quy trình vận hành, tăng 19% so với năm 2024. Mục tiêu trọng tâm là cắt giảm chi phí hành chính, tự động hóa chăm sóc khách hàng và khai thác dữ liệu theo thời gian thực.',
          'Ba trụ cột chuyển đổi số hiệu quả. Thứ nhất, hạ tầng đám mây giúp doanh nghiệp linh hoạt mở rộng tài nguyên mà không tốn chi phí đầu tư máy chủ lớn ban đầu. Thứ hai, số hóa quy trình nội bộ như phê duyệt điện tử, quản lý kho và hóa đơn thông minh rút ngắn trung bình 42% thời gian xử lý công việc. Thứ ba, ứng dụng AI tạo sinh hỗ trợ phân tích báo cáo, tổng hợp tài liệu và cá nhân hóa trải nghiệm khách hàng.',
          'Rào cản và thách thức lớn nhất. Khảo sát chỉ ra ba rào cản phổ biến: thiếu nhân sự có kỹ năng dữ liệu (54%), tâm lý ngại thay đổi của bộ máy cũ (38%) và lo ngại về an toàn thông tin (46%). Đặc biệt, nhiều doanh nghiệp đầu tư công cụ rời rạc khiến dữ liệu bị phân mảnh, không thể kết nối liên phòng ban.',
          'Lộ trình khuyến nghị cho giai đoạn 2026–2028. Doanh nghiệp nên bắt đầu từ những bài toán nhỏ có thể đo lường ROI trong 90 ngày, chuẩn hóa dữ liệu gốc trước khi mở rộng AI, và tổ chức đào tạo nội bộ định kỳ. Việc thiết lập chính sách bảo mật và phân quyền truy cập rõ ràng là điều kiện bắt buộc để phát triển bền vững.'
        ]
      },
      pptx: {
        type: 'pptx',
        title: 'Bai_giang_Tri_tue_nhan_tao_ung_dung.pptx',
        meta: 'PPTX • 6 slide • 4.1 MB (Mẫu)',
        text: `[Slide 1] Trí tuệ nhân tạo ứng dụng trong học tập và công việc.
- Mục tiêu bài giảng: Hiểu bản chất AI hiện đại, biết cách giao tiếp hiệu quả với mô hình ngôn ngữ lớn và tránh các lỗi phổ biến khi kiểm chứng thông tin.

[Slide 2] AI không thay thế tư duy phản biện.
- Các mô hình AI xử lý nhanh khối lượng lớn văn bản, mã nguồn và hình ảnh.
+ Tuy nhiên, chúng vẫn có thể tạo ra thông tin thiếu chính xác (hallucination).
+ Người dùng luôn cần đối chiếu nguồn gốc đối với số liệu pháp lý, y tế và tài chính.

[Slide 3] Công thức đặt câu lệnh (Prompt) hiệu quả.
- Một prompt tốt nên gồm 4 thành phần rõ ràng: Vai trò của AI, Bối cảnh nhiệm vụ, Ràng buộc đầu ra và Định dạng mong muốn (bảng, gạch đầu dòng hoặc đoạn văn ngắn).

[Slide 4] Ứng dụng thực tế cho sinh viên và nhân viên văn phòng.
- Tóm tắt tài liệu dài hàng chục trang trong vài giây.
- Chuyển đổi biên bản họp thành danh sách công việc kèm người phụ trách và hạn chót.
- Hỗ trợ dịch thuật tự nhiên và tạo bộ câu hỏi ôn tập theo từng chương.

[Slide 5] Nguyên tắc bảo mật khi sử dụng AI công cộng.
- Tuyệt đối không dán mật khẩu, API key, số CCCD, dữ liệu lương hoặc hợp đồng mật của công ty lên các công cụ AI chưa được phê duyệt.

[Slide 6] Kết luận và bài tập thực hành.
- Hãy chọn một báo cáo thực tế, thử tóm tắt ở 3 độ dài khác nhau và tự kiểm tra lại xem ý quan trọng nhất có được giữ nguyên hay không.`
      },
      image: {
        type: 'image',
        title: 'Ghi_chu_hop_san_pham_Q4.png',
        meta: 'Hình ảnh • OCR tiếng Việt • 1920×1080 (Mẫu)',
        text: `BIÊN BẢN HỌP SẢN PHẨM QUÝ 4 - NGÀY 18/12
- Thành phần tham dự: Minh (Sản phẩm), Lan (Thiết kế), Hùng (Kỹ thuật), Thảo (Marketing).
- Số liệu chính: Tỷ lệ giữ chân người dùng sau 7 ngày đạt 41%, tăng nhẹ 4% so với tháng trước.
+ Hạn chế: Trang tải file còn chậm khi xử lý PDF nhiều hình ảnh và người dùng mới còn bối rối ở bước chọn phạm vi trang.
- Quyết định cho bản ClockText v2.0: Tinh gọn giao diện kéo thả, bổ sung bộ chọn trang PDF từ A đến B, hỗ trợ đa ngôn ngữ Việt/Anh/Trung và thanh tiến trình chi tiết khi chạy OCR.
- Phân công: Lan hoàn thiện thiết kế Dark Mode trước thứ Tư.
+ Hùng tối ưu tốc độ giải nén PPTX.
+ Thảo chuẩn bị video hướng dẫn 60 giây.`
      },
      link: {
        type: 'link',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        title: 'Phương pháp học sâu Deep Work hiệu quả (Mẫu)',
        meta: 'YouTube • 14:20',
        text: `[00:00] Xin chào các bạn, hôm nay chúng ta nói về phương pháp Deep Work — khả năng tập trung sâu không bị phân tâm trong thế giới đầy thông báo.
[01:35] Nghiên cứu cho thấy mỗi lần bạn chuyển từ tài liệu sang kiểm tra tin nhắn điện thoại, não bộ mất trung bình khoảng 23 phút để quay lại mức độ tập trung ban đầu.
[03:20] Nguyên tắc đầu tiên là thiết lập khung giờ tập trung cố định từ 60 đến 90 phút mỗi sáng, trước khi mở email hoặc mạng xã hội.
[05:45] Nguyên tắc thứ hai là dọn sạch môi trường số: tắt toàn bộ thông báo đẩy, chỉ giữ mở duy nhất một cửa sổ làm việc và đặt điện thoại ở phòng khác.
[08:10] Nguyên tắc thứ ba là ghi chép chủ động bằng cách tự tóm tắt lại nội dung bằng lời của mình sau mỗi 30 phút học.
[10:50] Cuối cùng, hãy nghỉ giải lao đúng cách: đi bộ nhẹ, uống nước hoặc nghỉ 10 phút thay vì lướt video ngắn.`
      }
    },
    en: {
      pdf: {
        type: 'pdf',
        title: 'Digital_Transformation_Report_2026.pdf',
        pages: [
          'Overview of Enterprise Digital Transformation in 2026. Over 68% of small and mid-sized businesses have adopted at least one digital workflow solution, up 19% from 2024. The primary goals are reducing administrative costs, automating customer support, and unlocking real-time operational data.',
          'Three pillars of effective transformation. First, cloud infrastructure lets teams scale flexibly without large upfront server costs. Second, digitizing approvals, inventory, and smart invoicing cuts average processing time by 42%. Third, generative AI helps analyze reports, summarize documents, and personalize customer journeys.',
          'Key barriers and challenges. Survey respondents highlight three common obstacles: shortage of data-skilled talent (54%), resistance to organizational change (38%), and cybersecurity concerns (46%). Many firms also buy disconnected tools that create fragmented data silos across departments.',
          'Recommended roadmap for 2026–2028. Teams should start with focused pilots delivering measurable ROI within 90 days, standardize core data before scaling AI, and run regular internal training. Clear security policies and role-based access control are mandatory foundations for sustainable growth.'
        ]
      },
      pptx: {
        type: 'pptx',
        title: 'Applied_AI_Lecture_Slides.pptx',
        meta: 'PPTX • 6 slides • 4.1 MB (Sample)',
        text: `[Slide 1] Applied Artificial Intelligence for Study and Work.
- Objectives: Understand modern AI fundamentals, write effective prompts for large language models, and verify generated facts carefully.

[Slide 2] AI does not replace critical thinking.
- Models process huge volumes of text, code, and images rapidly.
+ Yet they can still hallucinate incorrect details.
+ Always double-check primary sources for legal, medical, and financial numbers.

[Slide 3] Four parts of a strong prompt.
- Include clear Role, Context, Constraints, and Output Format (such as a table, bullet list, or concise paragraph).

[Slide 4] Everyday applications.
- Summarize 40-page reports in seconds.
- Convert meeting notes into assigned action items with deadlines.
- Translate naturally and generate chapter review quizzes.

[Slide 5] Privacy guidelines.
- Never paste passwords, API keys, personal IDs, payroll records, or confidential contracts into unapproved public AI tools.

[Slide 6] Practice exercise.
- Pick a real report, summarize it at three lengths, and verify that every critical number and conclusion remains intact.`
      },
      image: {
        type: 'image',
        title: 'Q4_Product_Meeting_Whiteboard.png',
        meta: 'Image • OCR English • 1920×1080 (Sample)',
        text: `Q4 PRODUCT MEETING NOTES - DEC 18
- Attendees: Alex (Product), Mia (Design), David (Engineering), Sarah (Marketing).
- Metrics: Day-7 user retention reached 41%, up 4% from last month.
+ Issues: Large image-heavy PDFs still feel slow and users requested selecting exact PDF pages.
- Decisions for ClockText v2.0: Add PDF page range selection (from page A to B), full support for English, Vietnamese, and Chinese, and clearer OCR progress indicators.
- Owners: Mia finishes Dark Mode updates by Wednesday.
+ David optimizes PPTX extraction speed.
+ Sarah prepares a 60-second launch walkthrough.`
      },
      link: {
        type: 'link',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        title: 'How to Practice Deep Work Effectively (Sample)',
        meta: 'YouTube • 14:20',
        text: `[00:00] Today we are exploring Deep Work — the ability to focus deeply without distraction in a notification-heavy world.
[01:35] Studies show that every time you switch from a document to check your phone, it takes roughly 23 minutes to return to full focus.
[03:20] Rule one: block a fixed 60 to 90 minute morning session before opening email or social media.
[05:45] Rule two: clean your digital environment by turning off push notifications, keeping one window open, and placing your phone in another room.
[08:10] Rule three: take active notes by summarizing concepts in your own words every 30 minutes instead of passive highlighting.
[10:50] Finally, take real breaks: walk, drink water, or rest your eyes for 10 minutes instead of scrolling short videos.`
      }
    },
    zh: {
      pdf: {
        type: 'pdf',
        title: '2026_企业数字化转型报告.pdf',
        pages: [
          '2026 年企业数字化转型总览。截至 2026 年，超过 68% 的中小企业已部署至少一项业务流程数字化方案，较 2024 年增长 19%。核心目标是降低行政成本、实现客户服务自动化，并实时挖掘业务数据价值。',
          '高效转型的三大支柱。首先，云基础设施帮助企业灵活扩展算力，无需前期巨额服务器投入。其次，电子审批、智能仓储与电子发票将内部处理时间平均缩短 42%。第三，生成式 AI 可协助分析报表、汇总文档并提供个性化客户体验。',
          '主要障碍与挑战。调研显示三大常见问题：缺乏数据分析人才（54%）、团队对变革存在顾虑（38%）以及信息安全风险（46%）。此外，许多企业采购互不兼容的工具，导致数据孤岛无法跨部门共享。',
          '2026–2028 年实施建议。企业应从 90 天内可衡量投资回报率（ROI）的小场景切入，先完成基础数据标准化再扩大 AI 应用，并定期开展内部培训。完善的安全策略与权限管理是可持续发展的必要前提。'
        ]
      },
      pptx: {
        type: 'pptx',
        title: '应用人工智能课程讲义.pptx',
        meta: 'PPTX • 6 页 • 4.1 MB（示例）',
        text: `[Slide 1] 人工智能在学习与工作中的应用。
- 课程目标：理解现代 AI 的基本原理，掌握高效提问技巧，并学会核实生成内容。

[Slide 2] AI 无法替代批判性思维。
- 大模型可以快速处理大量文本、代码和图像。
+ 但仍可能产生不准确的“幻觉”。
+ 涉及法律、医疗和财务数据时务必核对原始来源。

[Slide 3] 高效提示词的四个要素。
- 一个清晰的提示词应包含角色定位、任务背景、输出限制以及期望格式（如表格、要点列表或简短段落）。

[Slide 4] 日常实用场景。
- 几秒钟摘要数十页报告。
- 将会议记录转化为带负责人和截止日期的待办清单。
- 辅助自然翻译并生成章节复习题。

[Slide 5] 隐私与安全原则。
- 切勿将密码、API 密钥、身份证号、薪资数据或机密合同粘贴到未经授权的公共 AI 工具中。

[Slide 6] 练习建议。
- 选择一份真实报告，分别生成三种长度的摘要，并检查关键数据与核心结论是否完整保留。`
      },
      image: {
        type: 'image',
        title: '第四季度产品会议白板笔记.png',
        meta: '图片 • 中文 OCR • 1920×1080（示例）',
        text: `第四季度产品会议纪要 - 12月18日
- 参会人员：林明（产品）、王兰（设计）、张伟（技术）、陈芳（市场）。
- 核心数据：7 日用户留存率达到 41%，环比提升 4%。
+ 待优化：含大量图片的 PDF 解析速度偏慢，且新用户希望能够自选 PDF 的起止页码。
- ClockText v2.0 决策：新增 PDF 第 A 页至第 B 页范围选择功能，全面支持中文、英文与越南语界面，并优化 OCR 进度提示。
- 任务分工：王兰于周三前完成深色模式优化。
+ 张伟提升 PPTX 解压速度。
+ 陈芳准备 60 秒功能演示视频。`
      },
      link: {
        type: 'link',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        title: '高效深度工作 Deep Work 方法（示例）',
        meta: 'YouTube • 14:20',
        text: `[00:00] 欢迎来到本期视频，今天我们来聊深度工作——在充满通知的时代保持高度专注的能力。
[01:35] 研究表明，每当你从文档切换到查看手机消息，大脑平均需要 23 分钟才能重新进入完全专注状态。
[03:20] 第一条原则是每天早晨固定安排 60 到 90 分钟的专注时间，在这之前不打开邮件和社交媒体。
[05:45] 第二条原则是清理数字环境：关闭所有推送通知，只保留一个工作窗口，并把手机放到另一个房间。
[08:10] 第三条原则是主动笔记：每学习 30 分钟就用自己的话总结核心要点，而不是机械划线。
[10:50] 最后要正确休息：散步、喝水或闭眼休息 10 分钟，避免刷短视频让大脑更加疲劳。`
      }
    }
  };

  // ========================
  // 2. STATE & STOPWORDS
  // ========================
  const STORAGE_KEYS = {
    theme: 'clocktext_theme_v1',
    lang: 'clocktext_lang_v1',
    history: 'clocktext_history_v1',
    settings: 'clocktext_ai_settings_v1'
  };

  const STOPWORDS_LATIN = new Set([
    'và', 'của', 'là', 'các', 'có', 'trong', 'cho', 'được', 'với', 'một', 'những',
    'này', 'để', 'từ', 'không', 'khi', 'đã', 'về', 'cũng', 'như', 'người', 'lại',
    'nhưng', 'vào', 'ra', 'thì', 'mà', 'còn', 'đến', 'sẽ', 'bị', 'trên', 'dưới',
    'sau', 'trước', 'tại', 'theo', 'vì', 'nếu', 'hay', 'hoặc', 'rằng', 'đó', 'đây',
    'đấy', 'kia', 'nó', 'họ', 'chúng', 'tôi', 'bạn', 'mình', 'ta', 'nhiều', 'rất',
    'hơn', 'nhất', 'chỉ', 'đang', 'vừa', 'mới', 'nên', 'cần', 'phải', 'thể', 'việc',
    'cách', 'làm', 'gì', 'nào', 'sao', 'đâu', 'do', 'bởi', 'qua', 'lên', 'xuống',
    'đi', 'nơi', 'lúc', 'đều', 'mọi', 'mỗi', 'cả', 'tất', 'cùng', 'nhau', 'rồi',
    'vậy', 'thế', 'lắm', 'quá', 'khá', 'hơi', 'khác', 'thêm', 'bằng', 'giữa',
    'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had', 'her', 'was',
    'one', 'our', 'out', 'has', 'have', 'this', 'that', 'with', 'from', 'they', 'been',
    'were', 'what', 'when', 'your', 'will', 'more', 'also', 'into', 'than', 'then',
    'about', 'their', 'there', 'which', 'would', 'could', 'should', 'still', 'just',
    'over', 'such', 'only', 'very', 'even', 'most', 'some', 'like', 'after', 'before',
    'trang', 'page', 'slide'
  ]);

  const STOPWORDS_ZH = new Set([
    '的', '了', '和', '是', '在', '我', '有', '就', '不', '人', '都', '一', '一个', '上',
    '也', '很', '到', '说', '要', '去', '你', '会', '着', '没有', '看', '好', '自己', '这',
    '那', '为', '与', '及', '或', '而', '但', '并', '被', '将', '把', '对', '从', '向',
    '于', '中', '后', '前', '更', '最', '还', '只', '可以', '能够', '通过', '进行', '以及',
    '如果', '因为', '所以', '因此', '然而', '但是', '虽然', '或者', '已经', '正在', '应该',
    '需要', '非常', '十分', '他们', '我们', '你们', '这些', '那些', '这个', '那个', '其中'
  ]);

  const TYPE_CLS = {
    pdf: 'tag-pdf', pptx: 'tag-pptx', doc: 'tag-doc',
    image: 'tag-img', video: 'tag-vid', link: 'tag-link', text: 'tag-doc'
  };

  let activePdfDoc = null;
  const activePdfPageCache = new Map();

  const state = {
    lang: 'vi',
    activeTab: 'file',
    summaryLength: 'medium',
    ocrLang: 'vie+eng',
    currentSource: {
      type: 'file',
      title: '',
      meta: '',
      text: '',
      url: '',
      imageDataUrl: null,
      imageMime: null,
      imageInfo: null,
      videoFrames: [],
      extractedReady: false,
      notes: '',
      pdfTotalPages: 0,
      pdfFrom: 1,
      pdfTo: 1,
      pdfIsDemo: false,
      pdfDemoPages: null,
      fileSize: 0
    },
    lastResult: null,
    history: [],
    settings: {
      provider: 'gemini',
      apiKey: '',
      model: 'gemini-2.5-flash',
      endpoint: 'https://api.openai.com/v1/chat/completions'
    }
  };

  // ========================
  // 3. HELPERS & I18N APPLY
  // ========================
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const t = (key, ...args) => {
    const dict = I18N[state.lang] || I18N.vi;
    const val = dict[key] !== undefined ? dict[key] : I18N.vi[key];
    return typeof val === 'function' ? val(...args) : val;
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function formatBytes(bytes) {
    if (!bytes) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1);
    return `${(bytes / Math.pow(k, i)).toFixed(i === 0 ? 0 : 1)} ${sizes[i]}`;
  }

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return '00:00';
    const s = Math.floor(sec);
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return h > 0 ? `${h}:${pad(m)}:${pad(r)}` : `${pad(m)}:${pad(r)}`;
  }

  function countWords(text) {
    const clean = String(text || '').trim();
    if (!clean) return 0;
    const cjkChars = (clean.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
    const nonCjk = clean.replace(/[\u4e00-\u9fff\u3400-\u4dbf]+/g, ' ').trim();
    const latinWords = nonCjk ? nonCjk.split(/\s+/).filter(Boolean).length : 0;
    return cjkChars + latinWords;
  }

  function hasCjk(text) {
    return /[\u4e00-\u9fff]/.test(String(text || ''));
  }

  function pageMarker(num) {
    if (state.lang === 'zh') return `[第 ${num} 页]`;
    if (state.lang === 'en') return `[Page ${num}]`;
    return `[Trang ${num}]`;
  }

  function toast(message, type = 'info') {
    const container = $('#toastContainer');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = '0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 3200);
  }

  function setProgress(show, text = '', pct = 0) {
    const wrap = $('#progressWrap');
    wrap.classList.toggle('show', show);
    if (show) {
      $('#progressText').textContent = text;
      $('#progressPct').textContent = `${Math.round(pct)}%`;
      $('#progressFill').style.width = `${Math.max(0, Math.min(100, pct))}%`;
    }
  }

  function applyLanguage(lang) {
    state.lang = I18N[lang] ? lang : 'vi';
    document.documentElement.setAttribute('lang', state.lang === 'zh' ? 'zh-CN' : state.lang);
    document.title = t('pageTitle');
    $('#langSelect').value = state.lang;

    if (state.lang === 'zh') state.ocrLang = 'chi_sim+eng';
    else if (state.lang === 'en') state.ocrLang = 'eng';
    else state.ocrLang = 'vie+eng';

    $$('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    $$('[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    $$('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
    });

    $('#directWordCount').textContent = `${countWords($('#directTextInput').value)} ${t('wordUnit')}`;
    updateEngineUI();
    if (state.currentSource.title && state.activeTab === 'file') {
      renderFilePreview();
    }
    if (state.lastResult) {
      renderResult(state.lastResult);
    }
    try { localStorage.setItem(STORAGE_KEYS.lang, state.lang); } catch (_) {}
  }

  // ========================
  // 4. THEME & STORAGE
  // ========================
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    $('#themeIconSun').classList.toggle('hidden', theme === 'dark');
    $('#themeIconMoon').classList.toggle('hidden', theme !== 'dark');
    try { localStorage.setItem(STORAGE_KEYS.theme, theme); } catch (_) {}
  }

  function loadSettings() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEYS.settings) ||
        localStorage.getItem('tomtat_ai_settings_v1') || 'null'
      );
      if (saved && typeof saved === 'object') state.settings = { ...state.settings, ...saved };
    } catch (_) {}
    updateEngineUI();
  }

  function saveSettingsToStorage() {
    try { localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(state.settings)); } catch (_) {}
    updateEngineUI();
  }

  function updateEngineUI() {
    const hasKey = Boolean(state.settings.apiKey && state.settings.apiKey.trim());
    $('#apiStatusDot').classList.toggle('active', hasKey);
    const aiOn = $('#useAiToggle').checked;
    if (aiOn && hasKey) {
      const pName = state.settings.provider === 'gemini' ? 'Gemini' : 'OpenAI';
      $('#engineModeLabel').textContent = t('engineAiLabel', pName);
      $('#engineModeDesc').textContent = t('engineAiDesc', state.settings.model || 'default');
    } else if (aiOn && !hasKey) {
      $('#engineModeLabel').textContent = t('engineAiNoKeyLabel');
      $('#engineModeDesc').textContent = t('engineAiNoKeyDesc');
    } else {
      $('#engineModeLabel').textContent = t('engineLocalLabel');
      $('#engineModeDesc').textContent = t('engineLocalDesc');
    }
  }

  function loadHistory() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEYS.history) ||
        localStorage.getItem('tomtat_history_v1') || '[]'
      );
      state.history = Array.isArray(saved) ? saved : [];
    } catch (_) { state.history = []; }
    $('#historyCount').textContent = String(state.history.length);
  }

  function pushHistory(result) {
    const localeMap = { vi: 'vi-VN', en: 'en-US', zh: 'zh-CN' };
    const entry = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toLocaleString(localeMap[state.lang] || 'vi-VN'),
      ...result
    };
    state.history.unshift(entry);
    if (state.history.length > 20) state.history = state.history.slice(0, 20);
    try { localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(state.history)); } catch (_) {}
    $('#historyCount').textContent = String(state.history.length);
  }

  // ========================
  // 5. TABS & RESET
  // ========================
  function switchSourceTab(tab) {
    state.activeTab = tab;
    $$('.source-tab').forEach((btn) => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    $('#pane-file').classList.toggle('hidden', tab !== 'file');
    $('#pane-link').classList.toggle('hidden', tab !== 'link');
    $('#pane-text').classList.toggle('hidden', tab !== 'text');
  }

  function switchResultTab(rtab) {
    $$('.result-tab').forEach((btn) => btn.classList.toggle('active', btn.dataset.rtab === rtab));
    $('#rtab-summary').classList.toggle('hidden', rtab !== 'summary');
    $('#rtab-insights').classList.toggle('hidden', rtab !== 'insights');
    $('#rtab-raw').classList.toggle('hidden', rtab !== 'raw');
  }

  function clearCurrentInput() {
    activePdfDoc = null;
    activePdfPageCache.clear();
    state.currentSource = {
      type: state.activeTab, title: '', meta: '', text: '', url: '',
      imageDataUrl: null, imageMime: null, imageInfo: null, videoFrames: [],
      extractedReady: false, notes: '',
      pdfTotalPages: 0, pdfFrom: 1, pdfTo: 1, pdfIsDemo: false, pdfDemoPages: null, fileSize: 0
    };
    $('#fileInput').value = '';
    $('#filePreviewArea').innerHTML = '';
    $('#videoTranscriptBox').classList.add('hidden');
    $('#videoTranscriptInput').value = '';
    $('#videoUrlInput').value = '';
    $('#linkPreviewArea').innerHTML = '';
    $('#linkTranscriptInput').value = '';
    $('#textTitleInput').value = '';
    $('#directTextInput').value = '';
    $('#directWordCount').textContent = `0 ${t('wordUnit')}`;
    setProgress(false);
    toast(t('toastReset'));
  }

  // ========================
  // 6. FILE PARSERS (WITH PDF PAGE RANGE A–B)
  // ========================
  function detectFileType(file) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const mime = (file.type || '').toLowerCase();
    if (ext === 'pdf' || mime === 'application/pdf') return 'pdf';
    if (ext === 'pptx' || ext === 'ppt' || mime.includes('presentation')) return 'pptx';
    if (ext === 'docx' || ext === 'doc' || mime.includes('wordprocessing') || mime === 'application/msword') return 'doc';
    if (mime.startsWith('image/') || ['png', 'jpg', 'jpeg', 'webp', 'gif', 'bmp'].includes(ext)) return 'image';
    if (mime.startsWith('video/') || ['mp4', 'webm', 'mov', 'ogg', 'mkv', 'm4v'].includes(ext)) return 'video';
    if (['srt', 'vtt', 'txt', 'md'].includes(ext) || mime.startsWith('text/')) return 'text';
    return 'unknown';
  }

  async function handleFileSelected(file) {
    if (!file) return;
    switchSourceTab('file');
    activePdfDoc = null;
    activePdfPageCache.clear();
    const type = detectFileType(file);
    const ext = (file.name.split('.').pop() || '').toUpperCase();

    state.currentSource = {
      type: type === 'unknown' ? 'text' : type,
      title: file.name,
      meta: `${ext || 'FILE'} • ${formatBytes(file.size)}`,
      text: '', url: '', imageDataUrl: null, imageMime: null, imageInfo: null, videoFrames: [],
      extractedReady: false, notes: '',
      pdfTotalPages: 0, pdfFrom: 1, pdfTo: 1, pdfIsDemo: false, pdfDemoPages: null, fileSize: file.size
    };

    $('#videoTranscriptBox').classList.add('hidden');
    setProgress(true, `${file.name}...`, 12);

    try {
      if (type === 'pdf') await parsePdfFile(file);
      else if (type === 'pptx') await parsePptxFile(file);
      else if (type === 'doc') await parseDocFile(file);
      else if (type === 'image') await parseImageFile(file);
      else if (type === 'video') await parseVideoFile(file);
      else if (type === 'text') {
        const raw = await file.text();
        const isSub = /\.(srt|vtt)$/i.test(file.name);
        state.currentSource.text = isSub ? cleanSubtitleText(raw) : raw.trim();
        state.currentSource.meta = `${ext} • ${formatBytes(file.size)} • ${countWords(state.currentSource.text)} ${t('wordUnit')}`;
        state.currentSource.extractedReady = true;
        renderFilePreview();
      } else {
        throw new Error('Unsupported file type. Please use .pdf, .pptx, .docx, .doc, image, video, or .txt/.srt/.vtt.');
      }
      setProgress(false);
      toast(t('toastLoaded', file.name), 'success');
    } catch (err) {
      console.error(err);
      setProgress(false);
      renderFilePreview(err.message || 'Error reading file');
      toast(err.message || 'Error reading file', 'error');
    }
  }

  async function extractPdfRange(fromPage, toPage) {
    const src = state.currentSource;
    const total = src.pdfTotalPages || 1;
    const a = Math.max(1, Math.min(total, parseInt(fromPage, 10) || 1));
    const b = Math.max(1, Math.min(total, parseInt(toPage, 10) || total));
    if (a > b) {
      toast(t('pdfInvalidRange'), 'error');
      return false;
    }

    const chunks = [];
    const span = b - a + 1;

    if (src.pdfIsDemo && Array.isArray(src.pdfDemoPages)) {
      for (let i = a; i <= b; i++) {
        const pageText = (src.pdfDemoPages[i - 1] || '').trim();
        if (pageText) chunks.push(`${pageMarker(i)} ${pageText}`);
      }
    } else if (activePdfDoc) {
      for (let i = a; i <= b; i++) {
        setProgress(true, t('progReadingPdf', i, total), 15 + ((i - a + 1) / span) * 80);
        let pageText = activePdfPageCache.get(i);
        if (pageText === undefined) {
          const page = await activePdfDoc.getPage(i);
          const content = await page.getTextContent();
          pageText = content.items.map((item) => (item.hasEOL ? `${item.str}\n` : `${item.str} `)).join('')
            .replace(/[ \t]+\n/g, '\n')
            .replace(/\n{3,}/g, '\n\n')
            .replace(/[ \t]{2,}/g, ' ')
            .trim();
          activePdfPageCache.set(i, pageText);
        }
        if (pageText) chunks.push(`${pageMarker(i)}\n${pageText}`);
      }
    }

    const fullText = chunks.join('\n\n').trim();
    const words = countWords(fullText);
    src.pdfFrom = a;
    src.pdfTo = b;
    src.text = fullText;
    src.extractedReady = true;
    src.meta = `PDF • ${t('pdfMetaRange', a, b, total)}${src.fileSize ? ` • ${formatBytes(src.fileSize)}` : ''} • ${words} ${t('wordUnit')}`;
    src.notes = !fullText ? t('pdfScanNote') : (src.pdfIsDemo ? t('demoNote') : '');
    renderFilePreview();
    setProgress(false);
    return true;
  }

  async function parsePdfFile(file) {
    if (typeof window.pdfjsLib === 'undefined') {
      throw new Error('pdf.js failed to load (check Internet connection). You can paste text in the "Paste text" tab.');
    }
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const arrayBuffer = await file.arrayBuffer();
    activePdfDoc = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    activePdfPageCache.clear();
    const total = activePdfDoc.numPages;
    state.currentSource.pdfTotalPages = total;
    state.currentSource.pdfIsDemo = false;
    const defaultTo = Math.min(total, 60);
    await extractPdfRange(1, defaultTo);
  }

  async function parsePptxFile(file) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    if (ext === 'ppt') {
      state.currentSource.notes = t('pptLegacyNote');
      renderFilePreview();
      return;
    }
    if (typeof window.JSZip === 'undefined') throw new Error('JSZip failed to load.');
    setProgress(true, 'PPTX...', 35);
    const zip = await window.JSZip.loadAsync(await file.arrayBuffer());
    const slideFiles = Object.keys(zip.files)
      .filter((name) => /^ppt\/slides\/slide\d+\.xml$/i.test(name))
      .sort((a, b) => parseInt(a.match(/slide(\d+)\.xml/i)[1], 10) - parseInt(b.match(/slide(\d+)\.xml/i)[1], 10));

    const parser = new DOMParser();
    const slides = [];
    for (let i = 0; i < slideFiles.length; i++) {
      const slidePath = slideFiles[i];
      const slideNum = slidePath.match(/slide(\d+)\.xml/i)[1];
      setProgress(true, `Slide ${i + 1}/${slideFiles.length}...`, 35 + ((i + 1) / Math.max(slideFiles.length, 1)) * 55);
      const doc = parser.parseFromString(await zip.files[slidePath].async('string'), 'application/xml');
      const paragraphs = Array.from(doc.getElementsByTagName('a:p'))
        .map((p) => {
          const text = Array.from(p.getElementsByTagName('a:t')).map((tn) => tn.textContent).join('').trim();
          const pPr = p.getElementsByTagName('a:pPr')[0];
          const lvl = pPr ? parseInt(pPr.getAttribute('lvl') || '0', 10) : 0;
          return text ? { text, lvl: isNaN(lvl) ? 0 : lvl } : null;
        })
        .filter(Boolean);

      let noteText = '';
      const notePath = `ppt/notesSlides/notesSlide${slideNum}.xml`;
      if (zip.files[notePath]) {
        const noteDoc = parser.parseFromString(await zip.files[notePath].async('string'), 'application/xml');
        noteText = Array.from(noteDoc.getElementsByTagName('a:t')).map((tn) => tn.textContent).join(' ').replace(/\s+/g, ' ').trim();
      }
      if (paragraphs.length || noteText) {
        const first = paragraphs[0]?.text || '';
        const bodyLines = paragraphs.slice(1).map((p) => {
          const prefix = p.lvl >= 1 ? '  + ' : '- ';
          return `${prefix}${p.text.replace(/^[-•*+]\s*/, '')}`;
        });
        let block = `[Slide ${slideNum}] ${first}`;
        if (bodyLines.length) block += `\n${bodyLines.join('\n')}`;
        if (noteText) block += `\n+ (${noteText})`;
        slides.push(block);
      }
    }
    const fullText = slides.join('\n\n').trim();
    state.currentSource.text = fullText;
    state.currentSource.meta = `PPTX • ${slideFiles.length} slides • ${formatBytes(file.size)} • ${countWords(fullText)} ${t('wordUnit')}`;
    state.currentSource.extractedReady = true;
    renderFilePreview();
  }

  async function parseDocFile(file) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const arrayBuffer = await file.arrayBuffer();
    if (ext === 'docx') {
      let extracted = '';
      if (typeof window.mammoth !== 'undefined') {
        setProgress(true, 'DOCX...', 50);
        const res = await window.mammoth.extractRawText({ arrayBuffer });
        extracted = (res.value || '').replace(/\n{3,}/g, '\n\n').trim();
      } else if (typeof window.JSZip !== 'undefined') {
        const zip = await window.JSZip.loadAsync(arrayBuffer);
        const docXml = zip.files['word/document.xml'];
        if (docXml) {
          const doc = new DOMParser().parseFromString(await docXml.async('string'), 'application/xml');
          extracted = Array.from(doc.getElementsByTagName('w:p'))
            .map((p) => Array.from(p.getElementsByTagName('w:t')).map((tn) => tn.textContent).join('').trim())
            .filter(Boolean).join('\n');
        }
      } else {
        throw new Error('DOCX library failed to load.');
      }
      state.currentSource.text = extracted;
      state.currentSource.meta = `DOCX • ${formatBytes(file.size)} • ${countWords(extracted)} ${t('wordUnit')}`;
      state.currentSource.extractedReady = true;
      renderFilePreview();
      return;
    }
    const bytes = new Uint8Array(arrayBuffer);
    const ascii = []; let run = '';
    for (let i = 0; i < Math.min(bytes.length, 400000); i++) {
      const b = bytes[i];
      if ((b >= 32 && b <= 126) || b === 10 || b === 13) run += String.fromCharCode(b);
      else { if (run.length >= 18 && /[a-zA-Z]{4,}/.test(run)) ascii.push(run.trim()); run = ''; }
    }
    const cleaned = ascii.filter((s) => !/^(Root Entry|WordDocument|Normal\.dotm|Microsoft)/i.test(s)).join('\n');
    state.currentSource.text = cleaned;
    state.currentSource.meta = `DOC • ${formatBytes(file.size)} • ${countWords(cleaned)} ${t('wordUnit')}`;
    state.currentSource.notes = t('docLegacyNote');
    state.currentSource.extractedReady = Boolean(cleaned);
    renderFilePreview();
  }

  async function parseImageFile(file) {
    setProgress(true, 'Image...', 40);
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Failed to read image'));
      reader.readAsDataURL(file);
    });
    const imgInfo = await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas'); c.width = 64; c.height = 64;
        const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0, 64, 64);
        const data = ctx.getImageData(0, 0, 64, 64).data;
        const buckets = new Map();
        for (let i = 0; i < data.length; i += 16) {
          const hex = `#${[data[i], data[i+1], data[i+2]].map((v) => Math.min(255, Math.round(v / 32) * 32).toString(16).padStart(2, '0')).join('')}`;
          buckets.set(hex, (buckets.get(hex) || 0) + 1);
        }
        resolve({
          width: img.naturalWidth, height: img.naturalHeight,
          colors: Array.from(buckets.entries()).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([h]) => h)
        });
      };
      img.src = dataUrl;
    });
    state.currentSource.imageDataUrl = dataUrl;
    state.currentSource.imageMime = file.type || 'image/png';
    state.currentSource.imageInfo = imgInfo;
    state.currentSource.meta = `${imgInfo.width}×${imgInfo.height}px • ${formatBytes(file.size)}`;
    state.currentSource.notes = t('imgNote');
    state.currentSource.extractedReady = true;
    renderFilePreview();
  }

  async function runImageOcr() {
    if (!state.currentSource.imageDataUrl) return;
    if (typeof window.Tesseract === 'undefined') {
      toast('Tesseract.js failed to load.', 'error');
      return;
    }
    const ocrLang = $('#ocrLangSelect')?.value || state.ocrLang || 'vie+eng';
    state.ocrLang = ocrLang;
    const btn = $('#runOcrBtn');
    if (btn) btn.disabled = true;
    setProgress(true, `OCR (${ocrLang})...`, 12);
    try {
      const result = await window.Tesseract.recognize(
        state.currentSource.imageDataUrl,
        ocrLang,
        {
          logger: (m) => {
            if (m.status === 'recognizing text') setProgress(true, `OCR (${ocrLang})...`, 30 + (m.progress || 0) * 65);
            else if (m.status) setProgress(true, `OCR: ${m.status}...`, 15 + (m.progress || 0) * 15);
          }
        }
      );
      const text = (result.data && result.data.text ? result.data.text : '').trim();
      state.currentSource.text = text;
      state.currentSource.notes = text ? `${countWords(text)} ${t('wordUnit')}` : t('toastOcrEmpty');
      renderFilePreview();
      setProgress(false);
      toast(text ? t('toastOcrDone') : t('toastOcrEmpty'), text ? 'success' : 'info');
    } catch (err) {
      console.error(err);
      setProgress(false);
      if (btn) btn.disabled = false;
      toast('OCR Error: ' + (err.message || err), 'error');
    }
  }

  async function parseVideoFile(file) {
    const videoUrl = URL.createObjectURL(file);
    state.currentSource.url = videoUrl;
    state.currentSource.notes = t('videoNote');
    $('#videoTranscriptBox').classList.remove('hidden');
    setProgress(true, 'Video...', 35);
    const videoEl = document.createElement('video');
    videoEl.preload = 'metadata'; videoEl.muted = true; videoEl.playsInline = true; videoEl.src = videoUrl;
    await new Promise((resolve) => { videoEl.onloadedmetadata = resolve; videoEl.onerror = resolve; });
    const duration = videoEl.duration || 0, w = videoEl.videoWidth || 0, h = videoEl.videoHeight || 0;
    state.currentSource.meta = `${formatTime(duration)} • ${w}×${h} • ${formatBytes(file.size)}`;

    const frames = [];
    if (duration > 0 && w > 0) {
      const ratios = [0.1, 0.35, 0.62, 0.85];
      const canvas = document.createElement('canvas');
      const tw = 360, th = Math.round((h / w) * tw) || 202;
      canvas.width = tw; canvas.height = th;
      const ctx = canvas.getContext('2d');
      for (let i = 0; i < ratios.length; i++) {
        const tm = duration * ratios[i];
        setProgress(true, `Frame ${i + 1}/4 (${formatTime(tm)})...`, 40 + (i + 1) * 14);
        await new Promise((resolve) => {
          const onSeek = () => {
            try { ctx.drawImage(videoEl, 0, 0, tw, th); frames.push({ time: formatTime(tm), dataUrl: canvas.toDataURL('image/jpeg', 0.72) }); } catch (_) {}
            videoEl.removeEventListener('seeked', onSeek);
            resolve();
          };
          videoEl.addEventListener('seeked', onSeek);
          try { videoEl.currentTime = tm; } catch (_) { resolve(); }
        });
      }
    }
    state.currentSource.videoFrames = frames;
    state.currentSource.extractedReady = true;
    renderFilePreview();
  }

  function renderFilePreview(errorMsg = '') {
    const area = $('#filePreviewArea');
    const src = state.currentSource;
    if (!src.title) { area.innerHTML = ''; return; }
    const label = (t('typeLabels')[src.type] || 'FILE').split(' ')[0];
    const cls = TYPE_CLS[src.type] || 'tag-doc';
    let innerHtml = '';

    if (errorMsg) {
      innerHtml += `<div class="info-callout warn" style="margin-top:0;"><div>${escapeHtml(errorMsg)}</div></div>`;
    } else {
      if (src.type === 'pdf' && src.pdfTotalPages > 0) {
        innerHtml += `
          <div class="pdf-range-bar">
            <span class="pdf-range-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
              ${escapeHtml(t('pdfRangeTitle'))}
            </span>
            <div class="pdf-range-controls">
              <span>${escapeHtml(t('pdfFrom'))}</span>
              <input type="number" id="pdfPageFrom" class="page-num-input" min="1" max="${src.pdfTotalPages}" value="${src.pdfFrom}" />
              <span>${escapeHtml(t('pdfTo'))}</span>
              <input type="number" id="pdfPageTo" class="page-num-input" min="1" max="${src.pdfTotalPages}" value="${src.pdfTo}" />
              <span class="pdf-total-tag">/ ${src.pdfTotalPages}</span>
              <button type="button" class="btn btn-primary btn-sm" id="applyPdfRangeBtn">${escapeHtml(t('pdfApply'))}</button>
              <button type="button" class="chip-btn" id="allPdfPagesBtn">${escapeHtml(t('pdfAll'))}</button>
            </div>
          </div>`;
      }

      if (src.type === 'image' && src.imageDataUrl) {
        const swatches = (src.imageInfo?.colors || []).map((c) => `<span class="swatch" style="background:${escapeHtml(c)}" title="${escapeHtml(c)}"></span>`).join('');
        innerHtml += `<img src="${src.imageDataUrl}" alt="${escapeHtml(src.title)}" class="preview-image" />`;
        innerHtml += `<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:10px;">
          <div class="color-swatches"><span>${escapeHtml(t('colorLabel'))}</span>${swatches}</div>
          <div class="ocr-controls">
            <select id="ocrLangSelect" class="ocr-lang-select" aria-label="OCR Language">
              <option value="vie+eng" ${state.ocrLang === 'vie+eng' ? 'selected' : ''}>VI + EN</option>
              <option value="eng" ${state.ocrLang === 'eng' ? 'selected' : ''}>EN</option>
              <option value="chi_sim+eng" ${state.ocrLang === 'chi_sim+eng' ? 'selected' : ''}>中文 + EN</option>
              <option value="vie+chi_sim+eng" ${state.ocrLang === 'vie+chi_sim+eng' ? 'selected' : ''}>VI + 中文 + EN</option>
            </select>
            <button type="button" class="btn btn-secondary btn-sm" id="runOcrBtn">${escapeHtml(t('btnRunOcr'))}</button>
          </div>
        </div>`;
      }

      if (src.type === 'video' && src.url) {
        innerHtml += `<video src="${src.url}" controls class="preview-video"></video>`;
        if (src.videoFrames?.length) {
          innerHtml += `<div class="storyboard">${src.videoFrames.map((f) => `<div class="storyboard-item"><img src="${f.dataUrl}" alt="${escapeHtml(f.time)}" /><span class="storyboard-time">${escapeHtml(f.time)}</span></div>`).join('')}</div>`;
        }
      }

      if (src.notes) {
        innerHtml += `<div class="info-callout info" style="margin-top:10px;"><div>${escapeHtml(src.notes)}</div></div>`;
      }
      if (src.text) {
        innerHtml += `<div class="extracted-mini">${escapeHtml(src.text.slice(0, 600) + (src.text.length > 600 ? '...' : ''))}</div>`;
      }
    }

    area.innerHTML = `
      <div class="preview-box">
        <div class="preview-meta">
          <div class="preview-meta-left">
            <span class="file-icon-badge ${cls}">${escapeHtml(label)}</span>
            <div style="min-width:0;">
              <div class="preview-filename" title="${escapeHtml(src.title)}">${escapeHtml(src.title)}</div>
              <div class="preview-sub">${escapeHtml(src.meta)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" id="removeFileBtn">${escapeHtml(t('btnDelete'))}</button>
        </div>
        <div class="preview-content">${innerHtml}</div>
      </div>`;

    $('#removeFileBtn')?.addEventListener('click', clearCurrentInput);
    $('#runOcrBtn')?.addEventListener('click', runImageOcr);
    $('#ocrLangSelect')?.addEventListener('change', (e) => { state.ocrLang = e.target.value; });

    const applyRange = async () => {
      const fromVal = $('#pdfPageFrom')?.value;
      const toVal = $('#pdfPageTo')?.value;
      const ok = await extractPdfRange(fromVal, toVal);
      if (ok) toast(t('pdfRangeUpdated', state.currentSource.pdfFrom, state.currentSource.pdfTo, countWords(state.currentSource.text)), 'success');
    };
    $('#applyPdfRangeBtn')?.addEventListener('click', applyRange);
    $('#allPdfPagesBtn')?.addEventListener('click', async () => {
      const ok = await extractPdfRange(1, state.currentSource.pdfTotalPages);
      if (ok) toast(t('pdfRangeUpdated', state.currentSource.pdfFrom, state.currentSource.pdfTo, countWords(state.currentSource.text)), 'success');
    });
    $('#pdfPageFrom')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') applyRange(); });
    $('#pdfPageTo')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') applyRange(); });
  }

  // ========================
  // 7. VIDEO LINK ANALYZER
  // ========================
  function extractYouTubeId(url) {
    const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }
  function extractVimeoId(url) {
    const m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    return m ? m[1] : null;
  }
  function cleanSubtitleText(raw) {
    return String(raw || '')
      .replace(/^WEBVTT.*$/gm, '')
      .replace(/^\d+\s*$/gm, '')
      .replace(/(\d{2}:)?\d{2}:\d{2}[.,]\d{3}\s*-->\s*(\d{2}:)?\d{2}:\d{2}[.,]\d{3}.*$/gm, '')
      .replace(/<[^>]+>/g, '').replace(/\r/g, '')
      .split('\n').map((l) => l.trim()).filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
  }

  async function analyzeVideoLink() {
    const url = $('#videoUrlInput').value.trim();
    if (!url) { toast(t('toastEnterUrl'), 'error'); return; }
    let parsed;
    try { parsed = new URL(url); } catch (_) { toast(t('toastInvalidUrl'), 'error'); return; }

    const area = $('#linkPreviewArea');
    const ytId = extractYouTubeId(url);
    const vimeoId = extractVimeoId(url);
    const isDirectVideo = /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(parsed.pathname);
    let platform = parsed.hostname.replace(/^www\./, '');
    let title = `${platform} video`;
    let author = '';
    let previewHtml = '';

    if (ytId) {
      platform = 'YouTube';
      previewHtml = `<iframe class="video-embed" src="https://www.youtube.com/embed/${escapeHtml(ytId)}" title="YouTube" allowfullscreen></iframe>`;
      try {
        const resp = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`);
        if (resp.ok) { const info = await resp.json(); title = info.title || title; author = info.author_name || ''; }
      } catch (_) {}
    } else if (vimeoId) {
      platform = 'Vimeo';
      previewHtml = `<iframe class="video-embed" src="https://player.vimeo.com/video/${escapeHtml(vimeoId)}" title="Vimeo" allowfullscreen></iframe>`;
      try {
        const resp = await fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(url)}`);
        if (resp.ok) { const info = await resp.json(); title = info.title || title; author = info.author_name || ''; }
      } catch (_) {}
    } else if (isDirectVideo) {
      platform = 'MP4';
      previewHtml = `<video src="${escapeHtml(url)}" controls class="preview-video"></video>`;
    } else {
      previewHtml = `<div class="info-callout info" style="margin-top:0;"><div>${escapeHtml(platform)}</div></div>`;
    }

    state.currentSource = {
      ...state.currentSource,
      type: 'link', url, title,
      meta: `${platform}${author ? ' • ' + author : ''}`
    };

    area.innerHTML = `
      <div class="preview-box">
        <div class="preview-meta">
          <div class="preview-meta-left">
            <span class="file-icon-badge tag-link">${escapeHtml(platform.slice(0, 4).toUpperCase())}</span>
            <div style="min-width:0;">
              <div class="preview-filename">${escapeHtml(title)}</div>
              <div class="preview-sub">${escapeHtml(state.currentSource.meta)}</div>
            </div>
          </div>
          <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${escapeHtml(t('btnOpenSource'))}</a>
        </div>
        <div class="preview-content">
          ${previewHtml}
          <div class="info-callout warn"><div>${escapeHtml(t('corsWarning', platform))}</div></div>
        </div>
      </div>`;
    toast(t('toastLinkOk', platform), 'success');
  }

  // ========================
  // 8. STRUCTURE-PRESERVING SUMMARIZER (VI / EN / ZH)
  //    Keeps ALL headings (I:), main items (-), and sub-items (+),
  //    tightening EACH point so it is concise, accurate & easy to memorize.
  // ========================
  function tokenize(text) {
    const str = String(text || '');
    const tokens = [];
    const latin = str
      .replace(/[\u4e00-\u9fff\u3400-\u4dbf]+/g, ' ')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 2 && !STOPWORDS_LATIN.has(w) && !/^\d+$/.test(w));
    tokens.push(...latin);

    const cjkRuns = str.match(/[\u4e00-\u9fff]{2,}/g) || [];
    for (const run of cjkRuns) {
      for (let i = 0; i < run.length - 1; i++) {
        const bg = run.slice(i, i + 2);
        if (!STOPWORDS_ZH.has(bg) && !STOPWORDS_ZH.has(bg[0]) && !STOPWORDS_ZH.has(bg[1])) {
          tokens.push(bg);
        }
      }
    }
    return tokens;
  }

  function extractKeywords(text, limit = 10) {
    const cleaned = String(text || '')
      .replace(/\[(?:Trang|Page|Slide)\s*\d+\]/gi, ' ')
      .replace(/\[第\s*\d+\s*页\]/g, ' ')
      .replace(/\[\d{1,2}:\d{2}(?::\d{2})?\]/g, ' ');
    const tokens = tokenize(cleaned);
    const freq = new Map();
    for (const tok of tokens) freq.set(tok, (freq.get(tok) || 0) + 1);

    const latinTokens = cleaned
      .replace(/[\u4e00-\u9fff\u3400-\u4dbf]+/g, ' ')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 2 && !STOPWORDS_LATIN.has(w) && !/^\d+$/.test(w));

    const bigramFreq = new Map();
    for (let i = 0; i < latinTokens.length - 1; i++) {
      if (latinTokens[i] === latinTokens[i + 1]) continue;
      const bg = `${latinTokens[i]} ${latinTokens[i + 1]}`;
      bigramFreq.set(bg, (bigramFreq.get(bg) || 0) + 1);
    }
    const topBigrams = Array.from(bigramFreq.entries())
      .filter(([, c]) => c >= 2).sort((a, b) => b[1] - a[1]).slice(0, 4)
      .map(([word, count]) => ({ word, count }));

    const used = new Set(topBigrams.flatMap((b) => b.word.split(' ')));
    const topUnigrams = Array.from(freq.entries())
      .filter(([w]) => !used.has(w) && (hasCjk(w) ? w.length >= 2 : w.length >= 3))
      .sort((a, b) => b[1] - a[1])
      .slice(0, Math.max(0, limit - topBigrams.length))
      .map(([word, count]) => ({ word, count }));

    return [...topBigrams, ...topUnigrams].sort((a, b) => b.count - a.count).slice(0, limit);
  }

  function splitSentencesBasic(text) {
    const sentSplitRe = /(?<=[.!?…])(?:\s+)(?=[\p{L}\p{N}"“])|(?<=[。！？；])\s*/u;
    return String(text || '')
      .split(sentSplitRe)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  // Regex definitions for hierarchical outline detection
  const RE_ROMAN_HEAD = /^(I{1,3}|IV|VI{0,3}|IX|X{1,3}|XI{1,3})(\s*[:.)\-–—])\s+(.+)$/;
  const RE_SECTION_WORD = /^((?:Phần|Chương|Mục|Bài|Part|Chapter|Section)\s+[A-Z0-9IVX]+|第[一二三四五六七八九十百0-9]+[章节部分篇])\s*[:.)\-–—]?\s*(.*)$/i;
  const RE_MD_HEAD = /^(#{1,4})\s+(.+)$/;
  const RE_BRACKET_MARK = /^(\[(?:Trang|Page|Slide|第\s*\d+\s*页|\d{1,2}:\d{2}(?::\d{2})?)[^\]]*\])\s*(.*)$/i;
  const RE_NUMBERED_HEAD = /^(\d{1,2})\s*([.):])\s+(.+)$/;
  const RE_ALPHA_ITEM = /^([A-Za-z])\s*([.)])\s+(.+)$/;
  const RE_DASH_ITEM = /^([-–—•*▪▸►])\s+(.+)$/;
  const RE_PLUS_ITEM = /^([+◦○→⇒➤>·])\s+(.+)$/;

  function countLeadingIndent(rawLine) {
    let spaces = 0;
    for (const ch of rawLine) {
      if (ch === ' ') spaces += 1;
      else if (ch === '\t') spaces += 4;
      else break;
    }
    return spaces;
  }

  /**
   * Splits inline outline markers jammed onto one line (e.g. "1. Heading- Point.+ Sub.- Point")
   * while preserving hyphenated words (Hi-ma-lay-a, Đê-can) and spaced dashes (Tây - Đông).
   */
  function normalizeInlineOutlines(rawText) {
    return String(rawText || '')
      .replace(/\r/g, '')
      // After sentence punctuation (., !, ?, :, ;) followed by an inline bullet marker (- , + , • , ▪ , → )
      .replace(/([.!?:;])\s*([-+•▪▸►→]\s+)/g, '$1\n$2')
      // Immediately after a word/digit/paren (no space) followed by "- " or "+ " (e.g. "tự nhiên- Là ...")
      .replace(/([A-Za-zÀ-Ỹà-ỹ0-9)])([-+•▪▸►]\s+)/g, '$1\n$2')
      // Space-padded inline "+ " sub-bullet (avoid math like "1 + 2")
      .replace(/([^\s\d])\s+\+\s+(?=[A-ZÀ-Ỹa-zà-ỹ])/g, '$1\n+ ');
  }

  /**
   * Parses raw text into a structured list of outline nodes:
   *   { kind: 'section'|'item', level: 0|1|2|3, marker: string, label: string, text: string }
   * Preserves headings (I:, II., 1., [Slide X], [Trang X], [00:00]), main bullets (-), and sub-bullets (+).
   */
  function parseOutlineNodes(rawText) {
    const lines = normalizeInlineOutlines(rawText).split('\n');
    const nonEmpty = lines.map((raw) => ({ raw, trimmed: raw.trim(), indent: countLeadingIndent(raw) })).filter((l) => l.trimmed.length > 0);

    const hasRoman = nonEmpty.some((l) => RE_ROMAN_HEAD.test(l.trimmed) || RE_SECTION_WORD.test(l.trimmed) || RE_MD_HEAD.test(l.trimmed));
    const hasDashOrPlus = nonEmpty.some((l) => RE_DASH_ITEM.test(l.trimmed) || RE_PLUS_ITEM.test(l.trimmed));
    const hasBracket = nonEmpty.some((l) => RE_BRACKET_MARK.test(l.trimmed));
    const hasStructuredBullets = hasRoman || hasDashOrPlus || nonEmpty.some((l) => RE_NUMBERED_HEAD.test(l.trimmed));

    const nodes = [];
    let lastLevel = 0;

    for (const lineObj of nonEmpty) {
      const { trimmed, indent } = lineObj;

      // 1. Markdown heading
      let m = trimmed.match(RE_MD_HEAD);
      if (m) {
        const depth = m[1].length;
        nodes.push({ kind: 'section', level: depth <= 2 ? 0 : 1, marker: '', label: '', text: m[2].trim() });
        lastLevel = 0;
        continue;
      }

      // 2. [Trang X] / [Slide X] / [00:00] markers
      m = trimmed.match(RE_BRACKET_MARK);
      if (m) {
        const marker = m[1];
        const body = m[2].trim();
        if (/^\[(?:Trang|Page|Slide|第\s*\d+\s*页)/i.test(marker)) {
          if (!body || countWords(body) <= 18) {
            nodes.push({ kind: 'section', level: 0, marker, label: '', text: body });
            lastLevel = 0;
          } else {
            // Slide/Page marker followed by multi-sentence paragraph
            const sents = splitSentencesBasic(body);
            if (hasDashOrPlus || sents.length === 1) {
              nodes.push({ kind: 'section', level: 0, marker, label: '', text: sents[0] });
              lastLevel = 0;
              sents.slice(1).forEach((s) => {
                nodes.push({ kind: 'item', level: 1, marker: '-', label: '', text: s });
                lastLevel = 1;
              });
            } else {
              nodes.push({ kind: 'section', level: 0, marker, label: '', text: sents[0] });
              lastLevel = 0;
              sents.slice(1).forEach((s) => {
                nodes.push({ kind: 'item', level: 1, marker: '-', label: '', text: s });
                lastLevel = 1;
              });
            }
          }
          continue;
        } else {
          // Timestamp [00:00]
          nodes.push({ kind: 'item', level: 1, marker, label: '', text: body });
          lastLevel = 1;
          continue;
        }
      }

      // 3. Roman numeral section (e.g. "I: Điều kiện tự nhiên", "II. Kinh tế")
      m = trimmed.match(RE_ROMAN_HEAD);
      if (m) {
        const sep = m[2].trim();
        nodes.push({ kind: 'section', level: 0, marker: `${m[1]}${sep}`, label: '', text: m[3].trim() });
        lastLevel = 0;
        continue;
      }

      // 4. Named section ("Phần 1: ...", "Chương 2: ...", "Part 1: ...", "第1章 ...")
      m = trimmed.match(RE_SECTION_WORD);
      if (m) {
        nodes.push({ kind: 'section', level: 0, marker: `${m[1].trim()}:`, label: '', text: (m[2] || '').trim() });
        lastLevel = 0;
        continue;
      }

      // 5. Plus / arrow sub-bullet ("+ Ý nhỏ A", "→ ...", "◦ ...")
      m = trimmed.match(RE_PLUS_ITEM);
      if (m) {
        const extra = indent >= 4 ? 1 : 0;
        const lvl = Math.min(3, Math.max(2, hasRoman ? 2 + extra : 2));
        nodes.push({ kind: 'item', level: lvl, marker: '+', label: '', text: m[2].trim() });
        lastLevel = lvl;
        continue;
      }

      // 6. Dash / bullet item ("- Ý A", "• ...")
      m = trimmed.match(RE_DASH_ITEM);
      if (m) {
        const lvl = indent >= 6 ? 3 : indent >= 2 ? 2 : 1;
        nodes.push({ kind: 'item', level: lvl, marker: lvl >= 2 ? '+' : '-', label: '', text: m[2].trim() });
        lastLevel = lvl;
        continue;
      }

      // 7. Numbered item ("1. ..." / "1) ...")
      m = trimmed.match(RE_NUMBERED_HEAD);
      if (m) {
        const numMark = `${m[1]}${m[2]}`;
        const content = m[3].trim();
        if (!hasRoman && hasDashOrPlus && countWords(content) <= 16) {
          nodes.push({ kind: 'section', level: 0, marker: numMark, label: '', text: content });
          lastLevel = 0;
        } else {
          const lvl = indent >= 2 ? 2 : 1;
          nodes.push({ kind: 'item', level: lvl, marker: numMark, label: '', text: content });
          lastLevel = lvl;
        }
        continue;
      }

      // 8. Alpha sub-item ("a) ...", "b. ...")
      m = trimmed.match(RE_ALPHA_ITEM);
      if (m && trimmed.length > 4) {
        const alphaMark = `${m[1]}${m[2]}`;
        const content = m[3].trim();
        const isUpperHead = /^[A-Z]$/.test(m[1]) && m[2] === '.' && hasDashOrPlus && countWords(content) <= 14;
        if (isUpperHead && !hasRoman) {
          nodes.push({ kind: 'section', level: 0, marker: alphaMark, label: '', text: content });
          lastLevel = 0;
        } else {
          const lvl = indent >= 2 ? 2 : (hasRoman ? 2 : 1);
          nodes.push({ kind: 'item', level: lvl, marker: alphaMark, label: '', text: content });
          lastLevel = lvl;
        }
        continue;
      }

      // 9. Standalone short heading ending with colon (e.g., "Điều kiện tự nhiên:")
      if (
        hasStructuredBullets &&
        /[:：]$/.test(trimmed) &&
        countWords(trimmed) <= 12 &&
        !/[.!?]$/.test(trimmed.slice(0, -1))
      ) {
        nodes.push({ kind: 'section', level: 0, marker: '', label: '', text: trimmed.replace(/[:：]$/, '').trim() });
        lastLevel = 0;
        continue;
      }

      // 10. Standalone ALL-CAPS short header line (e.g. "BIÊN BẢN HỌP SẢN PHẨM QUÝ 4")
      if (
        countWords(trimmed) <= 14 &&
        trimmed.length >= 6 &&
        /[A-ZÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/.test(trimmed) &&
        trimmed === trimmed.toUpperCase() &&
        !/^\d+$/.test(trimmed)
      ) {
        nodes.push({ kind: 'section', level: 0, marker: '', label: '', text: trimmed });
        lastLevel = 0;
        continue;
      }

      // 11. Normal prose line / continuation line
      if (hasStructuredBullets) {
        const sents = splitSentencesBasic(trimmed);
        if (sents.length > 1) {
          sents.forEach((s) => nodes.push({ kind: 'item', level: Math.max(1, lastLevel === 0 ? 1 : lastLevel), marker: lastLevel >= 2 ? '+' : '-', label: '', text: s }));
        } else {
          nodes.push({ kind: 'item', level: Math.max(1, lastLevel === 0 ? 1 : lastLevel), marker: lastLevel >= 2 ? '+' : '-', label: '', text: trimmed });
        }
      } else {
        const sents = splitSentencesBasic(trimmed);
        if (sents.length > 1) {
          sents.forEach((s) => nodes.push({ kind: 'item', level: 1, marker: '', label: '', text: s }));
        } else {
          nodes.push({ kind: 'item', level: 1, marker: '', label: '', text: trimmed });
        }
      }
    }

    return {
      nodes,
      isHierarchical: hasStructuredBullets || hasBracket || nodes.some((n) => n.kind === 'section' || n.level >= 2)
    };
  }

  /**
   * Separates a concise leading label ("Vị trí địa lí:", "Mục tiêu:", "Role:")
   * so we can keep the label intact as a memory anchor while condensing the body.
   */
  function splitLabelAndBody(text) {
    const str = String(text || '').trim();
    const m = str.match(/^([^:：.;!?]{2,42}?)([:：])\s+(.+)$/);
    if (m) {
      const candidate = m[1].trim();
      if (countWords(candidate) <= 8 && !/\bhttps?$/i.test(candidate)) {
        return { label: `${candidate}${m[2]}`, body: m[3].trim() };
      }
    }
    return { label: '', body: str };
  }

  // Universal safe tightening rules (applied in ALL modes, even on short sentences!)
  const CORE_TIGHTEN_VI = [
    // Strip filler lead-ins
    [/(^|[\n.;:!?]\s*)(?:như chúng ta đã biết|có thể nói rằng|không thể phủ nhận(?: rằng)?|thực tế cho thấy(?: rằng)?|thực tế là|trên thực tế|nghiên cứu cho thấy(?: rằng)?|khảo sát chỉ ra(?: rằng)?|trong bối cảnh hiện nay|điều quan trọng là|cần lưu ý rằng|nói cách khác|cụ thể là|bên cạnh đó|ngoài ra|mặt khác|đồng thời|thêm vào đó|tóm lại|cuối cùng|nhìn chung|về cơ bản)[,:\s]+/gi, '$1'],
    // Exact everyday wordy phrases (including "Tôi năm nay xx tuổi sống tại Việt Nam" -> "Tôi xx tuổi sống ở Việt Nam")
    [/(^|[\s,;])năm nay(?=$|[\s,;:.!?])/gi, '$1'],
    [/(^|[\s,;])hiện nay(?=$|[\s,;:.!?])/gi, '$1'],
    [/(^|[\s,;])hiện tại(?=$|[\s,;:.!?])/gi, '$1'],
    [/(^|[\s,;])là một\s+/gi, '$1'],
    [/(^|[\s,;])là dãy\s+/gi, '$1là '],
    [/(^|[\s,;])nằm trên\s+/gi, '$1nằm trên '],
    [/trục đường biển/gi, 'tuyến hàng hải'],
    [/từ\s+(Tây|Đông|Nam|Bắc)\s+sang\s+(Đông|Tây|Nam|Bắc)/gi, '$1 - $2'],
    [/,\s*thoải dần về\s+(?:phía\s+)?(?:nam|bắc|đông|tây)\s+là\s+(?:các\s+)?/gi, ' và '],
    [/miền Trung và miền Nam/gi, 'Trung - Nam'],
    [/miền Bắc và miền Trung/gi, 'Bắc - Trung'],
    [/rừng rậm và núi đá hiểm trở/gi, 'hiểm trở'],
    [/với\s+(hiểm trở|rộng lớn|đa dạng|phong phú|khô nóng|mưa nhiều|xanh tốt)/gi, '$1'],
    [/chịu tác động của\s+[^,;.]+\s+nên\s+/gi, ''],
    [/do tác động của\s+[^,;.]+\s+nên\s+/gi, ''],
    [/lượng mưa nhiều/gi, 'mưa nhiều'],
    [/cây cối tươi tốt/gi, 'xanh tốt'],
    [/khí hậu\s+(khô nóng|ẩm ướt|mát mẻ|lạnh giá|ôn hòa)/gi, '$1'],
    [/(^|[\s,;])rộng lớn(?=$|[,;:.!?])/gi, '$1'],
    [/(^|[\s,;])sống tại(?=$|[\s,;:.!?])/gi, '$1sống ở'],
    [/(^|[\s,;])làm việc tại(?=$|[\s,;:.!?])/gi, '$1làm ở'],
    [/(^|[\s,;])học tập tại(?=$|[\s,;:.!?])/gi, '$1học ở'],
    [/(^|[\s,;])học tại(?=$|[\s,;:.!?])/gi, '$1học ở'],
    [/(^|[\s,;])sinh ra tại(?=$|[\s,;:.!?])/gi, '$1sinh ở'],
    [/(^|[\s,;])sinh tại(?=$|[\s,;:.!?])/gi, '$1sinh ở'],
    [/(^|[\s,;])cư trú tại(?=$|[\s,;:.!?])/gi, '$1ở'],
    [/(^|[\s,;])nằm tại(?=$|[\s,;:.!?])/gi, '$1ở'],
    [/(^|[\s,;])tại\s+(?=[A-ZÀ-Ỹ])/g, 'ở '],
    [/(^|[\s,;])một trong những(?=$|[\s,;:.!?])/gi, '$1'],
    [/được biết đến là\s+/gi, 'là '],
    [/được (?:xem|coi) là\s+/gi, 'là '],
    [/đóng vai trò (?:rất |vô cùng )?quan trọng trong việc\s+/gi, 'giúp '],
    [/có vai trò (?:rất |vô cùng )?quan trọng trong việc\s+/gi, 'giúp '],
    [/giúp cho việc\s+([^,.;]+?)\s+được thực hiện (?:một cách )?thuận lợi hơn/gi, 'lợi $1'],
    [/giúp cho\s+/gi, 'giúp '],
    [/rất thuận lợi để phát triển\s+/gi, 'lợi phát triển '],
    [/thuận lợi để phát triển\s+/gi, 'lợi phát triển '],
    [/được thực hiện bằng cách\s+/gi, 'bằng '],
    [/từ đó dẫn đến(?: việc)?\s+/gi, '→ '],
    [/dẫn đến(?: việc)?\s+/gi, '→ '],
    [/từ đó góp phần\s+/gi, '→ '],
    [/điều (?:này|đó) cho thấy\s+/gi, '→ '],
    [/kết quả cho thấy\s+/gi, '→ '],
    [/vì vậy[,]?\s+|vì thế[,]?\s+|do vậy[,]?\s+|cho nên[,]?\s+/gi, '→ '],
    [/nguyên nhân(?: chính)? là do\s+/gi, 'do '],
    [/nhằm mục đích\s+/gi, 'để '],
    [/mục đích là\s+/gi, 'để '],
    [/với mục tiêu(?: chính)?(?: là)?\s+/gi, 'mục tiêu '],
    [/điều kiện bắt buộc để\s+/gi, 'bắt buộc để '],
    [/tuyệt đối không được\s+/gi, 'cấm '],
    [/có khả năng\s+/gi, 'có thể '],
    [/cần phải\s+/gi, 'cần '],
    [/nên cần\s+/gi, 'cần '],
    [/có sự phân hóa rõ rệt\s+/gi, 'phân hóa rõ '],
    [/phân hóa rõ rệt\s+/gi, 'phân hóa rõ '],
    [/theo mùa và theo độ cao địa hình/gi, 'theo mùa & độ cao'],
    [/giữa đất liền và trên biển/gi, 'đất liền & biển'],
    [/mang tính chất\s+/gi, ''],
    [/trung bình đạt khoảng\s+/gi, 'TB ~'],
    [/lượng mưa trung bình\s+/gi, 'mưa TB '],
    [/mất trung bình\s+/gi, 'mất ~'],
    [/trung bình khoảng\s+/gi, 'TB ~'],
    [/đạt khoảng\s+/gi, '~'],
    [/lên đến khoảng\s+/gi, '~'],
    [/khoảng\s+(?=\d)/gi, '~'],
    [/lớn hơn\s+(?=\d)/gi, '>'],
    [/dài hơn\s+(?=\d)/gi, 'dài >'],
    [/nhỏ hơn\s+(?=\d)/gi, '<'],
    [/ít nhất một\s+/gi, '≥1 '],
    [/kéo dài từ\s+/gi, ''],
    [/từ tháng\s+(\d+)\s+đến tháng\s+(\d+)/gi, 'T$1–T$2'],
    [/tháng\s+(\d+)\s+đến\s+tháng\s+(\d+)/gi, 'T$1–T$2'],
    [/năm sau(?=[,.\s]|$)/gi, ''],
    [/chịu ảnh hưởng trực tiếp từ\s+/gi, 'ảnh hưởng bởi '],
    [/có tác động (?:rất |vô cùng )?lớn đến\s+/gi, 'tác động lớn '],
    [/thường xuyên\s+/gi, 'hay '],
    [/trong trường hợp\s+/gi, 'nếu '],
    [/trong giai đoạn\s+/gi, 'giai đoạn '],
    [/cho phép người dùng\s+/gi, 'cho phép '],
    [/tiếp giáp với\s+/gi, 'giáp '],
    [/nằm ở trung tâm(?: của)?\s+/gi, 'trung tâm '],
    [/hướng ra\s+/gi, 'hướng '],
    [/đường bờ biển\s+/gi, 'bờ biển '],
    [/vào mùa mưa/gi, '(mùa mưa)'],
    [/có nhiều loại\s+/gi, 'nhiều '],
    [/nhiều loại\s+/gi, 'nhiều '],
    [/các loại\s+/gi, ''],
    [/một số loại\s+/gi, 'vài '],
    [/tất cả các\s+/gi, 'mọi '],
    [/giữa các\s+/gi, 'giữa '],
    [/cũng như\s+/gi, '& '],
    [/của khu vực\s+/gi, ''],
    [/có nghĩa là\s+/gi, ': '],
    [/(?:rất )?dễ xảy ra\s+/gi, 'dễ '],
    [/thời tiết khô ráo nhưng\s+/gi, 'khô ráo, '],
    [/so với\s+/gi, 'vs '],
    [/một cách\s+/gi, ''],
    [/(^|[\s,;])(?:vô cùng|hết sức|cực kỳ|rất|khá)\s+/gi, '$1'],
    [/cũng có thể\s+/gi, 'có thể '],
    [/vẫn có thể\s+/gi, 'có thể '],
    [/nếu không muốn\s+/gi, 'tránh '],
    [/sử dụng\s+/gi, 'dùng '],
    [/không thể(?=\s)/gi, '__KHONG_THE__'],
    [/được\s+(?=[a-zà-ỹ]{2,})/gi, ''],
    [/__KHONG_THE__/g, 'không thể']
  ];

  // Extra aggressive telegraphic rules for SHORT / MEDIUM modes
  const TELEGRAPHIC_VI = [
    [/(^|[\s,;])khu vực\s+(?=[A-ZÀ-Ỹ])/g, '$1'],
    [/(^|[\s,;])vùng\s+(?=núi|biển|đồng bằng|trung du)/gi, '$1'],
    [/núi cao hiểm trở/gi, 'núi cao'],
    [/khoáng sản quý hiếm(?: như)?/gi, 'khoáng sản:'],
    [/biển lớn với\s+/gi, 'biển, '],
    [/biển lớn\s+/gi, 'biển '],
    [/giúp kết nối\s+/gi, 'kết nối '],
    [/nguồn tài nguyên\s+/gi, 'tài nguyên '],
    [/công nghiệp khai khoáng/gi, 'khai khoáng'],
    [/bão,\s*lũ lụt và sạt lở đất/gi, 'bão, lũ, sạt lở'],
    [/ảnh hưởng bởi thiên tai như\s+/gi, 'thiên tai: '],
    [/bị ảnh hưởng bởi\s+/gi, 'ảnh hưởng '],
    [/một số khu vực/gi, 'vài nơi'],
    [/ở vài nơi/gi, '(vài nơi)'],
    [/có sự\s+/gi, ''],
    [/có nhiều\s+/gi, 'nhiều '],
    [/có ít\s+/gi, 'ít '],
    [/việc\s+/gi, ''],
    [/của\s+/gi, ''],
    [/những\s+/gi, ''],
    [/trong\s+(?=năm\s+\d{4}|\d{4})/gi, ''],
    [/lợi phát triển kinh tế biển(?:,| và)\s*du lịch/gi, 'lợi KT biển & du lịch'],
    [/để phát triển\s+/gi, '→ PT '],
    [/→ PT kinh tế biển(?:,| và)\s*du lịch/gi, 'lợi KT biển & du lịch'],
    [/→ PT\s+/gi, 'phát triển '],
    [/lượng mưa TB/gi, 'mưa TB'],
    [/phần trăm/gi, '%'],
    [/\s+và\s+/gi, ', '],
    [/\s+hoặc\s+/gi, '/'],
    [/(^|[\s,;])(?:trong|ở)\s+(?=\d{4}\b)/gi, '$1'],
    [/trên thế giới/gi, 'toàn cầu'],
    [/trở nên\s+/gi, ''],
    [/ngày càng\s+/gi, 'dần '],
    [/đặc biệt là\s+/gi, 'nhất là '],
    [/bao gồm\s+/gi, 'gồm '],
    [/có thể\s+(?=[a-zà-ỹ]+)/gi, ''],
    [/mỗi khi\s+/gi, 'khi '],
    [/sau đó\s+/gi, '→ '],
    [/trước khi\s+/gi, 'trước ']
  ];

  // Ultra-short extra compression for 'short' mode
  const ULTRA_SHORT_VI = [
    [/thời tiết\s+/gi, ''],
    [/nhiệt độ\s+/gi, 'T° '],
    [/trung bình\s+/gi, 'TB '],
    [/với\s+/gi, ''],
    [/bởi\s+/gi, 'do '],
    [/như là\s+/gi, ''],
    [/người dùng/gi, 'user'],
    [/doanh nghiệp/gi, 'DN'],
    [/giáo dục/gi, 'GD'],
    [/kinh tế/gi, 'KT'],
    [/việt nam(?=\s|$|[.,;])/gi, 'Việt Nam'],
    [/mùa mưa\)\s*$/i, 'mùa mưa'],
    [/phía bắc\s+/gi, 'Bắc: '],
    [/phía nam\s+/gi, 'Nam: '],
    [/phía đông\s+/gi, 'Đông: '],
    [/phía tây\s+/gi, 'Tây: '],
    [/mùa mưa\s+/gi, 'Mưa: '],
    [/mùa khô\s+/gi, 'Khô: '],
    [/hay ảnh hưởng\s+/gi, 'hay '],
    [/là\s+(?=[A-ZÀ-Ỹa-zà-ỹ]+(?:,|$|\.|;))/gi, '']
  ];

  const CORE_TIGHTEN_EN = [
    [/(^|[\n.;:!?]\s*)(?:it is important to note that|studies show that|research shows that|survey respondents highlight|in addition|furthermore|moreover|however|on the other hand|in other words|specifically|overall|finally|basically|actually)[,:\s]+/gi, '$1'],
    [/\bI am currently\s+/gi, 'I am '],
    [/\bthis year\b/gi, ''],
    [/\bright now\b/gi, ''],
    [/\bliving at\b/gi, 'in'],
    [/\bliving in\b/gi, 'in'],
    [/\bplaying an important role in connecting\s+/gi, 'connecting '],
    [/\bplaying an important role in\s+/gi, 'key for '],
    [/\bcharacterized by\s+/gi, ''],
    [/\bwhich is very favorable for\s+/gi, 'favorable for '],
    [/\bin order to\s+/gi, 'to '],
    [/\bdue to the fact that\s+/gi, 'because '],
    [/\ba large number of\s+/gi, 'many '],
    [/\bas a result of\s+/gi, 'from '],
    [/\blocated in the center of\s+/gi, 'center of '],
    [/\blasts from\s+/gi, ''],
    [/\bruns from\s+/gi, ''],
    [/\bapproximately\s+/gi, '~'],
    [/\bmore than\s+(?=\d)/gi, '>'],
    [/\bless than\s+(?=\d)/gi, '<'],
    [/\bat least one\s+/gi, '≥1 '],
    [/\bmake it easier to\s+/gi, 'help '],
    [/\bfrequently faces direct impacts from\s+/gi, 'faces '],
    [/\bwith clear\s+/gi, 'with '],
    [/\bthat contain\s+/gi, 'with '],
    [/\bthat can lead to\s+/gi, '→ '],
    [/\breaching\s+~/gi, '~'],
    [/\broughly\s+(?=\d)/gi, '~'],
    [/\b(?:very|really|extremely|quite|actually|simply)\s+/gi, ''],
    [/\baverage\s+/gi, 'avg '],
    [/\s*\bper year\b/gi, '/yr'],
    [/\s*\bper month\b/gi, '/mo']
  ];

  const TELEGRAPHIC_EN = [
    [/\b(?:the|a|an)\s+/gi, ''],
    [/\b(?:May|June|July|August|September|October|November|December|January|February|March|April)\s+to\s+(May|June|July|August|September|October|November|December|January|February|March|April)\b/gi, (m) => {
      const ab = (w) => w.slice(0, 3);
      const parts = m.split(/\s+to\s+/i);
      return `${ab(parts[0])}–${ab(parts[1])}`;
    }],
    [/\bsuch as\s+/gi, ': '],
    [/\bdeveloping\s+/gi, ''],
    [/\bindustries\b/gi, ''],
    [/\bduring rainy season\b/gi, '(rainy season)'],
    [/\bin some regions\b/gi, ''],
    [/\bfor\s+/gi, ''],
    [/,\s*with\s+/gi, ' — '],
    [/\bwith\s+/gi, '— '],
    [/\s+and\s+/gi, ', ']
  ];

  const CORE_TIGHTEN_ZH = [
    [/^(?:研究表明|调查显示|调研显示|值得注意的是|换句话说|也就是说|总而言之|与此同时|除此之外|此外|然而|但是|最后)[，,：:\s]*/g, ''],
    [/我今年/g, '我'],
    [/今年/g, ''],
    [/目前/g, ''],
    [/发挥着非常重要的作用/g, '关键'],
    [/发挥着重要作用/g, '关键'],
    [/非常有利于/g, '利于'],
    [/有利于/g, '利于'],
    [/蕴藏着丰富的/g, '富'],
    [/大约达到/g, '约'],
    [/大约/g, '约'],
    [/超过\s*(?=\d)/g, '>'],
    [/少于\s*(?=\d)/g, '<'],
    [/能够/g, '可'],
    [/可以进行/g, '可'],
    [/具有非常重要的意义/g, '重要'],
    [/经常受到/g, '常受'],
    [/的直接影响/g, '影响'],
    [/从\s*(\d+)\s*月(?:持续)?到(?:次年)?\s*(\d+)\s*月/g, '$1–$2月'],
    [/年平均降水量/g, '年均雨量'],
    [/变化而呈现出?/g, '呈'],
    [/呈现出?/g, '呈'],
    [/随着/g, '随'],
    [/在部分地区/g, ''],
    [/非常/g, ''],
    [/为了能够/g, '为'],
    [/能够帮助/g, '助'],
    [/可以帮助/g, '助'],
    [/方面/g, ''],
    [/例如/g, '：']
  ];

  const TELEGRAPHIC_ZH = [
    [/属于/g, ''],
    [/位于/g, ''],
    [/拥有/g, ''],
    [/与([^，,。；;]+)接壤/g, '邻$1'],
    [/接壤/g, '邻'],
    [/以及/g, '、'],
    [/并且/g, '，'],
    [/天气干燥/g, '干燥'],
    [/容易发生/g, '易'],
    [/的发展/g, ''],
    [/地区/g, ''],
    [/期间/g, '']
  ];

  function hasCriticalInfo(clause) {
    return /\d|%|≥|≤|>|<|không|chưa|chẳng|cấm|tuyệt đối|never|not|don't|cannot|切勿|不要|不能|必须|mục tiêu|nguyên nhân|kết luận/i.test(clause);
  }

  function stripOptionalParens(str, mode) {
    if (mode === 'detailed') return str;
    return str.replace(/\s*\(([^()]+)\)/g, (full, inner) => {
      if (/\d|%/.test(inner)) return full;
      if (mode === 'medium' && inner.length <= 24) return full;
      if (mode === 'short' && inner.length <= 12 && /^[A-Z0-9+/ -]+$/.test(inner.trim())) return full;
      return '';
    });
  }

  function stripTrailingExamples(str, mode) {
    if (mode === 'detailed') return str;
    if (mode === 'short') {
      return str
        .replace(/,\s*(?:ví dụ(?: như)?|chẳng hạn(?: như)?|như là|for example|including)\s+[^.;]+/gi, '')
        .replace(/[，,]\s*(?:例如|比如|譬如)[^。；]+/g, '');
    }
    return str;
  }

  function cleanupSentence(str) {
    let s = String(str || '')
      .replace(/([A-Za-zÀ-Ỹà-ỹ])\s+:\s*/g, '$1: ')
      .replace(/\s+([,.;:!?])/g, '$1')
      .replace(/,\s*—\s*/g, ' — ')
      .replace(/:\s*[,;]+/g, ': ')
      .replace(/([,;:]){2,}/g, '$1')
      .replace(/→\s*→/g, '→')
      .replace(/—\s*—/g, '—')
      .replace(/\s+\/(yr|mo)\b/g, '/$1')
      .replace(/\.(\s*)$/g, '$1')
      .replace(/\s{2,}/g, ' ')
      .replace(/^[\s,;:.→–—-]+/, '')
      .replace(/[\s,;]+(?:và|hoặc|nhưng|cùng|để|vì|ở|and|or|but|with|for|to)$/i, '')
      .replace(/[\s,;—-]+$/, '')
      .trim();

    if (s && !hasCjk(s)) {
      s = s.charAt(0).toUpperCase() + s.slice(1);
    }
    return s;
  }

  /**
   * Aggressively condenses a single point while keeping exact meaning, numbers, names & negations.
   * Always runs phrase-tightening even on short sentences like "Tôi năm nay xx tuổi sống tại Việt Nam".
   */
  function condenseSinglePoint(rawText, mode, docFreq = null, maxFreq = 1) {
    const original = String(rawText || '').trim();
    if (!original) return { label: '', text: '' };

    const { label, body } = splitLabelAndBody(original);
    const isCjk = hasCjk(body);

    // Only skip ultra-tiny pure labels like "Ý A", "Ý nhỏ A" (≤ 3 words / ≤ 5 CJK chars)
    if ((!isCjk && countWords(body) <= 3) || (isCjk && body.length <= 5)) {
      return { label, text: cleanupSentence(body) };
    }

    const isVi = !isCjk && /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(body);
    let s = body;

    // 1. Strip optional parentheses & fluffy examples
    s = stripOptionalParens(s, mode);
    if (mode === 'short' && (isCjk ? s.length > 18 : countWords(s) > 12)) {
      s = stripTrailingExamples(s, mode);
    }

    // 2. Always apply core tightening rules (shortens even short 6–10 word sentences!)
    const coreRules = isCjk ? CORE_TIGHTEN_ZH : isVi ? CORE_TIGHTEN_VI : CORE_TIGHTEN_EN;
    for (const [pattern, replacement] of coreRules) {
      s = s.replace(pattern, replacement);
    }

    // 3. Apply telegraphic note-taking rules in MEDIUM & SHORT modes
    if (mode === 'medium' || mode === 'short') {
      const teleRules = isCjk ? TELEGRAPHIC_ZH : isVi ? TELEGRAPHIC_VI : TELEGRAPHIC_EN;
      for (const [pattern, replacement] of teleRules) {
        s = s.replace(pattern, replacement);
      }
    }

    // 4. Extra ultra-short shorthand in SHORT mode (keep exact facts & numbers!)
    if (mode === 'short' && isVi) {
      for (const [pattern, replacement] of ULTRA_SHORT_VI) {
        s = s.replace(pattern, replacement);
      }
    }

    s = cleanupSentence(s);

    // 5. Multi-sentence bullet inside a single line: keep the most informative sentence(s)
    const wordBudget = mode === 'short' ? 12 : mode === 'detailed' ? 32 : 18;
    const cjkBudget = mode === 'short' ? 18 : mode === 'detailed' ? 50 : 28;
    const multiSents = splitSentencesBasic(s);
    if (multiSents.length > 1) {
      const keepLimit = mode === 'short' ? 1 : mode === 'medium' ? 1 : multiSents.length;
      if (multiSents.length > keepLimit) {
        const ranked = multiSents.map((sent, idx) => {
          const toks = tokenize(sent);
          let sc = docFreq && toks.length
            ? toks.reduce((acc, w) => acc + (docFreq.get(w) || 0) / maxFreq, 0) / Math.pow(toks.length, 0.35)
            : 1;
          if (idx === 0) sc *= 1.3;
          if (hasCriticalInfo(sent)) sc *= 1.5;
          return { sent, idx, sc };
        });
        const chosen = ranked.sort((a, b) => b.sc - a.sc).slice(0, keepLimit).sort((a, b) => a.idx - b.idx);
        s = chosen.map((c) => c.sent).join(isCjk ? '；' : '; ');
      }
    }

    // 6. If still longer than target budget, keep only highest-signal clauses
    //    (NEVER split inside numbers like 3,200 or short "X, Y, Z" lists after ":" / "gồm")
    const currentLen = isCjk ? s.length : countWords(s);
    const budget = isCjk ? cjkBudget : wordBudget;
    const hasProtectedEnum = /(?::|gồm|including|例如|比如)\s*[^.;]+$/i.test(s) && currentLen <= budget * 1.6;
    if (currentLen > budget * 1.2 && !hasProtectedEnum) {
      const clauseSep = isCjk ? /[，；;]+/ : /(?<!\d),(?!\d)|[;]+|\s+[–—]\s+/;
      const parts = s.split(clauseSep).map((p) => p.trim()).filter(Boolean);
      if (parts.length > 1) {
        const scoredParts = parts.map((p, idx) => {
          const toks = tokenize(p);
          let sc = docFreq && toks.length
            ? toks.reduce((acc, w) => acc + (docFreq.get(w) || 0) / maxFreq, 0) / Math.pow(toks.length, 0.4)
            : 1;
          if (idx === 0) sc += 2.2;
          if (hasCriticalInfo(p)) sc += 2.6;
          return { p, idx, sc, len: isCjk ? p.length : countWords(p) };
        });
        const picked = [];
        let accLen = 0;
        for (const item of scoredParts.slice().sort((a, b) => b.sc - a.sc)) {
          if (picked.length === 0 || accLen + item.len <= budget || (hasCriticalInfo(item.p) && picked.length < 3)) {
            picked.push(item);
            accLen += item.len;
          }
        }
        picked.sort((a, b) => a.idx - b.idx);
        s = picked.map((x) => x.p).join(isCjk ? '，' : ', ');
      }
    }

    s = cleanupSentence(s);
    if (mode !== 'detailed') {
      if (s.endsWith('.') && (s.match(/\./g) || []).length === 1) {
        s = s.slice(0, -1).trim();
      } else if (s.endsWith('。') && (s.match(/。/g) || []).length === 1) {
        s = s.slice(0, -1).trim();
      }
    }

    return { label, text: s };
  }

  function formatOutlineNodeLine(node, asMd = false) {
    const indent = node.kind === 'section'
      ? ''
      : node.level <= 1
        ? ''
        : node.level === 2
          ? '  '
          : '    ';
    const markerPart = node.marker
      ? `${node.marker} `
      : (node.kind === 'item' ? (node.level >= 2 ? '+ ' : '- ') : '');
    const labelPart = node.label ? (asMd ? `**${node.label}** ` : `${node.label} `) : '';

    if (asMd && node.kind === 'section') {
      return `### ${markerPart}${node.text}`.trim();
    }
    return `${indent}${markerPart}${labelPart}${node.text}`.trimEnd();
  }

  const RE_PRIORITY_HINT = /(?:chính|quan trọng|cốt lõi|mục tiêu|nguyên nhân|kết luận|kết quả|thuận lợi|khó khăn|ưu điểm|hạn chế|tổng quan|giải pháp|\bkey\b|\bmain\b|\bcore\b|\bimportant\b|\bresult\b|\bcause\b|\bconclusion\b|\badvantage\b|\bchallenge\b|\bsummary\b|主要|核心|关键|重要|原因|结论|结果|优势|挑战|目标)/i;
  const RE_MINOR_HINT = /(?:ví dụ|chẳng hạn|ngoài ra|thêm vào đó|bên cạnh đó|một số|tương tự|bổ sung|tham khảo|ví như|có thể xem|\bfor example\b|\bfor instance\b|\badditionally\b|\bbesides\b|\bmoreover\b|\bminor\b|\balso\b|例如|比如|譬如|此外|另外|补充|类似)/i;

  function scoreOutlineImportance(text, idx, total, freq, maxFreq, childCount = 0) {
    const toks = tokenize(text);
    let sc = toks.length
      ? toks.reduce((sum, w) => sum + (freq.get(w) || 0) / maxFreq, 0) / Math.pow(toks.length, 0.35)
      : 0.2;
    if (hasCriticalInfo(text)) sc *= 1.35;
    if (RE_PRIORITY_HINT.test(text)) sc *= 1.28;
    if (splitLabelAndBody(text).label) sc *= 1.15;
    if (childCount > 0) sc *= 1.15;
    if (idx === 0) sc *= 1.12;
    if (total >= 3 && idx === total - 1) sc *= 1.06;
    if (RE_MINOR_HINT.test(text)) sc *= 0.72;
    return sc;
  }

  function pickTopInOrder(entries, cap, scoreFn) {
    if (entries.length <= cap) return entries;
    const ranked = entries.map((entry, idx) => ({ entry, idx, sc: scoreFn(entry, idx, entries.length) }));
    const keepSet = new Set(
      ranked
        .sort((a, b) => b.sc - a.sc)
        .slice(0, cap)
        .map((x) => x.entry)
    );
    return entries.filter((entry) => keepSet.has(entry));
  }

  /**
   * Prunes hierarchical outlines (I:, -, +):
   * - Drops secondary/minor main points (-) instead of keeping all 5+.
   * - Keeps only 1–2 most important sub-points (+) under each kept main point.
   */
  function pruneOutlineNodes(nodes, mode, freq, maxFreq) {
    const groups = [];
    let current = { section: null, mainItems: [], orphanSubs: [] };
    groups.push(current);

    for (const node of nodes) {
      if (node.kind === 'section') {
        if (current.section || current.mainItems.length || current.orphanSubs.length) {
          current = { section: node, mainItems: [], orphanSubs: [] };
          groups.push(current);
        } else {
          current.section = node;
        }
      } else {
        const isSub = node.level >= 2 || (node.marker && node.marker.trim() === '+');
        if (isSub) {
          if (current.mainItems.length > 0) {
            current.mainItems[current.mainItems.length - 1].subs.push(node);
          } else {
            current.orphanSubs.push(node);
          }
        } else {
          current.mainItems.push({ main: node, subs: [] });
        }
      }
    }

    const subCap = mode === 'short' ? 1 : 2;

    const result = [];
    for (const group of groups) {
      if (group.section) result.push(group.section);

      for (const entry of group.mainItems) {
        result.push(entry.main);
        const keptSubs = pickTopInOrder(
          entry.subs,
          subCap,
          (sub, idx, total) => scoreOutlineImportance(sub.text, idx, total, freq, maxFreq, 0)
        );
        for (const sub of keptSubs) result.push(sub);
      }

      if (group.orphanSubs.length > 0) {
        const keptOrphans = pickTopInOrder(
          group.orphanSubs,
          subCap,
          (sub, idx, total) => scoreOutlineImportance(sub.text, idx, total, freq, maxFreq, 0)
        );
        for (const sub of keptOrphans) result.push(sub);
      }
    }

    return result;
  }

  function summarizeLocally(text, options) {
    const { nodes, isHierarchical } = parseOutlineNodes(text);
    const freq = new Map();
    for (const tok of tokenize(text)) freq.set(tok, (freq.get(tok) || 0) + 1);
    const maxFreq = Math.max(1, ...freq.values());

    // For hierarchical outlines (I:, -, +): keep ALL main points (-), prune only sub-points (+) to 1–2 key items.
    // For long plain prose (no outline bullets): compress both sentence COUNT and wording of each kept sentence.
    let workingNodes = nodes;
    const itemNodes = nodes.filter((n) => n.kind === 'item');
    const isLongPlainProse = !isHierarchical && itemNodes.length >= 6;

    if (isHierarchical) {
      workingNodes = pruneOutlineNodes(nodes, options.length, freq, maxFreq);
    } else if (isLongPlainProse) {
      const keepRatio = options.length === 'short' ? 0.25 : options.length === 'medium' ? 0.42 : 0.7;
      const targetCount = Math.max(2, Math.round(itemNodes.length * keepRatio));
      const scored = itemNodes.map((n, idx) => {
        const toks = tokenize(n.text);
        let sc = toks.length
          ? toks.reduce((sum, w) => sum + (freq.get(w) || 0) / maxFreq, 0) / Math.pow(toks.length, 0.35)
          : 0;
        if (idx === 0) sc *= 1.45;
        if (idx === itemNodes.length - 1) sc *= 1.2;
        if (hasCriticalInfo(n.text)) sc *= 1.3;
        return { n, idx, sc };
      });
      const keepSet = new Set(
        scored.sort((a, b) => b.sc - a.sc).slice(0, targetCount).map((x) => x.n)
      );
      workingNodes = nodes.filter((n) => n.kind === 'section' || keepSet.has(n));
    }

    const condensedNodes = [];
    for (const node of workingNodes) {
      if (node.kind === 'section') {
        const secText = node.text ? cleanupSentence(node.text) : '';
        condensedNodes.push({
          kind: 'section',
          level: node.level,
          marker: node.marker,
          label: '',
          text: secText
        });
      } else {
        const { label, text: condensed } = condenseSinglePoint(node.text, options.length, freq, maxFreq);
        if (condensed || label) {
          condensedNodes.push({
            kind: 'item',
            level: node.level,
            marker: node.marker,
            label,
            text: condensed
          });
        }
      }
    }

    const totalItems = condensedNodes.filter((n) => n.kind === 'item').length;
    const totalSections = condensedNodes.filter((n) => n.kind === 'section').length;

    const keyPoints = condensedNodes
      .filter((n) => n.kind === 'item' || (n.kind === 'section' && n.text))
      .map((n) => ({
        marker: n.kind === 'section' ? n.marker : (n.marker && /^\[/.test(n.marker) ? n.marker : ''),
        text: n.label ? `${n.label} ${n.text}` : n.text,
        kind: n.kind,
        level: n.level
      }));

    const keywords = extractKeywords(text, 10);
    const itemOnlyPoints = condensedNodes.filter((n) => n.kind === 'item');
    const qa = keywords.slice(0, 4).map((kw) => {
      const match = itemOnlyPoints.find((n) => (`${n.label} ${n.text}`).toLowerCase().includes(kw.word.toLowerCase()));
      return match
        ? { q: kw.word, a: `${match.label ? `${match.label} ` : ''}${match.text}` }
        : null;
    }).filter(Boolean);

    const summaryContentOnly = condensedNodes
      .map((n) => [n.label, n.text].filter(Boolean).join(' '))
      .filter(Boolean)
      .join('\n');

    const origWords = countWords(text);
    const sumWords = countWords(summaryContentOnly);
    const readingSpeed = hasCjk(text) ? 350 : 220;

    return {
      mode: 'local',
      title: options.title || 'ClockText Summary',
      sourceType: options.type,
      sourceMeta: options.meta,
      style: options.style,
      length: options.length,
      isHierarchical,
      outlineNodes: condensedNodes,
      preservedCount: totalItems,
      originalItemCount: itemNodes.length,
      sectionCount: totalSections,
      keyPoints,
      keywords,
      qa,
      markdown: '',
      rawText: text,
      stats: {
        origWords,
        sumWords,
        ratio: origWords > 0 ? Math.max(0, Math.round((1 - sumWords / origWords) * 100)) : 0,
        timeSavedMin: origWords > sumWords ? Math.max(0.5, Number(((origWords - sumWords) / readingSpeed).toFixed(1))) : 0
      }
    };
  }

  async function summarizeWithAI(text, options) {
    const { provider, apiKey, model, endpoint } = state.settings;
    if (!apiKey?.trim()) throw new Error(t('engineAiNoKeyDesc'));

    const lenDesc = {
      short: 'EXTREMELY SHORT telegraphic recap — target 65–80% shorter than the original (like summarizing a 100-minute movie into 12 minutes, or turning "Tôi năm nay xx tuổi sống tại Việt Nam" into "Tôi xx tuổi sống ở Việt Nam"). Cut ALL fluff; keep each outline point to ~5–12 crisp words!',
      medium: 'VERY CONCISE telegraphic notes — target 50–65% shorter than original. Strip all filler words and redundant phrasing; ~8–15 words per point.',
      detailed: 'Concise tightened notes — target 30–45% shorter, removing filler while preserving nuances and examples.'
    }[options.length] || 'very concise telegraphic notes';

    const styleDesc = {
      bullets: 'hierarchical outline matching source structure (### I: Section, - Main point,   + Sub-point)',
      paragraph: 'ultra-tight cohesive paragraphs grouped by section',
      outline: 'compact memorizable outline (### / - /   +) followed by 3-4 short study Q&A items',
      timeline: 'grouped by page/slide/section or timestamp, keeping sub-points ultra-concise'
    }[options.style] || 'hierarchical outline';

    const prompt = `You are ClockText, an ultra-concise summarization expert.
Respond STRICTLY in ${t('aiLangName')}.
GOLDEN RULE: Make the summary DRAMATICALLY shorter, punchy, and effortless to memorize — like turning a 1h40m movie into a 12-minute recap, or turning "Tôi năm nay xx tuổi sống tại Việt Nam" into "Tôi xx tuổi sống ở Việt Nam".
- Output style: ${styleDesc}.
- If style is cohesive paragraph: synthesize each section's main points and sub-points into 1–2 tight flowing sentences, tucking sub-details cleanly inside parentheses separated by semicolons like "(A; B)" and merging parallel/contrasting points smoothly.
- If style is outline/bullets: KEEP ALL sections and ALL main points (-), and under each main point keep only 1–2 most important sub-points (+). Compress EACH kept point to bare essential keywords/facts/numbers!
- Keep exact numbers, dates, names, negations, and technical terms. Never fabricate facts.
- Use clean Markdown (### headings, - main,   + sub, **bold** short labels).

SOURCE CONTENT:
${text ? text.slice(0, 28000) : '(No extracted text — describe and summarize the attached image/video frames directly.)'}`;

    let markdown = '';
    if (provider === 'gemini') {
      const targetModel = (model || 'gemini-2.5-flash').trim();
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
      const parts = [{ text: prompt }];
      if (options.type === 'image' && state.currentSource.imageDataUrl) {
        parts.push({ inline_data: { mime_type: state.currentSource.imageMime || 'image/jpeg', data: state.currentSource.imageDataUrl.split(',')[1] } });
      }
      if (options.type === 'video' && state.currentSource.videoFrames?.length) {
        for (const f of state.currentSource.videoFrames.slice(0, 4)) {
          parts.push({ text: `Frame at ${f.time}:` });
          parts.push({ inline_data: { mime_type: 'image/jpeg', data: f.dataUrl.split(',')[1] } });
        }
      }
      const resp = await fetch(apiUrl, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts }], generationConfig: { temperature: 0.25 } })
      });
      if (!resp.ok) { const e = await resp.json().catch(() => ({})); throw new Error(e?.error?.message || `Gemini HTTP ${resp.status}`); }
      const data = await resp.json();
      markdown = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('\n').trim() || '';
    } else {
      const resp = await fetch((endpoint || 'https://api.openai.com/v1/chat/completions').trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey.trim()}` },
        body: JSON.stringify({ model: (model || 'gpt-4o-mini').trim(), messages: [{ role: 'user', content: prompt }], temperature: 0.25 })
      });
      if (!resp.ok) { const e = await resp.json().catch(() => ({})); throw new Error(e?.error?.message || `API HTTP ${resp.status}`); }
      const data = await resp.json();
      markdown = data?.choices?.[0]?.message?.content?.trim() || '';
    }
    if (!markdown) throw new Error('Empty AI response.');

    const origWords = countWords(text);
    const sumWords = countWords(markdown);
    return {
      mode: 'ai',
      title: options.title || 'ClockText AI Summary',
      sourceType: options.type,
      sourceMeta: options.meta,
      style: options.style,
      length: options.length,
      isHierarchical: true,
      outlineNodes: [],
      keyPoints: [],
      keywords: extractKeywords(text || markdown, 10),
      qa: [],
      markdown,
      rawText: text || '(Visual summary)',
      stats: {
        origWords, sumWords,
        ratio: origWords > sumWords && origWords > 0 ? Math.round((1 - sumWords / origWords) * 100) : 0,
        timeSavedMin: origWords > sumWords ? Math.max(0.5, Number(((origWords - sumWords) / 220).toFixed(1))) : 0
      }
    };
  }

  function renderSimpleMarkdown(md) {
    const lines = escapeHtml(md).split('\n');
    let html = '', inList = false, inSub = false;
    const fmt = (s) => s
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');

    const closeLists = () => {
      if (inSub) { html += '</ul>'; inSub = false; }
      if (inList) { html += '</ul>'; inList = false; }
    };

    for (const raw of lines) {
      const indent = countLeadingIndent(raw);
      const line = raw.trim();
      if (!line) { closeLists(); continue; }
      if (/^#{1,4}\s+/.test(line)) {
        closeLists();
        html += `<h3>${fmt(line.replace(/^#{1,4}\s+/, ''))}</h3>`;
      } else if (/^\+\s+/.test(line) || (indent >= 2 && /^([-*•]|\d+\.)\s+/.test(line))) {
        if (!inList) { html += '<ul>'; inList = true; }
        if (!inSub) { html += '<ul>'; inSub = true; }
        html += `<li class="md-sub">+ ${fmt(line.replace(/^([+\-*•]|\d+\.)\s+/, ''))}</li>`;
      } else if (/^([-*•]|\d+\.)\s+/.test(line)) {
        if (inSub) { html += '</ul>'; inSub = false; }
        if (!inList) { html += '<ul>'; inList = true; }
        html += `<li>${fmt(line.replace(/^([-*•]|\d+\.)\s+/, ''))}</li>`;
      } else {
        closeLists();
        html += `<p>${fmt(line)}</p>`;
      }
    }
    closeLists();
    return `<div class="md-rendered">${html}</div>`;
  }

  function renderOutlineTree(nodes) {
    if (!nodes || !nodes.length) return '';
    // Group items under their preceding section heading
    const groups = [];
    let current = { head: null, items: [] };

    for (const n of nodes) {
      if (n.kind === 'section') {
        if (current.head || current.items.length) groups.push(current);
        current = { head: n, items: [] };
      } else {
        current.items.push(n);
      }
    }
    if (current.head || current.items.length) groups.push(current);

    return `<div class="outline-tree">${groups.map((g) => {
      const headHtml = g.head
        ? `<div class="outline-section-head">
            ${g.head.marker ? `<span class="outline-marker">${escapeHtml(g.head.marker)}</span>` : ''}
            <span>${escapeHtml(g.head.text || '')}</span>
          </div>`
        : '';

      const itemsHtml = g.items.map((item) => {
        const lvl = Math.min(3, Math.max(1, item.level || 1));
        const isBracketMarker = item.marker && /^\[/.test(item.marker);
        const sym = isBracketMarker ? '•' : (item.marker || (lvl >= 2 ? '+' : '-'));
        const markerHtml = isBracketMarker ? `<span class="outline-marker-inline">${escapeHtml(item.marker)}</span>` : '';
        const labelHtml = item.label ? `<span class="outline-label">${escapeHtml(item.label)}</span> ` : '';
        return `<div class="outline-item level-${lvl}">
          <span class="outline-symbol">${escapeHtml(sym)}</span>
          <div>${markerHtml}${labelHtml}${escapeHtml(item.text)}</div>
        </div>`;
      }).join('');

      return `<div class="outline-section-card">
        ${headHtml}
        ${itemsHtml ? `<div class="outline-section-body">${itemsHtml}</div>` : ''}
      </div>`;
    }).join('')}</div>`;
  }

  function cleanClauseText(node) {
    return `${node.label ? `${node.label} ` : ''}${node.text || ''}`
      .replace(/[.;]+$/, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function softenLeadingCase(str) {
    if (!str) return '';
    // Keep capitalized proper nouns / directions at start intact; lowercase simple common starters
    if (/^(?:Bắc|Nam|Trung|Đông|Tây|Hi|Đê|Châu|Việt|Anh|Pháp|Mỹ|Nhật|Hàn|Trung Quốc)\b/.test(str)) return str;
    if (/^[A-ZÀ-Ỹ]{2,}/.test(str)) return str;
    return str;
  }

  function hasContrastPair(a, b) {
    const la = a.toLowerCase();
    const lb = b.toLowerCase();
    const pairs = [
      [/ít mưa|khô nóng|khô hạn|khô/, /mưa nhiều|xanh tốt|tươi tốt|ẩm/],
      [/thuận lợi|ưu điểm|tích cực|lợi/, /khó khăn|hạn chế|tiêu cực|hại/],
      [/tăng|phát triển/, /giảm|suy thoái|suy giảm/],
      [/cao|lớn/, /thấp|nhỏ/],
      [/nóng/, /lạnh/],
      [/\bdry\b|\bhot\b/, /\bwet\b|\brainy\b|\blush\b/],
      [/\badvantage|\bpro\b/, /\bchallenge|\bcon\b|\brisk\b/],
      [/干|少雨/, /多雨|湿润|茂盛/]
    ];
    return pairs.some(([p1, p2]) => (p1.test(la) && p2.test(lb)) || (p2.test(la) && p1.test(lb)));
  }

  const RE_TRAILING_CLASSIFIER = /^(?:sông|núi|biển|hồ|đảo|tỉnh|huyện|quận|nước|thành|vùng|miền|phía|đường|dãy|khu|người|nhà|bên|cây|hoa|quả)$/i;

  function findSharedPrefixWords(clauses, minWords = 2, maxWords = 3) {
    if (clauses.length < 2) return 0;
    const splitLists = clauses.map((c) => c.split(/\s+/));
    const maxLen = Math.min(maxWords, ...splitLists.map((a) => a.length - 1));
    for (let len = maxLen; len >= minWords; len--) {
      const candidate = splitLists[0].slice(0, len).join(' ').toLowerCase();
      if (splitLists.every((arr) => arr.slice(0, len).join(' ').toLowerCase() === candidate)) {
        // Don't strip a classifier noun (e.g. keep "sông" attached to "sông Ấn" / "sông Hằng")
        while (len > minWords && RE_TRAILING_CLASSIFIER.test(splitLists[0][len - 1])) {
          len--;
        }
        return len;
      }
    }
    return 0;
  }

  function mergeMainEntriesIntoSegments(entries, isCjk) {
    const segments = [];
    let i = 0;
    while (i < entries.length) {
      const cur = entries[i];
      // Group consecutive parallel main items without their own sub-points
      if (cur.subs.length === 0 && !isCjk) {
        const run = [cur];
        let j = i + 1;
        while (j < entries.length && entries[j].subs.length === 0) {
          run.push(entries[j]);
          j++;
        }
        if (run.length >= 2) {
          const texts = run.map((r) => cleanClauseText(r.main));
          const prefixLen = findSharedPrefixWords(texts, 2, 3);
          if (prefixLen >= 2) {
            const prefixWords = texts[0].split(/\s+/).slice(0, prefixLen).join(' ');
            const prefixLower = prefixWords.charAt(0).toLowerCase() + prefixWords.slice(1);
            const tails = texts.map((t) => t.split(/\s+/).slice(prefixLen).join(' ').replace(/^[,;:\s]+/, ''));
            const contrasting = run.length === 2 && hasContrastPair(tails[0], tails[1]);
            const countWord = run.length === 2 ? 'hai' : run.length === 3 ? 'ba' : 'các';
            const merged = contrasting
              ? `đối lập giữa ${countWord} ${prefixLower} (${tails.join('; ')})`
              : `${countWord} ${prefixLower} (${tails.join('; ')})`;
            segments.push(merged);
            i = j;
            continue;
          }
        }
      }

      const mainText = cleanClauseText(cur.main);
      if (cur.subs.length > 0) {
        const subTexts = cur.subs
          .map((s) => {
            let txt = cleanClauseText(s)
              .replace(/^[Pp]hía\s+(bắc|nam|đông|tây)\s+/, (_, d) => `${d.charAt(0).toUpperCase()}${d.slice(1)} `)
              .replace(/^(Bắc|Nam|Đông|Tây):\s*(?:là\s+)?/i, (_, d) => `${d.charAt(0).toUpperCase()}${d.slice(1).toLowerCase()} là `)
              .replace(/\s*\(([^()]+)\)/g, ', $1')
              .replace(/,\s*,+/g, ', ')
              .replace(/[,;\s]+$/, '')
              .trim();
            return softenLeadingCase(txt);
          })
          .filter(Boolean);
        segments.push(subTexts.length ? `${mainText} (${subTexts.join(isCjk ? '；' : '; ')})` : mainText);
      } else {
        segments.push(mainText);
      }
      i++;
    }
    return segments;
  }

  function buildSynthesizedParagraphGroups(nodes, rawText) {
    const isCjk = hasCjk(rawText);
    const groups = [];
    let current = { head: null, mainEntries: [], orphanSubs: [] };
    for (const n of nodes) {
      if (n.kind === 'section') {
        if (current.head || current.mainEntries.length || current.orphanSubs.length) groups.push(current);
        current = { head: n, mainEntries: [], orphanSubs: [] };
      } else {
        const isSub = n.level >= 2 || (n.marker && n.marker.trim() === '+');
        if (isSub) {
          if (current.mainEntries.length > 0) {
            current.mainEntries[current.mainEntries.length - 1].subs.push(n);
          } else {
            current.orphanSubs.push(n);
          }
        } else {
          current.mainEntries.push({ main: n, subs: [] });
        }
      }
    }
    if (current.head || current.mainEntries.length || current.orphanSubs.length) groups.push(current);

    return groups.map((g) => {
      const heading = g.head ? `${g.head.marker ? `${g.head.marker} ` : ''}${g.head.text || ''}`.trim() : '';
      const segments = mergeMainEntriesIntoSegments(g.mainEntries, isCjk);
      if (g.orphanSubs.length) {
        segments.push(...g.orphanSubs.map((s) => cleanClauseText(s)));
      }
      const cleanSegs = segments.filter(Boolean);
      const hasLabel = (s) => /^[^:]{2,28}:\s+/.test(s);
      let paragraph = '';
      if (cleanSegs.length === 1) {
        paragraph = cleanSegs[0];
      } else if (!isCjk && cleanSegs.some(hasLabel)) {
        paragraph = cleanSegs.map((s) => s.charAt(0).toUpperCase() + s.slice(1).replace(/[.,;]+$/, '')).join('. ');
      } else if (cleanSegs.length === 2) {
        paragraph = isCjk
          ? `${cleanSegs[0]}，${cleanSegs[1]}`
          : `${cleanSegs[0]} và ${cleanSegs[1].charAt(0).toLowerCase() + cleanSegs[1].slice(1)}`;
      } else if (cleanSegs.length > 2) {
        const headPart = cleanSegs.slice(0, -1).join(isCjk ? '，' : ', ');
        const last = cleanSegs[cleanSegs.length - 1];
        paragraph = isCjk
          ? `${headPart}，以及${last}`
          : `${headPart}, và ${last.charAt(0).toLowerCase() + last.slice(1)}`;
      }
      if (paragraph) {
        if (!isCjk) paragraph = paragraph.charAt(0).toUpperCase() + paragraph.slice(1);
        paragraph = paragraph.replace(/[.,;]+$/, '') + (isCjk ? '。' : '.');
      }
      return { heading, paragraph };
    });
  }

  function renderParagraphBySection(nodes, rawText) {
    return buildSynthesizedParagraphGroups(nodes, rawText).map((g) => {
      const title = g.heading
        ? `<div class="summary-section-title" style="margin-top:12px;">${escapeHtml(g.heading)}</div>`
        : '';
      return `${title}${g.paragraph ? `<p class="summary-paragraph">${escapeHtml(g.paragraph)}</p>` : ''}`;
    }).join('');
  }

  // ========================
  // 9. SUMMARIZE & RENDER
  // ========================
  async function handleSummarize() {
    let sourceType = state.currentSource.type;
    let title = state.currentSource.title;
    let meta = state.currentSource.meta;
    let text = '';

    if (state.activeTab === 'file') {
      if (sourceType === 'video') {
        text = ($('#videoTranscriptInput').value || '').trim();
        if (/\d{2}:\d{2}:\d{2}[.,]\d{3}\s*-->/.test(text)) text = cleanSubtitleText(text);
      } else {
        text = (state.currentSource.text || '').trim();
      }
      if (!title && !text) { toast(t('toastNeedInput'), 'error'); return; }
    } else if (state.activeTab === 'link') {
      sourceType = 'link';
      const url = $('#videoUrlInput').value.trim();
      if (url && !state.currentSource.url) await analyzeVideoLink();
      title = state.currentSource.title || url || 'Video Link';
      meta = state.currentSource.meta || 'Link';
      text = ($('#linkTranscriptInput').value || '').trim();
      if (/\d{2}:\d{2}:\d{2}[.,]\d{3}\s*-->/.test(text)) text = cleanSubtitleText(text);
    } else {
      sourceType = 'text';
      title = $('#textTitleInput').value.trim() || 'ClockText Note';
      text = $('#directTextInput').value.trim();
      meta = `${countWords(text)} ${t('wordUnit')}`;
    }

    const useAI = $('#useAiToggle').checked;
    const canVisualAi = useAI && state.settings.provider === 'gemini' && Boolean(state.settings.apiKey) &&
      ((sourceType === 'image' && state.currentSource.imageDataUrl) || (sourceType === 'video' && state.currentSource.videoFrames?.length));

    if (!text && !canVisualAi) {
      if (sourceType === 'image') toast(t('toastNeedOcr'), 'error');
      else if (sourceType === 'video' || sourceType === 'link') toast(t('toastNeedTranscript'), 'error');
      else toast(t('toastNoText'), 'error');
      return;
    }

    const btn = $('#summarizeBtn');
    btn.disabled = true;
    setProgress(true, t('progSummarizing', useAI), 45);
    try {
      const opts = { type: sourceType, title, meta, length: state.summaryLength, style: $('#styleSelect').value };
      let result;
      if (useAI) result = await summarizeWithAI(text, opts);
      else { await new Promise((r) => setTimeout(r, 180)); result = summarizeLocally(text, opts); }

      setProgress(true, t('progDone'), 100);
      state.lastResult = result;
      renderResult(result);
      pushHistory(result);
      setTimeout(() => setProgress(false), 300);
      toast(t('toastDone'), 'success');
      if (window.innerWidth <= 1024) $('.output-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      console.error(err);
      setProgress(false);
      toast(err.message || 'Error', 'error');
    } finally { btn.disabled = false; }
  }

  function renderResult(res) {
    $('#outputEmpty').classList.add('hidden');
    $('#outputFilled').classList.remove('hidden');
    $('#exportBar').classList.remove('hidden');

    const badge = $('#resultSourceBadge');
    badge.className = `type-tag ${TYPE_CLS[res.sourceType] || 'tag-doc'}`;
    badge.textContent = (t('typeLabels')[res.sourceType] || 'TEXT');
    badge.classList.remove('hidden');

    $('#metricRatio').textContent = `${res.stats?.ratio ?? 0}%`;
    $('#metricOrigWords').textContent = String(res.stats?.origWords ?? 0);
    $('#metricSumWords').textContent = String(res.stats?.sumWords ?? 0);
    $('#metricTimeSaved').textContent = `${res.stats?.timeSavedMin ?? 0}${t('timeUnit')}`;

    const engineTag = res.mode === 'ai'
      ? `<span class="type-tag tag-link">${escapeHtml(t('tagAi', state.settings.provider.toUpperCase()))}</span>`
      : `<span class="type-tag tag-img">${escapeHtml(t('tagLocal'))}</span>`;

    const keptTag = (res.mode !== 'ai' && res.preservedCount > 0)
      ? `<span class="type-tag tag-doc">${escapeHtml(t('tagPreserved', res.preservedCount, res.originalItemCount || res.preservedCount))}</span>`
      : '';

    let summaryHtml = `<h3 class="summary-headline">${escapeHtml(res.title)}</h3>
      <div class="summary-meta-line">${engineTag}${keptTag}<span style="font-size:0.79rem;color:var(--text-muted)">${escapeHtml(res.sourceMeta || '')}</span></div>`;

    const hasOutlineNodes = Array.isArray(res.outlineNodes) && res.outlineNodes.length > 0;

    if (res.mode === 'ai' && res.markdown) {
      summaryHtml += renderSimpleMarkdown(res.markdown);
    } else if (res.style === 'paragraph') {
      if (hasOutlineNodes && res.isHierarchical) {
        summaryHtml += renderParagraphBySection(res.outlineNodes, res.rawText);
      } else {
        const joiner = hasCjk(res.rawText) ? '' : ' ';
        summaryHtml += `<p class="summary-paragraph">${escapeHtml((res.keyPoints || []).map((k) => (k.marker ? `${k.marker} ` : '') + k.text).join(joiner))}</p>`;
      }
    } else if (res.style === 'outline') {
      summaryHtml += `<div class="summary-section-title">${escapeHtml(t('outlineHeading'))}</div>`;
      if (hasOutlineNodes) {
        summaryHtml += renderOutlineTree(res.outlineNodes);
      } else {
        summaryHtml += `<ul class="summary-bullets">${(res.keyPoints || []).map((kp, i) => `<li><span class="bullet-num">${i + 1}</span><div>${kp.marker ? `<strong class="mono" style="color:var(--primary);font-size:0.82rem;">${escapeHtml(kp.marker)}</strong> ` : ''}${escapeHtml(kp.text)}</div></li>`).join('')}</ul>`;
      }
      if (res.qa?.length) {
        summaryHtml += `<div class="summary-section-title">${escapeHtml(t('qaHeading'))}</div>`;
        summaryHtml += res.qa.map((item) => `<div class="qa-card"><strong>${escapeHtml(t('qaQPrefix'))} ${escapeHtml(t('qaQ', item.q))}</strong><p>${escapeHtml(t('qaAPrefix'))} ${escapeHtml(item.a)}</p></div>`).join('');
      }
    } else if (hasOutlineNodes && (res.isHierarchical || res.outlineNodes.some((n) => n.kind === 'section'))) {
      summaryHtml += renderOutlineTree(res.outlineNodes);
    } else {
      summaryHtml += `<ul class="summary-bullets">${(res.keyPoints || []).map((kp, i) => `<li><span class="bullet-num">${res.style === 'timeline' && kp.marker ? '•' : i + 1}</span><div>${kp.marker ? `<strong class="mono" style="color:var(--primary);font-size:0.82rem;">${escapeHtml(kp.marker)}</strong> ` : ''}${escapeHtml(kp.text)}</div></li>`).join('')}</ul>`;
    }
    $('#rtab-summary').innerHTML = summaryHtml;

    const kwHtml = (res.keywords || []).length
      ? `<div class="keyword-cloud">${res.keywords.map((k) => `<span class="keyword-chip">${escapeHtml(k.word)} <span>×${k.count}</span></span>`).join('')}</div>`
      : `<p style="color:var(--text-muted);font-size:0.9rem;">${escapeHtml(t('noKw'))}</p>`;

    const top3Source = hasOutlineNodes
      ? res.outlineNodes.filter((n) => n.kind === 'item').slice(0, 3).map((n) => ({ text: `${n.label ? `${n.label} ` : ''}${n.text}` }))
      : (res.keyPoints || []).slice(0, 3);
    const top3Html = top3Source.length
      ? `<div class="summary-section-title" style="margin-top:20px;">${escapeHtml(t('top3Heading'))}</div><ul class="summary-bullets">${top3Source.map((kp, i) => `<li><span class="bullet-num">${i + 1}</span><div>${escapeHtml(kp.text)}</div></li>`).join('')}</ul>`
      : '';
    $('#rtab-insights').innerHTML = `<div class="summary-section-title" style="margin-top:4px;">${escapeHtml(t('kwHeading'))}</div>${kwHtml}${top3Html}`;

    $('#rawSearchInput').value = '';
    $('#rawTextBox').textContent = res.rawText || '';
    switchResultTab('summary');
  }

  function formatResultAsText(res, asMd = false) {
    if (!res) return '';
    if (res.mode === 'ai' && res.markdown) {
      return asMd
        ? `# ClockText — ${res.title}\n\n> ${res.sourceMeta || ''}\n\n${res.markdown}`
        : `ClockText — ${res.title}\n${res.sourceMeta || ''}\n\n${res.markdown.replace(/[#*`]/g, '')}`;
    }

    const header = asMd
      ? `# ClockText ${t('exportSummaryTitle')}: ${res.title}\n\n> ${t('exportSource')}: ${res.sourceMeta || ''} | ${t('exportReduced')}: ${res.stats?.ratio ?? 0}%\n\n`
      : `CLOCKTEXT ${t('exportSummaryTitle')}: ${res.title}\n${t('exportSource')}: ${res.sourceMeta || ''} | ${t('exportReduced')}: ${res.stats?.ratio ?? 0}%\n\n`;

    let body = '';
    if (Array.isArray(res.outlineNodes) && res.outlineNodes.length > 0) {
      if (res.style === 'paragraph') {
        body = buildSynthesizedParagraphGroups(res.outlineNodes, res.rawText)
          .map((g) => `${g.heading ? `${asMd ? '### ' : ''}${g.heading}\n` : ''}${g.paragraph}`)
          .join('\n\n');
      } else {
        body = res.outlineNodes.map((n) => formatOutlineNodeLine(n, asMd)).join('\n');
      }
    } else {
      body = (res.keyPoints || []).map((kp, i) => `${asMd ? '-' : `${i + 1}.`} ${kp.marker ? `${kp.marker} ` : ''}${kp.text}`).join('\n');
    }

    const kws = (res.keywords || []).map((k) => k.word).join(', ');
    return header + body + (kws ? (asMd ? `\n\n## ${t('exportKeywords')}\n${kws}` : `\n\n${t('exportKeywords')}: ${kws}`) : '');
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  function renderHistoryModal() {
    const box = $('#historyListContainer');
    if (!state.history.length) {
      box.innerHTML = `<div class="empty-state" style="padding:28px 10px;"><p style="margin:0;">${escapeHtml(t('historyEmpty'))}</p></div>`;
      return;
    }
    box.innerHTML = state.history.map((item) => {
      const cls = TYPE_CLS[item.sourceType] || 'tag-doc';
      const lbl = t('typeLabels')[item.sourceType] || 'TEXT';
      return `<div class="history-item">
        <div class="history-item-main" data-load-id="${escapeHtml(item.id)}">
          <div class="history-item-title">${escapeHtml(item.title)}</div>
          <div class="history-item-meta">
            <span class="type-tag ${cls}">${escapeHtml(lbl)}</span>
            <span>${escapeHtml(item.timestamp || '')}</span>
            <span>${escapeHtml(t('exportReduced'))} ${item.stats?.ratio ?? 0}%</span>
          </div>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-del-id="${escapeHtml(item.id)}">${escapeHtml(t('btnDelete'))}</button>
      </div>`;
    }).join('');

    box.querySelectorAll('[data-load-id]').forEach((el) => {
      el.addEventListener('click', () => {
        const found = state.history.find((h) => h.id === el.dataset.loadId);
        if (found) { state.lastResult = found; renderResult(found); closeModal('historyModal'); toast(t('toastHistoryLoaded')); }
      });
    });
    box.querySelectorAll('[data-del-id]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        state.history = state.history.filter((h) => h.id !== el.dataset.delId);
        try { localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(state.history)); } catch (_) {}
        $('#historyCount').textContent = String(state.history.length);
        renderHistoryModal();
      });
    });
  }

  function openModal(id) { $(`#${id}`).classList.add('open'); }
  function closeModal(id) { $(`#${id}`).classList.remove('open'); }

  async function loadDemo(key) {
    const pack = DEMOS_BY_LANG[state.lang] || DEMOS_BY_LANG.vi;
    const d = pack[key];
    if (!d) return;
    $('#useAiToggle').checked = false;
    updateEngineUI();
    activePdfDoc = null;
    activePdfPageCache.clear();

    if (d.type === 'pdf') {
      switchSourceTab('file');
      state.currentSource = {
        ...state.currentSource,
        type: 'pdf', title: d.title,
        pdfTotalPages: d.pages.length, pdfFrom: 1, pdfTo: d.pages.length,
        pdfIsDemo: true, pdfDemoPages: d.pages, fileSize: 0, text: '', notes: t('demoNote')
      };
      await extractPdfRange(1, d.pages.length);
      await handleSummarize();
    } else if (d.type === 'link') {
      switchSourceTab('link');
      $('#videoUrlInput').value = d.url;
      $('#linkTranscriptInput').value = d.text;
      await analyzeVideoLink();
      state.currentSource.title = d.title;
      state.currentSource.meta = d.meta;
      await handleSummarize();
    } else {
      switchSourceTab('file');
      state.currentSource = {
        ...state.currentSource,
        type: d.type, title: d.title, meta: d.meta, text: d.text,
        pdfTotalPages: 0, pdfIsDemo: false, pdfDemoPages: null,
        notes: t('demoNote'), extractedReady: true
      };
      renderFilePreview();
      await handleSummarize();
    }
  }

  async function loadOutlineSample() {
    const sample = OUTLINE_SAMPLES[state.lang] || OUTLINE_SAMPLES.vi;
    switchSourceTab('text');
    $('#useAiToggle').checked = false;
    updateEngineUI();
    $('#textTitleInput').value = sample.title;
    $('#directTextInput').value = sample.text;
    $('#directWordCount').textContent = `${countWords(sample.text)} ${t('wordUnit')}`;
    await handleSummarize();
  }

  // ========================
  // 10. INIT
  // ========================
  function init() {
    const savedTheme = (() => { try { return localStorage.getItem(STORAGE_KEYS.theme); } catch (_) { return null; } })();
    applyTheme(savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

    loadSettings();
    loadHistory();

    const savedLang = (() => { try { return localStorage.getItem(STORAGE_KEYS.lang); } catch (_) { return null; } })();
    applyLanguage(savedLang || 'vi');

    $('#langSelect').addEventListener('change', (e) => applyLanguage(e.target.value));
    $('#themeToggleBtn').addEventListener('click', () => {
      applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });

    $$('.format-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        $$('.format-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        const q = pill.dataset.quick;
        if (q === 'link') switchSourceTab('link');
        else {
          switchSourceTab('file');
          const map = { pdf: '.pdf', pptx: '.pptx,.ppt', doc: '.docx,.doc', image: 'image/*', video: 'video/*' };
          $('#fileInput').setAttribute('accept', map[q] || '.pdf,.pptx,.ppt,.doc,.docx,image/*,video/*,.srt,.vtt,.txt');
        }
        $('#workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    $$('.source-tab').forEach((btn) => btn.addEventListener('click', () => switchSourceTab(btn.dataset.tab)));
    $$('.result-tab').forEach((btn) => btn.addEventListener('click', () => switchResultTab(btn.dataset.rtab)));
    $$('#lengthGroup .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('#lengthGroup .seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.summaryLength = btn.dataset.val;
      });
    });

    const dropzone = $('#dropzone');
    $('#fileInput').addEventListener('change', (e) => { if (e.target.files?.[0]) handleFileSelected(e.target.files[0]); });
    ['dragenter', 'dragover'].forEach((ev) => dropzone.addEventListener(ev, (e) => { e.preventDefault(); dropzone.classList.add('dragover'); }));
    ['dragleave', 'drop'].forEach((ev) => dropzone.addEventListener(ev, (e) => { e.preventDefault(); dropzone.classList.remove('dragover'); }));
    dropzone.addEventListener('drop', (e) => { if (e.dataTransfer?.files?.[0]) handleFileSelected(e.dataTransfer.files[0]); });

    $('#subtitleFileInput').addEventListener('change', async (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const raw = await f.text();
      $('#linkTranscriptInput').value = /\.(srt|vtt)$/i.test(f.name) ? cleanSubtitleText(raw) : raw;
      toast(t('toastSubLoaded', f.name), 'success');
    });

    $('#analyzeLinkBtn').addEventListener('click', analyzeVideoLink);
    $('#videoUrlInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') analyzeVideoLink(); });
    $('#fillDemoLinkBtn').addEventListener('click', () => loadDemo('link'));
    $('#tryOutlineSampleBtn')?.addEventListener('click', loadOutlineSample);
    $('#pasteUrlBtn').addEventListener('click', async () => {
      try { const clip = await navigator.clipboard.readText(); if (clip) { $('#videoUrlInput').value = clip.trim(); toast(t('toastPasted')); } }
      catch (_) { toast(t('toastClipboardFail'), 'error'); }
    });

    $('#directTextInput').addEventListener('input', (e) => {
      $('#directWordCount').textContent = `${countWords(e.target.value)} ${t('wordUnit')}`;
    });

    $('#rawSearchInput').addEventListener('input', (e) => {
      const q = e.target.value.trim();
      const raw = state.lastResult?.rawText || '';
      const box = $('#rawTextBox');
      if (!q) { box.textContent = raw; return; }
      box.innerHTML = escapeHtml(raw).replace(new RegExp(`(${escapeHtml(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'), '<mark>$1</mark>');
    });

    $$('.demo-btn').forEach((btn) => btn.addEventListener('click', () => loadDemo(btn.dataset.demo)));
    $('#clearInputBtn').addEventListener('click', clearCurrentInput);
    $('#summarizeBtn').addEventListener('click', handleSummarize);
    $('#useAiToggle').addEventListener('change', () => {
      updateEngineUI();
      if ($('#useAiToggle').checked && !state.settings.apiKey) toast(t('toastAiKeyHint'));
    });

    $('#copySummaryBtn').addEventListener('click', async () => {
      if (!state.lastResult) return;
      try { await navigator.clipboard.writeText(formatResultAsText(state.lastResult, false)); toast(t('toastCopied'), 'success'); }
      catch (_) { toast(t('toastCopyFail'), 'error'); }
    });
    $('#downloadTxtBtn').addEventListener('click', () => {
      if (!state.lastResult) return;
      const base = (state.lastResult.title || 'clocktext').replace(/[^\p{L}\p{N}_-]+/gu, '_').slice(0, 50);
      downloadFile(`ClockText_${base}.txt`, formatResultAsText(state.lastResult, false), 'text/plain');
    });
    $('#downloadMdBtn').addEventListener('click', () => {
      if (!state.lastResult) return;
      const base = (state.lastResult.title || 'clocktext').replace(/[^\p{L}\p{N}_-]+/gu, '_').slice(0, 50);
      downloadFile(`ClockText_${base}.md`, formatResultAsText(state.lastResult, true), 'text/markdown');
    });
    $('#printSummaryBtn').addEventListener('click', () => window.print());

    $('#openSettingsBtn').addEventListener('click', () => {
      $('#aiProviderSelect').value = state.settings.provider;
      $('#aiApiKeyInput').value = state.settings.apiKey;
      $('#aiModelInput').value = state.settings.model;
      $('#aiEndpointInput').value = state.settings.endpoint;
      $('#openaiEndpointGroup').classList.toggle('hidden', state.settings.provider !== 'openai');
      openModal('settingsModal');
    });
    $('#aiProviderSelect').addEventListener('change', (e) => {
      const isOpenAI = e.target.value === 'openai';
      $('#openaiEndpointGroup').classList.toggle('hidden', !isOpenAI);
      $('#aiModelInput').value = isOpenAI ? 'gpt-4o-mini' : 'gemini-2.5-flash';
    });
    $('#saveSettingsBtn').addEventListener('click', () => {
      state.settings = {
        provider: $('#aiProviderSelect').value,
        apiKey: $('#aiApiKeyInput').value.trim(),
        model: $('#aiModelInput').value.trim() || ($('#aiProviderSelect').value === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini'),
        endpoint: $('#aiEndpointInput').value.trim() || 'https://api.openai.com/v1/chat/completions'
      };
      saveSettingsToStorage();
      if (state.settings.apiKey) { $('#useAiToggle').checked = true; updateEngineUI(); }
      closeModal('settingsModal');
      toast(t('toastSavedSettings'), 'success');
    });
    $('#clearApiKeyBtn').addEventListener('click', () => {
      $('#aiApiKeyInput').value = ''; state.settings.apiKey = '';
      saveSettingsToStorage(); $('#useAiToggle').checked = false; updateEngineUI();
      toast(t('toastClearedKey'));
    });

    $('#openHistoryBtn').addEventListener('click', () => { renderHistoryModal(); openModal('historyModal'); });
    $('#clearAllHistoryBtn').addEventListener('click', () => {
      state.history = [];
      try { localStorage.removeItem(STORAGE_KEYS.history); } catch (_) {}
      $('#historyCount').textContent = '0'; renderHistoryModal(); toast(t('toastClearedHistory'));
    });

    $$('[data-close]').forEach((btn) => btn.addEventListener('click', () => closeModal(btn.dataset.close)));
    $$('.modal-backdrop').forEach((bd) => bd.addEventListener('click', (e) => { if (e.target === bd) bd.classList.remove('open'); }));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $$('.modal-backdrop.open').forEach((m) => m.classList.remove('open')); });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
