// All words, people, films and links for liquidproduction.in live in this file.
// Placeholders are in square brackets, e.g. [Full address].
// Images under CO are hosted on liquidproduction.co (reuse approved by LiQuid). Copy them here before launch.

const CO = 'https://liquidproduction.co/wp-content/uploads/'
export const YT_CHANNEL = 'https://www.youtube.com/@liquidproduction5413/videos'

export const contact = {
  phone: '+91 80975 19429',
  whatsapp: '918097519429',
  offices: [
    { city: 'Mumbai', country: 'India', address: 'Unit 804, 4RQM+544, Link Rd, Veera Desai Industrial Estate, Andheri West, Mumbai, Maharashtra 400053, India', home: true },
    { city: 'Jakarta', country: 'Indonesia', address: 'Jl. Bungur No.12A, RT.3/RW.4, Bangka, Kec. Mampang Prpt., Jakarta Selatan 12730' },
    { city: 'Bangkok', country: 'Thailand', address: '1417 Town In Town Village, Soi Ladprao 94 (Panjamit), Phlabphla, Wang Thonglang, Bangkok 10310' },
    { city: 'Singapore', country: 'Singapore', address: '10 Anson Road, #14-06, International Plaza, Singapore 079903' },
  ],
  socials: [
    { label: 'YouTube', href: YT_CHANNEL },
    { label: 'Instagram', href: 'https://www.instagram.com/liquid.production/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/liquid-production-548333362/' },
  ],
}

export const menu = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Works', href: '#works' },
  { label: 'Directors', href: '#directors' },
  { label: 'Partner', href: '#partner' },
  { label: 'Contact', href: '#contact' },
]

export const showreel = { type: 'yt', id: 'P513mWQGc-U', title: 'LiQuid Showreel', credit: 'LiQuid Production' }

export const about = {
  short: 'Be like water. We take on every project with fluid creativity, shaping each idea into a visual story that moves people.',
  long: [
    'LiQuid Production takes its cue from Bruce Lee: “Be like water, my friend.” We adapt to every idea and every brief, and shape it into a strong visual story.',
    'We handle every stage, from concept and script to filming and post production, with precision and care. Our teams in Jakarta, Bangkok and Singapore have made films for brands across Southeast Asia.',
    'LiQuid Production India brings that same way of working to India, from our base at Project Q Studio in Andheri West, Mumbai. One team for TVCs, films, documentaries, AI films and shoots across the region.',
  ],
}

export const services = [
  { id: 'tvcs', title: 'TVCs', tag: 'TV, OTT and digital', text: 'Commercials that earn their airtime, from script and casting to the final grade.' },
  { id: 'films', title: 'Films', tag: 'Brand and short films', text: 'Longer stories for brands and platforms, made with a cinematic eye.' },
  { id: 'documentaries', title: 'Documentaries', tag: 'Real stories', text: 'Honest, character led films about people, places and brands.' },
  { id: 'ai-films', title: 'AI Films', tag: 'Live action with AI', text: 'Shoot real talent, then build any world around them with AI and VFX.' },
  { id: 'corporate', title: 'Corporate Videos', tag: 'Leadership and culture', text: 'Leadership messages, culture films and event videos that people actually watch.' },
  { id: 'social', title: 'Social and Product Videos', tag: 'Reels, UGC and product', text: 'Fast, sharp content for Reels, Shorts and ecommerce, shot to sell.' },
  { id: 'post', title: 'Post Production', tag: 'Edit, grade, sound', text: 'Editing, colour and sound design, in house and on schedule.' },
  { id: 'vfx', title: 'VFX', tag: 'Compositing, CG, clean up', text: 'Invisible fixes to full CG worlds, composited to sit right in your film.' },
  { id: 'production-services', title: 'Production Services', tag: 'Crew, kit and permits', text: 'Crew, equipment, locations and permits for visiting productions.' },
  { id: 'sea', title: 'Southeast Asia Shoots', tag: 'Indonesia, Thailand, Singapore', text: 'Shoot across Southeast Asia with our own teams in Jakarta, Bangkok and Singapore.' },
]

export const locations = {
  title: 'LiQuid Locations',
  text: 'The right location makes all the difference. We scout, secure and set up locations across Indonesia, so your production flows without a hitch.',
  items: [
    { title: 'Beaches', text: "From Bali's shores to Lombok's hidden coves.", ph: 'Bali coastline' },
    { title: 'Jungles', text: "Sumatra's rainforests, Borneo's wilds and the green of Ubud.", ph: 'Ubud jungle' },
    { title: 'Cities', text: 'Jakarta streets, colonial Yogyakarta and the Surabaya skyline.', ph: 'Jakarta at night' },
    { title: 'Volcanoes', text: 'Mount Bromo, Kawah Ijen and the cliffs of Nusa Penida.', ph: 'Mount Bromo at sunrise' },
  ],
}

// Films that play in the pop-up player
export const films = [
  showreel,
  { type: 'yt', id: '8kc1Go2iCJA', title: 'LiQuid Production', credit: 'Film' },
  { type: 'yt', id: 'WpCiWJrt_FQ', title: 'LiQuid Production', credit: 'Film' },
  { type: 'yt', id: 'P0HdcygvvJA', title: 'LiQuid Production', credit: 'Film' },
  { type: 'yt', id: '_Xz7vNy5Ms4', title: 'Commercial', credit: 'TVC' },
  { type: 'yt', id: 'ot3HkpO6-4c', title: 'Commercial', credit: 'TVC' },
]

// Southeast Asia campaigns from liquidproduction.co (stills; open the YouTube channel)
const w = (title, path) => ({ title, img: CO + path })
export const campaigns = [
  w('Cathay Pacific Cargo', '2025/07/image-3-2.png'), w('Wardah', '2025/04/image-10-2.png'), w('Kiranti', '2025/04/image-11-2.png'),
  w('Prost Pilsener', '2025/04/image-12-2.png'), w('Tango Drink', '2025/04/image-13-1.png'), w('Saluto', '2025/04/image-14-1.png'),
  w('Ultima II', '2025/04/image-15-1.png'), w('JD.id', '2025/04/image-16-1.png'), w('Seruput', '2025/04/image-17-1.png'),
  w('Mandiri', '2025/04/image-18-1.png'), w('OVO x Alfamart', '2025/04/image-19-1.png'), w('Soyjoy', '2025/04/image-20-1.png'),
  w('Traveloka', '2025/04/image-21-1.png'), w('Erhair', '2025/04/image-22-1.png'), w('Wardah', '2025/04/image-23-1.png'),
  w('Sardines', '2025/04/image-24-1.png'), w('Reebok', '2025/04/image-25.png'), w('Skechers', '2025/04/image-26.png'),
]

// Directors. Each director's base city and the country tab they sit under.
const BASE = {"Mukti Krishan": ["Mumbai, India", "India"], "Nisrin Aziz": ["Mumbai, India", "India"], "Andy Iyer": ["India", "India"], "Guy Goossens": ["Belgium · shoots often in Thailand", "Europe"], "Parkpoom Bump": ["Thailand", "Thailand"], "Esham": ["Malaysia", "Malaysia"], "Daniel Skoglund": ["Stockholm, Sweden", "Europe"], "Jamie Muir": ["South coast, United Kingdom", "Europe"], "Aoe Worapol": ["Bangkok, Thailand", "Thailand"], "Bramsky": ["Yogyakarta, Indonesia", "Indonesia"], "Cru": ["Kuala Lumpur, Malaysia", "Malaysia"], "Eric Steinman": ["Los Angeles, USA", "USA"], "Kezia Alexandra": ["Bali, Indonesia", "Indonesia"], "Magellan Rubin": ["Los Angeles, USA", "USA"], "Michale Sewandono": ["Oslo and Amsterdam", "Europe"], "Pambayun": ["Jakarta, Indonesia", "Indonesia"], "Sam Koay": ["Kuala Lumpur, Malaysia", "Malaysia"], "Senry": ["Jakarta, Indonesia", "Indonesia"], "Shinly Fransisca": ["Jakarta, Indonesia", "Indonesia"], "Virgil Farragut": ["Madrid, Spain", "Europe"]}
const d = (name, known, bio, img, work, links) => ({ name, links, still: !!img && !img.startsWith('images/') && !img.includes('wixstatic'), country: BASE[name][0], region: BASE[name][1], known, bio, img: img ? (/^(images\/|https?:)/.test(img) ? img : CO + img) : null, work })
export const directors = [
  d('Mukti Krishan', 'Advertising, fiction and documentary', 'Award winning writer and director for Disney, Google, Meta and Red Bull. Her documentary Raqs-e-Inquilab was featured on MUBI, and her drama Waagh has travelled to over 25 international festivals.', 'images/team/mukti-1.jpg', ['Disney', 'Google', 'Meta', 'Red Bull']),
  d('Nisrin Aziz', 'Ideas for change, east meets west', 'Mumbai based writer, filmmaker and environmentalist. One half of OxyMoronic with Guy Goossens, blending cultures, languages and styles into one story.', 'https://static.wixstatic.com/media/1d0e45_9fa2fd3f47e04d02b4ae8b695fabb852~mv2.jpg', ['Kinder']),
  d('Andy Iyer', 'Ads, series and short films', 'Anand "Andy" Iyer was headed for a doctorate at Johns Hopkins before a summer job in advertising changed his path. He started as assistant director to Shamin Desai and has directed over 400 ad films since 2002. He co directed Mirzapur Season 3 for Amazon Prime Video, and his short film Bun Maska, Chai was selected at the Boston and Beverly Hills film festivals in 2025.', 'images/directors/andy-iyer.jpg', ['Mirzapur S3', 'Bun Maska, Chai', 'Love in the Time of Corona', '400+ ad films'], {
    reels: [['Humour', 'https://vimeo.com/album/4973262'], ['Narrative and Emotion', 'https://vimeo.com/showcase/11131412'], ['Food', 'https://vimeo.com/showcase/11163087'], ['Celebrity', 'https://vimeo.com/album/4973276'], ['Beauty', 'https://vimeo.com/album/4973283'], ['Kids', 'https://vimeo.com/album/4973289'], ['Animation and VFX', 'https://vimeo.com/album/4973269'], ['Simply South', 'https://vimeo.com/album/5132832'], ['Auto', 'https://vimeo.com/showcase/10156115']],
    more: [['All films on Vimeo', 'https://vimeo.com/anandsiyer'], ['IMDb', 'https://www.imdb.com/name/nm12315201/'], ['Instagram', 'https://www.instagram.com/eastofthesun1225/']],
  }),
  d('Parkpoom Bump', 'Lifestyle, humour and CG', 'A Thai director with over two decades in the industry, mixing lifestyle stories and humour with CG and art direction.', '2025/04/image-31.png', ['KFC', 'Grab', 'Twisties', 'Mitsubishi', '7-Eleven']),
  d('Esham', 'Edit led storytelling', 'A director with 17 years across editing, cinematography, casting and scriptwriting, who plans every film from the edit.', null, ['Safi', 'Redoxon', 'Subway', 'Astro']),
  d('Daniel Skoglund', 'Fashion, auto and music videos', 'A Stockholm based director known for detailed cinematography and a distinctive visual style.', null, ['Adidas', 'Volvo', 'Samsung', 'Dior']),
  d('Jamie Muir', 'Tactile, emotive stories', 'Filmmaker and photographer from the south coast of England, making honest stories for cinema, TV and social.', null, ['Ford', 'Land Rover', 'Google', 'Coca-Cola']),
  d('Guy Goossens', 'Comedy, music videos and VFX', 'A Belgian director who shoots often in Thailand. As one half of OxyMoronic, he has worked on over 500 released commercials, music videos, series and films.', 'https://i.vimeocdn.com/video/2053274387-98cc9f26ec4133a568a91dd1b4ecbe1cb928c30ae814e802700c95060102457c-d_1280x720', ['OKAY Collectables']),
  d('Aoe Worapol', 'Rhythm, mood and brand visuals', 'A video director with a strong eye for rhythm, mood and striking brand visuals.', '2025/07/image-61.jpg', ['Uniqlo', 'Toyota', 'Pantene', 'Hyundai']),
  d('Bramsky', 'Bold brand storytelling', 'A creative director known for bold stories across commercials, films and content.', '2025/07/image-73-1.jpg', ['BCA', 'Wardah', 'Chanel Beauty', 'OPPO']),
  d('Cru', 'Cinematic campaigns', 'A brand video specialist behind cinematic campaigns for food and drink brands.', null, ['Pepsi', "McDonald's", 'KFC', 'Pizza Hut']),
  d('Eric Steinman', 'Real performances', 'Focused on emotionally genuine performances, equally at home with cinematic and handheld documentary styles.', null, ['Kinder Joy', "McDonald's", 'Huggies', 'Friso']),
  d('Kezia Alexandra', 'Hospitality and film trailers', 'A creative director with a portfolio of film trailers and hospitality stories.', '2025/09/image-139.png', ['Fleava Films', 'Ayana Segara', 'The Turiya']),
  d('Magellan Rubin', 'Auto and luxury', 'A creative director known for bold, brand driven commercials.', '2025/08/image-129.png', ['Mercedes-Benz', 'TAG Heuer', 'Puma Motorsport']),
  d('Michale Sewandono', 'Finance and tech', 'Bold, brand driven stories across commercials, films and content.', '2025/07/image-116.png', ['AXA', 'Nestle', 'LG', 'FWD']),
  d('Pambayun', 'Food and FMCG', 'Visual storytelling across films, commercials and branded content.', '2025/07/image-81.jpg', ['Pizza Hut', 'Indofood', 'Marugame Udon']),
  d('Sam Koay', 'Bold brand content', 'A creative director making commercials, films and content for tech, auto and drinks brands.', '2025/08/image-134.png', ['Aquafina', 'Honda', 'Tecno', 'Audi']),
  d('Senry', 'Sport and lifestyle', 'Bold visuals and brand led storytelling for ads, campaigns and digital.', '2025/05/image-91.png', ['Skechers', 'Reebok']),
  d('Shinly Fransisca', 'Story led, cinematic', 'Story led, cinematic content for digital and commercial platforms.', '2025/05/image-95.png', ['XL', 'Soyjoy', 'BCA', 'Dulux']),
  d('Virgil Farragut', 'Auto and telco', 'A creative director known for bold storytelling for global brands.', '2025/08/image-122.png', ['Volkswagen', 'Vodafone', 'Toyota', 'Lamborghini']),
]

export const team = [
  { name: 'Aijaz Rashid', role: 'Co-Founder', city: 'Mumbai', img: 'images/team/aijaz-bw.jpg', pos: '50% 22%', bio: '27 years across VFX, post and production, from Prime Focus to the FIFA Qatar promotions.' },
  { name: 'Adil Aziz', role: 'Producer', city: 'Mumbai', img: 'images/team/adil-1.jpg', pos: '50% 30%', bio: 'Makes films that feel real, with a calm eye for detail on every shoot.' },
  { name: 'Aakash Arora', role: 'Producer', city: 'Mumbai', img: 'images/team/aakash-bw.jpg', pos: '50% 30%', bio: 'Branded content producer from Schbang Motion Pictures, Ting Studios and Pocket Aces.' },
  { name: 'Mukti Krishan', role: 'Director', city: 'Mumbai', img: 'images/team/mukti-1.jpg', pos: '50% 40%', bio: 'Award winning writer and director for Disney, Google, Meta and Red Bull.' },
  { name: 'Daniel Agus Susanto', role: 'The Flowmaster', city: 'Jakarta', email: 'daniel.asusanto@liquidproduction.co' },
  { name: 'Trias Kireinasari', role: 'The Flowmaster', city: 'Jakarta', email: 'reina.grogu@liquidproduction.co' },
  { name: 'Thanakorn Wanichotima', role: 'The Flowmaster', city: 'Bangkok', email: 'tae.epbkk@liquidproduction.co' },
  { name: 'Nan', role: 'The Flowmaster', city: 'Bangkok', email: 'nan.nwe@liquidproduction.co' },
]

export const partner = {
  name: 'Project Q Studio',
  logo: 'images/projectq-logo-white.svg',
  title: 'Project Q Studio, Mumbai',
  text: "India's first AI Grey Box, soundproof podcast suites and a full shoot floor in Andheri West. When a LiQuid film needs a studio in India, this is where we shoot.",
  points: ['AI Grey Box', 'Soundproof podcast suites', 'Shoot floor with 13 ft ceilings', 'Workshops and screenings'],
  href: 'https://projectq.studio',
}

const logoFiles = ['pngegg.png', 'michelin-logo-png_seeklogo-168573.png',
  ...Array.from({ length: 77 }, (_, i) => i + 1).filter((n) => n !== 69 && n !== 75)
    .map((n) => 'Picture' + n + ([5, 18, 53, 68].includes(n) ? '.jpg' : '.png'))]
export const clients = logoFiles.map((f) => CO + '2025/03/' + f)
