const messages = {
  vi: {
    'motion.pause': 'Dừng chuyển động',
    'motion.play': 'Bật chuyển động',
    'shop.brandName': 'Sen3D',
    'shop.socialFacebook': 'Facebook',
    'shop.socialTikTok': 'TikTok',
    'shop.socialYouTube': 'YouTube',
    'shop.navLink': 'Xem trước 3D',
    'a11y.skip': 'Bỏ qua menu',
    'shop.pageTitle': 'Xem trước file 3D | Sen3D',
    'shop.pageDescription': 'Mở và xem trước mô hình 3D ngay trên trình duyệt. Hỗ trợ STL, OBJ, 3MF và GLB.',
    'shop.ogDescription': 'Xem và xoay mô hình STL, OBJ, 3MF hoặc GLB ngay trên trình duyệt.',
    'preview.skip': 'Bỏ qua điều hướng',
    'preview.title': 'Xem trước mô hình 3D',
    'preview.intro': 'Mở STL, OBJ, 3MF hoặc GLB để xoay và kiểm tra mô hình ngay trên trình duyệt.',
    'preview.fileGuide': 'Hướng dẫn chuẩn bị file',
    'preview.panelLabel': 'Trình xem mô hình 3D',
    'preview.chooseFile': 'Chọn tệp 3D',
    'preview.chooseFileLabel': 'Chọn file STL, OBJ, 3MF hoặc GLB',
    'preview.formats': 'Định dạng: STL, OBJ, 3MF, GLB',
    'preview.gridOn': 'Ẩn lưới',
    'preview.gridOff': 'Hiện lưới',
    'preview.reset': 'Đặt lại góc nhìn',
    'preview.canvasLabel': 'Bản xem trước mô hình 3D',
    'preview.canvasFallback': 'Trình duyệt này không hỗ trợ khung xem 3D.',
    'preview.emptyTitle': 'Chưa có mô hình',
    'preview.emptyBody': 'Chọn tệp hoặc kéo thả file 3D vào đây để bắt đầu xem.',
    'preview.loading': 'Đang nạp trình xem 3D…',
    'preview.localServerRequired': 'Trang đang được mở trực tiếp bằng file://. Hãy chạy qua máy chủ web cục bộ (ví dụ VS Code Live Server) rồi tải lại.',
    'preview.instructions': 'Kéo để xoay mô hình. Cuộn để phóng to hoặc thu nhỏ.',
    'preview.detailsTitle': 'Thông tin mô hình',
    'preview.fileName': 'Tên tệp',
    'preview.noFile': 'Chưa chọn tệp',
    'preview.fileType': 'Định dạng',
    'preview.dimensions': 'Kích thước mô hình',
    'preview.fileSize': 'Dung lượng tệp',
    'preview.unitsNote': 'Kích thước được đọc từ dữ liệu mô hình; hãy xác nhận đơn vị trong phần mềm cắt lớp trước khi gửi in.',
    'preview.privacy': 'Mô hình được xử lý trên thiết bị của bạn, không tải lên máy chủ. Cần kết nối internet để nạp bộ dựng 3D.',
    'preview.loadingFile': 'Đang đọc mô hình…',
    'preview.loaded': 'Đã mở mô hình. Kéo để xoay, cuộn để phóng to.',
    'preview.invalidType': 'Định dạng chưa được hỗ trợ. Hãy chọn file STL, OBJ, 3MF hoặc GLB.',
    'preview.readError': 'Không đọc được mô hình. Hãy kiểm tra file hoặc thử xuất lại từ phần mềm 3D.',
    'preview.loadError': 'Không tải được bộ dựng 3D. Kiểm tra kết nối internet rồi tải lại trang.',
    'preview.retry': 'Thử nạp lại',
    'preview.fileSizeError': 'Không thể đọc dung lượng file.',
    'shop.homeTitle': 'Phụ kiện in 3D',
    'shop.homeIntro': 'Sợi nhựa, linh kiện và dụng cụ hỗ trợ cho người tự in tại nhà và sinh viên.',
    'shop.homeCta': 'Xem phụ kiện',
    'shop.heroTitle': 'Phụ kiện in 3D tại TP.HCM',
    'shop.heroLead': 'Phụ kiện thiết yếu cho người tự in tại nhà và sinh viên.',
    'shop.heroCta': 'Hỏi hàng qua Zalo',
    'shop.filtersLabel': 'Lọc sản phẩm theo danh mục',
    'shop.filterAll': 'Tất cả',
    'shop.filterFilament': 'Sợi nhựa',
    'shop.filterNozzle': 'Đầu phun & linh kiện',
    'shop.filterBed': 'Bàn in',
    'shop.filterTools': 'Dụng cụ hoàn thiện',
    'shop.filterStorage': 'Bảo quản sợi',
    'shop.searchLabel': 'Tìm theo tên sản phẩm',
    'shop.productsLabel': 'Danh sách phụ kiện',
    'shop.imagePlaceholder': 'Ảnh sản phẩm thật – chờ chụp',
    'shop.img.pla': 'Cuộn sợi nhựa PLA màu xanh',
    'shop.img.petg': 'Cuộn sợi nhựa PETG trong mờ',
    'shop.img.tpu': 'Cuộn sợi nhựa TPU màu đen',
    'shop.img.brassNozzle': 'Đầu phun máy in 3D bằng đồng thau',
    'shop.img.nozzleSet': 'Bộ đầu phun máy in 3D nhiều kích cỡ',
    'shop.img.adhesive': 'Keo dán dùng trên bàn in 3D',
    'shop.img.scraper': 'Dao cạo dùng để gỡ mẫu khỏi bàn in 3D',
    'shop.img.deburring': 'Bộ dụng cụ dao gọt ba-via cho sản phẩm in 3D',
    'shop.img.desiccant': 'Hình minh họa túi hút ẩm và túi zip giữ khô cuộn sợi',
    'shop.img.dryer': 'Hình minh họa hộp sấy giữ khô sợi',
    'shop.img.sandpaper': 'Hình minh họa giấy nhám nhiều độ hạt',
    'shop.img.pei': 'Hình minh họa tấm in PEI từ tính',
    'shop.categoryFilament': 'Sợi nhựa',
    'shop.categoryNozzle': 'Đầu phun & linh kiện',
    'shop.categoryBed': 'Bàn in',
    'shop.categoryTools': 'Dụng cụ hoàn thiện',
    'shop.categoryStorage': 'Bảo quản sợi',
    'shop.product.plaName': 'Sợi PLA 1.75 mm, cuộn 1 kg',
    'shop.product.plaDescription': 'Sợi nhựa phổ biến cho mô hình, đồ án và mẫu trưng bày.',
    'shop.product.petgName': 'Sợi PETG 1.75 mm',
    'shop.product.petgDescription': 'Vật liệu dẻo dai, phù hợp với chi tiết cần độ bền sử dụng.',
    'shop.product.tpuName': 'Sợi TPU 1.75 mm',
    'shop.product.tpuDescription': 'Sợi đàn hồi dùng cho các chi tiết mềm và linh hoạt.',
    'shop.product.brassNozzleName': 'Đầu phun đồng thau 0.4 mm',
    'shop.product.brassNozzleDescription': 'Đầu phun cỡ phổ biến cho các bản in thông dụng.',
    'shop.product.nozzleSetName': 'Bộ đầu phun nhiều cỡ',
    'shop.product.nozzleSetDescription': 'Các cỡ đầu phun để lựa chọn theo độ chi tiết và tốc độ in.',
    'shop.product.peiName': 'Tấm in PEI từ tính',
    'shop.product.peiDescription': 'Bề mặt bàn in tháo rời, hỗ trợ lấy mẫu sau khi nguội.',
    'shop.product.adhesiveName': 'Keo dán bàn in',
    'shop.product.adhesiveDescription': 'Lớp hỗ trợ bám dính cho một số bề mặt bàn in.',
    'shop.product.scraperName': 'Dao cạo bàn in',
    'shop.product.scraperDescription': 'Dụng cụ hỗ trợ gỡ mẫu in khỏi bề mặt bàn.',
    'shop.product.deburringName': 'Bộ dao gọt ba-via',
    'shop.product.deburringDescription': 'Làm sạch ba-via và chi tiết thừa sau khi in.',
    'shop.product.sandpaperName': 'Giấy nhám nhiều độ hạt',
    'shop.product.sandpaperDescription': 'Làm mịn bề mặt mẫu in sau khi hoàn thiện thô.',
    'shop.product.dryerName': 'Hộp sấy và giữ khô sợi',
    'shop.product.dryerDescription': 'Hỗ trợ giảm độ ẩm cho sợi nhựa trong quá trình bảo quản.',
    'shop.product.desiccantName': 'Túi hút ẩm',
    'shop.product.desiccantDescription': 'Đặt trong hộp kín để hỗ trợ giữ sợi nhựa khô.',
    'shop.priceLabel': 'Giá:',
    'shop.stockLabel': 'Tình trạng:',
    'shop.orderCta': 'Đặt qua Zalo',
    'shop.purchaseTitle': 'Cách mua',
    'shop.stepChoose': 'Chọn món',
    'shop.stepChooseBody': 'Chọn phụ kiện phù hợp với máy và nhu cầu sử dụng.',
    'shop.stepMessage': 'Nhắn Zalo tên sản phẩm và số lượng',
    'shop.stepMessageBody': 'Sen3D xác nhận thông tin đơn hàng qua trao đổi.',
    'shop.stepReceive': 'Nhận hàng',
    'shop.deliveryLabel': 'Hình thức giao/nhận và phí ship:',
    'shop.paymentLabel': 'Thanh toán:',
    'shop.returnsLabel': 'Đổi trả:',
    'shop.suggestionTitle': 'Không tự in?',
    'shop.suggestionBody': 'Gửi file cho Sen3D in giúp.',
    'shop.suggestionCta': 'Liên hệ Sen3D',
    'shop.todoPrice': '[CẦN ĐIỀN: giá]',
    'shop.todoStock': '[CẦN ĐIỀN: còn hàng?]',
    'shop.todoZalo': '[CẦN ĐIỀN: link Zalo]',
    'shop.todoDelivery': '[CẦN ĐIỀN: hình thức giao/nhận, phí ship]',
    'shop.todoPayment': '[CẦN ĐIỀN: hình thức thanh toán]',
    'shop.todoReturns': '[CẦN ĐIỀN: chính sách đổi trả]'
  },
  en: {
    'motion.pause': 'Pause motion',
    'motion.play': 'Play motion',
    'page.title': '3D Printing in Ho Chi Minh City | Sen3D',
    'page.description': 'Sen3D offers FDM printing for student models and prototypes in Ho Chi Minh City. Send a file for advice and a quote.',
    'page.ogDescription': 'File-based 3D printing for student models, mechanical parts, and prototypes in Ho Chi Minh City.',
    'brand.home': 'Sen3D, back to top',
    'theme.group': 'Choose a theme',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.system': 'System',
    'language.group': 'Choose a language',
    'language.vietnamese': 'Vietnamese',
    'language.english': 'English',
    'menu.toggle': 'Menu',
    'a11y.skip': 'Skip to content',
    'nav.services': 'Services',
    'nav.students': 'Students',
    'nav.materials': 'Materials',
    'nav.process': 'Process',
    'nav.prep': 'File guide',
    'shop.navLink': '3D preview',
    'a11y.skip': 'Skip to content',
    'nav.contact': 'Contact',
    'cta.quote': 'Request a quote',
    'cta.zalo': 'Message on Zalo',
    'hero.location': '3D printing workshop in Ho Chi Minh City',
    'hero.title': '3D printing for projects and prototypes',
    'hero.lead': 'Send a file, choose a material, and get a quote from our Ho Chi Minh City workshop.',
    'hero.caption': 'Reference image; this is not a Sen3D product.',
    'services.title': '3D printing services',
    'services.intro': 'File-based FDM printing for student projects, architecture models, dioramas, and mechanical parts.',
    'services.fileTitle': '3D printing from your file',
    'services.fileBody': 'FDM printing from your file, using an enclosed printer suited to a range of materials.',
    'services.modelTitle': 'Project models',
    'services.modelBody': 'Architecture models, dioramas, mechanical parts, and graduation projects.',
    'services.fileHelpTitle': 'File preparation and editing',
    'services.fileHelpBody': 'We can help check and prepare files before printing.',
    'services.fileHelpCost': 'Support scope and cost:',
    'services.resin': 'Resin printing is currently handled through a partner workshop.',
    'students.title': 'Bring your project into the real world',
    'students.software': 'Export files from SketchUp, Revit, Rhino, SolidWorks, or Fusion 360. Check units and dimensions before sending.',
    'students.deadline': 'Close to your deadline? Send the file early. Print time depends on the model’s size and design.',
    'students.tipTitle': 'A useful tip',
    'students.tipBody': 'Large models can be split into parts for easier printing and assembly. Include your required date when you enquire.',
    'materials.title': 'FDM materials',
    'materials.intro': 'Choose a material based on stiffness, flexibility, and how the model will be used.',
    'materials.name': 'Material',
    'materials.features': 'General properties',
    'materials.use': 'Common uses',
    'materials.plaFeatures': 'Easy to print and rigid; less heat-resistant than some other materials.',
    'materials.plaUse': 'Models, student projects, and display pieces.',
    'materials.petgFeatures': 'Tougher than PLA and moisture-resistant; may string during printing.',
    'materials.petgUse': 'Parts that need durability for everyday use.',
    'materials.tpuFeatures': 'Soft and flexible; requires a suitable design.',
    'materials.tpuUse': 'Flexible parts, cushions, or soft covers.',
    'materials.absFeatures': 'More durable and heat-resistant than PLA; printing conditions need control.',
    'materials.absUse': 'Functional parts and engineering prototypes.',
    'materials.resin': 'Resin printing: handled through a partner workshop.',
    'pricing.title': 'Quotes based on your file',
    'pricing.body': 'Cost depends on material weight (grams), print time, and material. Send the file, dimensions, quantity, and required date for a quote.',
    'pricing.deposit': 'A 50% deposit is required to confirm an order.',
    'process.title': 'How it works',
    'process.intro': 'Agree on the requirements before printing, from file review through pickup or delivery.',
    'process.send': 'Send your file',
    'process.sendBody': 'Attach the model and describe what you need.',
    'process.quote': 'Get a quote',
    'process.responseTime': 'Quote response time:',
    'process.print': 'Pay 50% and print',
    'process.printBody': 'Confirm the material, quantity, and requirements before printing.',
    'process.delivery': 'Receive your order',
    'process.deliveryMethod': 'Pickup or delivery:',
    'work.title': 'Models Sen3D can print',
    'work.architecture': 'Architecture models',
    'work.diorama': 'Dioramas',
    'work.mechanical': 'Mechanical parts',
    'prep.title': 'Prepare your 3D file',
    'prep.intro': 'Send a supported file format with its units, dimensions, and quantity.',
    'prep.format': 'File formats',
    'prep.formatBody': 'STL, 3MF, STEP, OBJ. Export from SketchUp, Revit, Rhino, SolidWorks, or Fusion 360.',
    'prep.units': 'Units and dimensions',
    'prep.wall': 'Use millimetres where possible. Minimum wall thickness:',
    'prep.large': 'Large models',
    'prep.volume': 'Maximum single-print size:',
    'prep.split': 'Large models may be split into parts.',
    'faq.title': 'Frequently asked questions',
    'faq.intro': 'A few things to know before sending your model.',
    'faq.priceQuestion': 'How is the printing cost calculated?',
    'faq.priceAnswer': 'Price depends on material weight, print time, and material. Send your file for a quote.',
    'faq.noFileQuestion': 'What if I do not have a 3D file?',
    'faq.noFileAnswer': 'Sen3D may be able to prepare or edit a file; scope and cost should be agreed in advance.',
    'faq.resinQuestion': 'Do you offer resin printing?',
    'faq.resinAnswer': 'Resin printing is handled through a partner workshop.',
    'faq.formatsQuestion': 'Which file formats can I send?',
    'faq.formatsAnswer': 'STL, 3MF, STEP, and OBJ.',
    'faq.invoiceQuestion': 'Can you issue an invoice?',
    'faq.visitQuestion': 'Can I visit the workshop?',
    'faq.visitAnswer': 'The workshop is at a private residence in Ho Chi Minh City. Please book ahead. Address:',
    'contact.title': 'Send a file for a quote',
    'contact.intro': 'Tell Sen3D what you need, the material, quantity, and required date.',
    'form.name': 'Name',
    'form.phone': 'Phone or Zalo',
    'form.email': 'Email (optional)',
    'form.organization': 'School or company (optional)',
    'form.description': 'Describe your request',
    'form.required': 'Required',
    'form.material': 'Preferred material',
    'form.materialUnknown': 'Not sure yet',
    'form.resin': 'Resin (partner workshop)',
    'form.quantity': 'Quantity',
    'form.deadline': 'Required by',
    'form.file': '3D model file',
    'form.maxFileSize': 'Maximum file size:',
    'form.consentOrders': 'I agree to the',
    'form.orderPolicy': 'order policy',
    'form.consentPrivacy': 'I consent to processing my personal data so Sen3D can contact me with a quote.',
    'form.submit': 'Send request',
    'form.notConnected': 'This form is not connected yet. Please send your file via Zalo',
    'contact.workshop': 'Workshop details',
    'contact.address': 'Address:',
    'contact.phone': 'Phone:',
    'contact.email': 'Email:',
    'contact.hours': 'Opening hours:',
    'contact.appointment': 'The workshop is at a private residence; please book ahead.',
    'contact.map': 'Sen3D map',
    'contact.zalo': 'Zalo:',
    'contact.facebook': 'Facebook:',
    'contact.tiktok': 'TikTok:',
    'contact.youtube': 'YouTube:',
    'policy.title': 'Order policy',
    'policy.body': 'Sen3D does not accept orders to print weapons or weapon components, or models that infringe copyright or trademarks.',
    'footer.businessId': 'Business registration number:',
    'footer.privacy': 'Privacy policy',
    'footer.terms': 'Terms',
    'footer.copyright': '© Sen3D, Ho Chi Minh City',
    'footer.photoCredit': 'Reference photo:',
    'todo.fileHelpCost': '[TO FILL: file support scope and editing cost]',
    'todo.rush': '[TO FILL: whether rush orders are accepted]',
    'todo.responseTime': '[TO FILL: quote response time]',
    'todo.delivery': '[TO FILL: pickup or delivery options]',
    'todo.wall': '[TO FILL: printer-specific minimum wall thickness]',
    'todo.volume': '[TO FILL: printer build volume]',
    'todo.invoice': '[TO FILL: invoice policy]',
    'todo.address': '[TO FILL: workshop address matching Google Maps]',
    'todo.maxFileSize': '[TO FILL: maximum upload size]',
    'todo.zalo': '[TO FILL: Zalo link]',
    'todo.phone': '[TO FILL: phone number]',
    'todo.email': '[TO FILL: email address]',
    'todo.hours': '[TO FILL: opening hours]',
    'todo.map': '[TO FILL: map location]',
    'todo.company': '[TO FILL: registered company name]',
    'todo.businessId': '[TO FILL: business registration number]',
    'shop.pageTitle': '3D file preview | Sen3D',
    'shop.pageDescription': 'Open and preview a 3D model in your browser. Supports STL, OBJ, 3MF, and GLB.',
    'shop.ogDescription': 'View and rotate STL, OBJ, 3MF, or GLB models in your browser.',
    'preview.skip': 'Skip navigation',
    'preview.title': 'Preview a 3D model',
    'preview.intro': 'Open an STL, OBJ, 3MF, or GLB file to inspect and rotate your model in the browser.',
    'preview.fileGuide': '3D file guide',
    'preview.panelLabel': '3D model viewer',
    'preview.chooseFile': 'Choose a 3D file',
    'preview.chooseFileLabel': 'Choose an STL, OBJ, 3MF, or GLB file',
    'preview.formats': 'Formats: STL, OBJ, 3MF, GLB',
    'preview.gridOn': 'Hide grid',
    'preview.gridOff': 'Show grid',
    'preview.reset': 'Reset view',
    'preview.canvasLabel': '3D model preview',
    'preview.canvasFallback': 'This browser does not support the 3D viewing area.',
    'preview.emptyTitle': 'No model loaded',
    'preview.emptyBody': 'Choose a file or drop a 3D model here to start previewing.',
    'preview.loading': 'Loading the 3D viewer…',
    'preview.localServerRequired': 'This page is opened directly as a file. Run it through a local web server (such as VS Code Live Server), then reload.',
    'preview.instructions': 'Drag to rotate. Scroll to zoom in or out.',
    'preview.detailsTitle': 'Model details',
    'preview.fileName': 'File name',
    'preview.noFile': 'No file selected',
    'preview.fileType': 'Format',
    'preview.dimensions': 'Model dimensions',
    'preview.fileSize': 'File size',
    'preview.unitsNote': 'Dimensions are read from the model data; confirm the units in your slicer before requesting a print.',
    'preview.privacy': 'Your model is processed on your device and is not uploaded. An internet connection is needed to load the 3D viewer.',
    'preview.loadingFile': 'Reading model…',
    'preview.loaded': 'Model opened. Drag to rotate and scroll to zoom.',
    'preview.invalidType': 'Unsupported format. Choose an STL, OBJ, 3MF, or GLB file.',
    'preview.readError': 'Could not read the model. Check the file or export it again from your 3D software.',
    'preview.loadError': 'Could not load the 3D viewer. Check your internet connection and reload the page.',
    'preview.retry': 'Try loading again',
    'preview.fileSizeError': 'Could not read the file size.',
    'shop.homeTitle': '3D printing accessories',
    'shop.homeIntro': 'Filament, parts, and useful tools for home makers and students.',
    'shop.homeCta': 'Browse accessories',
    'shop.heroTitle': '3D printing accessories in Ho Chi Minh City',
    'shop.heroLead': 'Useful supplies for home 3D printing and student projects.',
    'shop.heroCta': 'Ask about availability on Zalo',
    'shop.filtersLabel': 'Filter products by category',
    'shop.filterAll': 'All',
    'shop.filterFilament': 'Filament',
    'shop.filterNozzle': 'Nozzles & parts',
    'shop.filterBed': 'Print beds',
    'shop.filterTools': 'Finishing tools',
    'shop.filterStorage': 'Filament storage',
    'shop.searchLabel': 'Search by product name',
    'shop.productsLabel': 'Accessories',
    'shop.imagePlaceholder': 'Product photo pending',
    'shop.img.pla': 'Blue PLA filament spool',
    'shop.img.petg': 'Translucent PETG filament spool',
    'shop.img.tpu': 'Black TPU filament spool',
    'shop.img.brassNozzle': 'Brass nozzle for a 3D printer',
    'shop.img.nozzleSet': 'Set of 3D printer nozzles in several sizes',
    'shop.img.adhesive': 'Adhesive for a 3D printer build plate',
    'shop.img.scraper': 'Scraper for removing a print from a 3D build plate',
    'shop.img.deburring': 'Deburring tool set for 3D printed parts',
    'shop.img.desiccant': 'Illustration of desiccant packets and a sealed filament bag',
    'shop.img.dryer': 'Illustration of a filament dryer box',
    'shop.img.sandpaper': 'Illustration of sandpaper in several grits',
    'shop.img.pei': 'Illustration of a magnetic PEI build plate',
    'shop.categoryFilament': 'Filament',
    'shop.categoryNozzle': 'Nozzles & parts',
    'shop.categoryBed': 'Print beds',
    'shop.categoryTools': 'Finishing tools',
    'shop.categoryStorage': 'Filament storage',
    'shop.product.plaName': 'PLA filament, 1.75 mm, 1 kg spool',
    'shop.product.plaDescription': 'A common filament for models, student projects, and display pieces.',
    'shop.product.petgName': 'PETG filament, 1.75 mm',
    'shop.product.petgDescription': 'A durable material for parts intended for everyday use.',
    'shop.product.tpuName': 'TPU filament, 1.75 mm',
    'shop.product.tpuDescription': 'Flexible filament for soft and bendable parts.',
    'shop.product.brassNozzleName': 'Brass nozzle, 0.4 mm',
    'shop.product.brassNozzleDescription': 'A common nozzle size for general-purpose prints.',
    'shop.product.nozzleSetName': 'Multi-size nozzle set',
    'shop.product.nozzleSetDescription': 'Nozzle sizes to suit different detail and print-speed needs.',
    'shop.product.peiName': 'Magnetic PEI build plate',
    'shop.product.peiDescription': 'A removable build surface that can help release prints after cooling.',
    'shop.product.adhesiveName': 'Build plate adhesive',
    'shop.product.adhesiveDescription': 'An adhesion aid for some build plate surfaces.',
    'shop.product.scraperName': 'Build plate scraper',
    'shop.product.scraperDescription': 'A tool for lifting prints from the build surface.',
    'shop.product.deburringName': 'Deburring tool set',
    'shop.product.deburringDescription': 'For trimming burrs and excess material after printing.',
    'shop.product.sandpaperName': 'Assorted-grit sandpaper',
    'shop.product.sandpaperDescription': 'For smoothing a print after rough finishing.',
    'shop.product.dryerName': 'Filament drying and storage box',
    'shop.product.dryerDescription': 'Helps reduce moisture in filament during storage.',
    'shop.product.desiccantName': 'Desiccant packets',
    'shop.product.desiccantDescription': 'Place in a sealed container to help keep filament dry.',
    'shop.priceLabel': 'Price:',
    'shop.stockLabel': 'Availability:',
    'shop.orderCta': 'Order on Zalo',
    'shop.purchaseTitle': 'How to order',
    'shop.stepChoose': 'Choose an item',
    'shop.stepChooseBody': 'Select an accessory that suits your printer and needs.',
    'shop.stepMessage': 'Message the product name and quantity on Zalo',
    'shop.stepMessageBody': 'Confirm the order details with Sen3D by message.',
    'shop.stepReceive': 'Receive your order',
    'shop.deliveryLabel': 'Delivery or pickup and shipping fee:',
    'shop.paymentLabel': 'Payment:',
    'shop.returnsLabel': 'Returns:',
    'shop.suggestionTitle': 'Not printing it yourself?',
    'shop.suggestionBody': 'Send your file to Sen3D for 3D printing.',
    'shop.suggestionCta': 'Contact Sen3D',
    'shop.socialFacebook': 'Facebook',
    'shop.socialTikTok': 'TikTok',
    'shop.socialYouTube': 'YouTube',
    'shop.brandName': 'Sen3D',
    'shop.todoPrice': '[TO FILL: price]',
    'shop.todoStock': '[TO FILL: availability]',
    'shop.todoZalo': '[TO FILL: Zalo link]',
    'shop.todoDelivery': '[TO FILL: pickup or delivery method and shipping fee]',
    'shop.todoPayment': '[TO FILL: payment methods]',
    'shop.todoReturns': '[TO FILL: return policy]'
  }
};

const root = document.documentElement;
root.classList.add('js-mini');
const miniModels = document.querySelectorAll('.mini-model');
if ('IntersectionObserver' in window) {
  const miniModelObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  });
  miniModels.forEach((model) => miniModelObserver.observe(model));
} else {
  miniModels.forEach((model) => model.classList.add('is-in'));
}
const backdropHero = document.querySelector('body.has-backdrop .hero');
if (backdropHero) {
  let backdropFrame = 0;
  const updateBackdropFade = () => {
    backdropFrame = 0;
    const distance = Math.max(1, backdropHero.offsetHeight * 0.6);
    root.style.setProperty('--backdrop-fade', String(Math.max(0, Math.min(1, window.scrollY / distance))));
  };
  window.addEventListener('scroll', () => {
    if (!backdropFrame) backdropFrame = window.requestAnimationFrame(updateBackdropFade);
  }, { passive: true });
  window.addEventListener('resize', updateBackdropFade, { passive: true });
  updateBackdropFade();
}
const translatedText = [...document.querySelectorAll('[data-i18n]')];
const originalText = new Map(translatedText.map((element) => [element, element.textContent]));
const translatedContent = [...document.querySelectorAll('[data-i18n-content]')];
const originalContent = new Map(translatedContent.map((element) => [element, element.getAttribute('content')]));
const translatedAlt = [...document.querySelectorAll('[data-i18n-alt]')];
const originalAlt = new Map(translatedAlt.map((element) => [element, element.getAttribute('alt')]));
const translatedLabels = [...document.querySelectorAll('[data-i18n-aria-label]')];
const originalLabels = new Map(translatedLabels.map((element) => [element, element.getAttribute('aria-label')]));

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn(`Sen3D could not save the ${key} preference.`, error);
  }
}

function applyLanguage(language) {
  const selectedLanguage = language === 'en' ? 'en' : 'vi';
  const translations = messages[selectedLanguage];
  root.lang = selectedLanguage;
  root.dataset.language = selectedLanguage;

  translatedText.forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[key] ?? originalText.get(element);
  });
  translatedContent.forEach((element) => {
    const key = element.dataset.i18nContent;
    element.setAttribute('content', translations[key] ?? originalContent.get(element));
  });
  translatedAlt.forEach((element) => {
    const key = element.dataset.i18nAlt;
    element.setAttribute('alt', translations[key] ?? originalAlt.get(element));
  });
  translatedLabels.forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    element.setAttribute('aria-label', translations[key] ?? originalLabels.get(element));
  });
  document.querySelectorAll('[data-language-choice]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.languageChoice === selectedLanguage));
  });
  document.dispatchEvent(new Event('sen3d:languagechange'));
}

applyLanguage(root.dataset.language);

const previewStatus = document.querySelector('[data-viewer-status]');
if (previewStatus && window.location.protocol === 'file:') {
  previewStatus.dataset.i18n = 'preview.localServerRequired';
  previewStatus.dataset.state = 'error';
  previewStatus.textContent = messages[root.lang]['preview.localServerRequired'];
}

document.querySelectorAll('[data-language-choice]').forEach((button) => {
  button.addEventListener('click', () => {
    const language = button.dataset.languageChoice;
    applyLanguage(language);
    savePreference('sen3d-language', language);
  });
});

document.querySelectorAll('[data-theme-choice]').forEach((button) => {
  button.setAttribute('aria-pressed', String(button.dataset.themeChoice === root.dataset.theme));
  button.addEventListener('click', () => {
    const theme = button.dataset.themeChoice;
    root.dataset.theme = theme;
    document.querySelectorAll('[data-theme-choice]').forEach((option) => {
      option.setAttribute('aria-pressed', String(option === button));
    });
    savePreference('sen3d-theme', theme);
  });
});

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}


const sectionLinks = [...document.querySelectorAll('.site-nav a[href^="#"]:not(.button)')].filter((link) => document.querySelector(link.getAttribute('href')));
if (sectionLinks.length && 'IntersectionObserver' in window) {
  const inView = new Set();
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) inView.add(entry.target.id);
      else inView.delete(entry.target.id);
    });
    const id = [...inView].at(-1);
    sectionLinks.forEach((link) => {
      if (id && link.getAttribute('href') === `#${id}`) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });
  sectionLinks.forEach((link) => sectionObserver.observe(document.querySelector(link.getAttribute('href'))));
}

document.querySelectorAll('[data-todo]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const message = root.lang === 'en' && link.dataset.todoEn ? link.dataset.todoEn : link.dataset.todo;
    alert(message);
  });
});

const form = document.querySelector('#quote-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const formMessage = document.querySelector('#form-message');
    if (!formMessage) return;
    formMessage.textContent = root.lang === 'en'
      ? 'The form is not connected yet. Please send your file via Zalo [TO FILL: Zalo link].'
      : 'Biểu mẫu chưa được kết nối. Vui lòng gửi file qua Zalo [CẦN ĐIỀN: link Zalo].';
  });
}
