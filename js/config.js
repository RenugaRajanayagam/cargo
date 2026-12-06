// ===== EDIT ME: all company info is here. PLACEHOLDER = not real data. =====
const SITE = {
  name: 'SQ International Cargo (Pvt) Limited',
  logo: 'images/logo.png.jpeg',                   // put your logo at images/logo.png.jpeg
  tagline: 'Building Connections. Delivering Trust.',
  address: 'Kinniya Main Road, Trincomalee, Sri Lanka',
  phone: '075 188 0825',
  email: 'sqinternationalcargo@gmail.com',
  hours: 'Mon – Fri: 8:00 – 18:00 · Sat: 9:00 – 13:00', // PLACEHOLDER
  whatsappNumber: '94751880825', // 075 188 0825 in international format
  whatsappMessage: 'Hello! I would like to enquire about your cargo & logistics services.',
  formEndpoint: '',   // paste Formspree / Getform / API URL to make the form work
  mapEmbedUrl: '',    // paste Google Maps embed src URL
};
const u = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=70`;
const IMAGES = { // placeholders, replace with your own photos
  hero: u('photo-1494412574643-ff11b0a5c1c3'), about: u('photo-1553413077-190dd305871c'),
  air: u('photo-1436491865332-7a61a109cc05'), sea: u('photo-1494412574643-ff11b0a5c1c3'),
  land: u('photo-1601584115197-04ecc0da31d7'), trade: u('photo-1578575437130-527eed3abbec'),
  warehouse: u('photo-1586528116311-ad8dd3c8310d'), customs: u('photo-1450101499163-c8848c66ca85'),
};
const SERVICES = [
  { title: 'Air Freight', icon: 'plane', img: 'air', text: 'Fast, reliable air cargo for time-critical shipments worldwide.' },
  { title: 'Sea Freight', icon: 'ship', img: 'sea', text: 'FCL and LCL ocean freight with competitive rates and clear schedules.' },
  { title: 'Land Transportation', icon: 'truck', img: 'land', text: 'Door-to-door trucking and last-mile delivery you can track.' },
  { title: 'Import & Export', icon: 'globe-2', img: 'trade', text: 'End-to-end trade support so your goods cross borders smoothly.' },
  { title: 'Warehousing', icon: 'warehouse', img: 'warehouse', text: 'Secure storage, inventory handling and distribution.' },
  { title: 'Customs Clearance', icon: 'file-check', img: 'customs', text: 'Expert documentation and clearance to avoid costly delays.' },
];
const STATS = [ // PLACEHOLDER values
  { value: '15+', label: 'Years of Experience' }, { value: '25,000+', label: 'Shipments Handled' }, { value: '60+', label: 'Destinations Served' },
];